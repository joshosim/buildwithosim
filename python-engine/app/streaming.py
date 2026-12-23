"""Separate a long track window by window, keeping the audio on disk.

Holding the whole song plus every stem in RAM makes memory grow with track
length, which gets the process killed on small servers. Here only one window is
in memory at a time, and neighbouring windows are crossfaded.
"""

from __future__ import annotations

import subprocess
from collections.abc import Callable, Mapping
from pathlib import Path

import numpy as np

CHANNELS = 2
FRAME_BYTES = CHANNELS * 4  # interleaved float32

#: (window index, window count, audio shaped (channels, frames)) -> stems of the same shape
WindowSeparator = Callable[[int, int, np.ndarray], Mapping[str, np.ndarray]]


class DecodeError(Exception):
    """ffmpeg couldn't turn the upload into audio."""


def decode_to_raw(source: Path, target: Path, samplerate: int) -> None:
    result = subprocess.run(
        ["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", str(source), "-map", "0:a:0",
         "-ac", str(CHANNELS), "-ar", str(samplerate), "-f", "f32le", str(target)],
        capture_output=True,
    )
    if result.returncode != 0 or not target.exists() or target.stat().st_size < FRAME_BYTES:
        raise DecodeError(result.stderr.decode(errors="replace")[-500:])


def _read(handle, start: int, frames: int) -> np.ndarray:
    handle.seek(start * FRAME_BYTES)
    data = np.frombuffer(handle.read(frames * FRAME_BYTES), dtype=np.float32)
    return data.reshape(-1, CHANNELS).T.copy()


def mix_statistics(raw: Path, block: int = 1 << 20) -> tuple[float, float]:
    """Mean and standard deviation of the mono mix, so every window is normalised alike."""
    total = squares = 0.0
    count = 0
    with raw.open("rb") as handle:
        while chunk := handle.read(block * FRAME_BYTES):
            mono = np.frombuffer(chunk, dtype=np.float32).reshape(-1, CHANNELS).mean(axis=1, dtype=np.float64)
            total += float(mono.sum())
            squares += float(np.square(mono).sum())
            count += len(mono)
    mean = total / count
    return mean, max(squares / count - mean * mean, 0.0) ** 0.5


def separate_in_windows(
    raw: Path,
    work_dir: Path,
    separate_window: WindowSeparator,
    *,
    window: int,
    overlap: int,
) -> dict[str, tuple[Path, float]]:
    """Return ``{stem: (raw float32 file, peak level)}``. ``window`` and ``overlap`` are in frames."""
    if not 0 <= overlap < window // 2:
        raise ValueError("overlap must be shorter than half a window")
    total = raw.stat().st_size // FRAME_BYTES
    step = window - overlap
    starts = list(range(0, max(total - overlap, 1), step))

    paths: dict[str, Path] = {}
    handles: dict = {}
    peaks: dict[str, float] = {}
    tails: dict[str, np.ndarray] = {}

    def write(name: str, audio: np.ndarray) -> None:
        if audio.shape[1]:
            peaks[name] = max(peaks.get(name, 0.0), float(np.abs(audio).max()))
            handles[name].write(np.ascontiguousarray(audio.T, dtype=np.float32).tobytes())

    try:
        with raw.open("rb") as source:
            for index, start in enumerate(starts):
                last = index == len(starts) - 1
                stems = separate_window(index, len(starts), _read(source, start, window))
                for name, audio in stems.items():
                    if name not in handles:
                        paths[name] = work_dir / f"{name}.f32"
                        handles[name] = paths[name].open("wb")
                    audio = np.array(audio, dtype=np.float32)
                    tail = tails.pop(name, None)
                    if tail is not None:
                        size = min(tail.shape[1], audio.shape[1])
                        fade = np.linspace(0.0, 1.0, size + 2, dtype=np.float32)[1:-1]
                        audio[:, :size] = tail[:, :size] * (1.0 - fade) + audio[:, :size] * fade
                    if not last and overlap:
                        tails[name] = audio[:, step:].copy()
                        audio = audio[:, :step]
                    write(name, audio)
    finally:
        for handle in handles.values():
            handle.close()
    return {name: (path, peaks.get(name, 0.0)) for name, path in paths.items()}


def encode_stem(raw: Path, target: Path, *, samplerate: int, peak: float, mp3_bitrate: int) -> None:
    """Encode to WAV or MP3, turning the level down only if it would clip."""
    gain = 1.0 / max(1.01 * peak, 1.0)
    codec = ["-c:a", "pcm_s16le"] if target.suffix == ".wav" else ["-c:a", "libmp3lame", "-b:a", f"{mp3_bitrate}k"]
    subprocess.run(
        ["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(samplerate),
         "-ac", str(CHANNELS), "-i", str(raw), "-af", f"volume={gain:.8f}", *codec, str(target)],
        check=True,
        capture_output=True,
    )
