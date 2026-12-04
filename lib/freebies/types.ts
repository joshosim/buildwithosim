export type Platform = "instagram" | "tiktok" | "facebook";

export type Block =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title?: string; text: string }
  | { type: "prompt"; label: string; text: string }
  | { type: "steps"; title?: string; steps: { title: string; text: string; prompt?: { label: string; text: string } }[] }
  | { type: "groups"; title?: string; intro?: string; groups: { name: string; items: string[] }[] }
  | { type: "download"; label: string; href: string };

export interface Freebie {
  slug: string;
  published: boolean;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  /** Short line shown under the title, e.g. "Free. Works on phone. No paid tools." */
  note?: string;
  /** Seconds the visitor must wait after clicking Follow before the unlock button appears. */
  minSeconds: number;
  /** Which platforms this freebie accepts. */
  platforms: Platform[];
  /** Call to action shown at the bottom of the unlocked kit. */
  cta: { title: string; text: string; label: string; href: string };
  /** The locked content. Never sent to the browser until the gate is passed. */
  blocks: Block[];
}

export type FreebieMeta = Omit<Freebie, "blocks">;
