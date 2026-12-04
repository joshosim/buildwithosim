import fs from "fs";
import path from "path";
import type { Freebie, FreebieMeta } from "./types";

const dir = path.join(process.cwd(), "content", "freebies");

function toMeta(f: Freebie): FreebieMeta {
  const meta: Partial<Freebie> = { ...f };
  delete meta.blocks;
  return meta as FreebieMeta;
}

function readAll(): Freebie[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as Freebie)
    .filter((f) => f.published);
}

export function getFreebie(slug: string): Freebie | null {
  return readAll().find((f) => f.slug === slug) ?? null;
}

/** Everything except the locked blocks. Safe to send to the browser. */
export function getMeta(slug: string): FreebieMeta | null {
  const f = getFreebie(slug);
  if (!f) return null;
  return toMeta(f);
}

export function listMeta(): FreebieMeta[] {
  return readAll().map(toMeta);
}
