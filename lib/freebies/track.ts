// Every event (view, follow_click, unlock, email) goes through here.
// Always logged to the server console. If FREEBIE_WEBHOOK_URL is set, it is also POSTed there,
// so you can point it at a Google Apps Script / Make / Zapier / n8n webhook that appends a row to a Sheet.

export interface TrackEvent {
  event: "follow_click" | "unlock" | "email";
  slug: string;
  platform?: string;
  email?: string;
}

export async function track(e: TrackEvent) {
  const row = { ...e, at: new Date().toISOString() };
  console.log("[freebie]", JSON.stringify(row));
  const url = process.env.FREEBIE_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
  } catch {
    /* tracking must never break the page */
  }
}
