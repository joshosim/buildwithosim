import numpy as np
import pytest

from app.streaming import CHANNELS, separate_in_windows


@pytest.mark.parametrize("frames", [1, 50, 99, 100, 101, 180, 190, 191, 1000, 1234])
def test_windows_stitch_back_to_the_original(tmp_path, frames):
    mix = np.random.default_rng(1).uniform(-1, 1, (frames, CHANNELS)).astype(np.float32)
    raw = tmp_path / "mix.f32"
    raw.write_bytes(mix.tobytes())

    stems = separate_in_windows(
        raw, tmp_path, lambda i, n, audio: {"half": audio * 0.5}, window=100, overlap=10
    )

    path, peak = stems["half"]
    out = np.fromfile(path, dtype=np.float32).reshape(-1, CHANNELS)
    assert out.shape == mix.shape
    np.testing.assert_allclose(out, mix * 0.5, atol=1e-6)
    assert peak == pytest.approx(np.abs(mix).max() * 0.5)
