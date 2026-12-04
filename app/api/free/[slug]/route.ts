import { NextResponse } from "next/server";
import { getFreebie } from "@/lib/freebies/content";
import { sign, verify } from "@/lib/freebies/token";
import { track } from "@/lib/freebies/track";
import type { Platform } from "@/lib/freebies/types";

export const dynamic = "force-dynamic";

const UNLOCK_DAYS = 30;

type StartTok = { k: "start"; slug: string; platform: Platform; t: number };
type UnlockTok = { k: "unlock"; slug: string; exp: number };

const bad = (msg: string, status = 400) => NextResponse.json({ error: msg }, { status });

function unlockedPayload(slug: string) {
  const f = getFreebie(slug)!;
  return {
    blocks: f.blocks,
    cta: f.cta,
    unlock: sign({ k: "unlock", slug, exp: Date.now() + UNLOCK_DAYS * 864e5 } satisfies UnlockTok),
  };
}

// Returning visitor: send the saved unlock token, get the content back.
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFreebie(slug);
  if (!f) return bad("Not found", 404);
  const tok = verify<UnlockTok>(new URL(req.url).searchParams.get("u"));
  if (!tok || tok.k !== "unlock" || tok.slug !== slug || tok.exp < Date.now()) return bad("Locked", 401);
  return NextResponse.json({ blocks: f.blocks, cta: f.cta });
}

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFreebie(slug);
  if (!f) return bad("Not found", 404);
  const body = await req.json().catch(() => ({}));

  if (body.action === "start") {
    const platform = body.platform as Platform;
    if (!f.platforms.includes(platform)) return bad("Platform not allowed");
    await track({ event: "follow_click", slug: f.slug, platform });
    const token = sign({ k: "start", slug: f.slug, platform, t: Date.now() } satisfies StartTok);
    return NextResponse.json({ token, wait: f.minSeconds });
  }

  if (body.action === "unlock") {
    const tok = verify<StartTok>(body.token);
    if (!tok || tok.k !== "start" || tok.slug !== f.slug) return bad("Follow first");
    const elapsed = (Date.now() - tok.t) / 1000;
    if (elapsed < f.minSeconds) return bad(`Give it a moment (${Math.ceil(f.minSeconds - elapsed)}s)`, 425);
    if (elapsed > 3600) return bad("Session expired, tap Follow again");
    await track({ event: "unlock", slug: f.slug, platform: tok.platform });
    return NextResponse.json(unlockedPayload(f.slug));
  }

  if (body.action === "email") {
    const tok = verify<UnlockTok>(body.unlock);
    if (!tok || tok.k !== "unlock" || tok.slug !== f.slug) return bad("Locked", 401);
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return bad("Enter a valid email");
    await track({ event: "email", slug: f.slug, email });
    return NextResponse.json({ ok: true });
  }

  return bad("Unknown action");
}
