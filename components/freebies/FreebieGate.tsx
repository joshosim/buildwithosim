"use client";
import { useEffect, useRef, useState } from "react";
import BlockView from "./BlockView";
import type { Block, FreebieMeta, Platform } from "@/lib/freebies/types";

type Profiles = Record<Platform, { label: string; url: string; handle: string }>;
type Unlocked = { blocks: Block[]; cta: FreebieMeta["cta"] };

const lsKey = (slug: string) => `bwo:unlock:${slug}`;

export default function FreebieGate({
  meta, profiles, initialPlatform,
}: { meta: FreebieMeta; profiles: Profiles; initialPlatform: Platform | null }) {
  const [platform, setPlatform] = useState<Platform | null>(initialPlatform);
  const [startToken, setStartToken] = useState<string | null>(null);
  const [left, setLeft] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [content, setContent] = useState<Unlocked | null>(null);
  const [unlockToken, setUnlockToken] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Returning visitor: restore access without repeating the steps.
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(lsKey(meta.slug)); } catch {}
    if (!saved) { setChecking(false); return; }
    fetch(`/api/free/${meta.slug}?u=${encodeURIComponent(saved)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Unlocked) => { setContent(d); setUnlockToken(saved); })
      .catch(() => { try { localStorage.removeItem(lsKey(meta.slug)); } catch {} })
      .finally(() => setChecking(false));
  }, [meta.slug]);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  async function follow() {
    if (!platform) return;
    setError("");
    // Open first, inside the click, so popup blockers allow it.
    window.open(profiles[platform].url, "_blank", "noopener,noreferrer");
    try {
      const r = await fetch(`/api/free/${meta.slug}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start", platform }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setStartToken(d.token);
      setLeft(d.wait);
      if (timer.current) clearInterval(timer.current);
      timer.current = setInterval(() => {
        setLeft((s) => {
          if (s <= 1 && timer.current) clearInterval(timer.current);
          return Math.max(0, s - 1);
        });
      }, 1000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    }
  }

  async function unlock() {
    if (!startToken) return;
    setBusy(true); setError("");
    try {
      const r = await fetch(`/api/free/${meta.slug}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "unlock", token: startToken }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      try { localStorage.setItem(lsKey(meta.slug), d.unlock); } catch {}
      setUnlockToken(d.unlock);
      setContent({ blocks: d.blocks, cta: d.cta });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally { setBusy(false); }
  }

  if (checking) return <div className="fz-card"><p className="fz-p">Loading…</p></div>;

  if (content) {
    return (
      <>
        <EmailCapture slug={meta.slug} unlock={unlockToken!} />
        <BlockView blocks={content.blocks} slug={meta.slug} />
        <div className="fz-cta">
          <h2>{content.cta.title}</h2>
          <p>{content.cta.text}</p>
          <a className="fz-btn" href={content.cta.href} target="_blank" rel="noopener noreferrer">{content.cta.label}</a>
        </div>
      </>
    );
  }

  const p = platform ? profiles[platform] : null;
  const followed = !!startToken;
  const ready = followed && left === 0;

  return (
    <div className="fz-card">
      <div className={`fz-gate-step ${platform ? "done" : ""}`}>
        <span className="fz-num">1</span>
        <div>
          <h3>Where did you find me?</h3>
          {platform ? (
            <p className="fz-p">
              {p!.label}.{" "}
              {meta.platforms.length > 1 && (
                <button type="button" className="fz-link" onClick={() => { setPlatform(null); setStartToken(null); setLeft(0); }}>Change</button>
              )}
            </p>
          ) : (
            <div className="fz-row">
              {meta.platforms.map((pl) => (
                <button key={pl} type="button" className="fz-btn ghost" onClick={() => setPlatform(pl)}>{profiles[pl].label}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`fz-gate-step ${followed ? "done" : ""} ${!platform ? "off" : ""}`}>
        <span className="fz-num">2</span>
        <div>
          <h3>Follow me{p ? ` on ${p.label}` : ""}</h3>
          <p className="fz-p">Opens my profile in a new tab. Follow, then come back to this page.</p>
          <button type="button" className="fz-btn" disabled={!platform} onClick={follow}>
            {followed ? "Open profile again" : `Follow ${p ? p.handle : ""}`}
          </button>
        </div>
      </div>

      <div className={`fz-gate-step ${!followed ? "off" : ""}`}>
        <span className="fz-num">3</span>
        <div>
          <h3>Get the kit</h3>
          <p className="fz-p">
            {!followed ? "Unlocks after you follow." : ready ? "Thanks for following. Tap below." : `Checking… ${left}s`}
          </p>
          <button type="button" className="fz-btn" disabled={!ready || busy} onClick={unlock}>
            {busy ? "Opening…" : "I've followed, open the kit"}
          </button>
        </div>
      </div>
      {error && <p className="fz-error" role="alert">{error}</p>}
    </div>
  );
}

function EmailCapture({ slug, unlock }: { slug: string; unlock: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">(() => {
    try { return localStorage.getItem(`bwo:email:${slug}`) ? "done" : "idle"; } catch { return "idle"; }
  });
  const [err, setErr] = useState("");
  if (state === "done") return null;
  return (
    <form
      className="fz-email"
      onSubmit={async (e) => {
        e.preventDefault(); setState("busy"); setErr("");
        const r = await fetch(`/api/free/${slug}`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "email", email, unlock }),
        });
        if (r.ok) { try { localStorage.setItem(`bwo:email:${slug}`, "1"); } catch {} setState("done"); }
        else { setErr((await r.json()).error || "Try again"); setState("idle"); }
      }}
    >
      <div>
        <strong>Want the next free kit first?</strong>
        <span>Optional. One email when a new kit drops.</span>
      </div>
      <div className="fz-row">
        <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="fz-btn" disabled={state === "busy"}>Notify me</button>
      </div>
      {err && <p className="fz-error">{err}</p>}
    </form>
  );
}
