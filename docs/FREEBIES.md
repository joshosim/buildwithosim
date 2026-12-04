# Free kits (follow to unlock)

Visitors open `/free/<slug>?src=ig|tt|fb`, follow you on the platform they came from, wait a few seconds, and the kit unlocks. The kit content stays on the server and is only sent after the unlock step, so it is not in the page source.

**Honest limit:** no website can verify a follow on Instagram, TikTok or Facebook. This is a soft gate (tap Follow, short wait, unlock). It works for most people. For real verification you would need comment-to-DM automation on the platform itself.

## Setup (once)

1. Add `FREEBIE_SECRET` (any long random string) to the Vercel environment variables. **Required in production**: without it the API returns a server error rather than falling back to a guessable secret.
2. Optional: `FREEBIE_WEBHOOK_URL`, a Google Apps Script / Make / Zapier / n8n webhook. Each event (`follow_click`, `unlock`, `email`) is POSTed to it as JSON `{ event, slug, platform, email, at }`, so you can append rows to a Google Sheet. Events are always written to the server logs too.
3. TikTok is switched off until you add its profile URL in `lib/freebies/config.ts`. Instagram and Facebook use the links already on the contact page.

## Adding and changing kits

Each kit is one JSON file in `content/freebies/`.

```
node scripts/new-freebie.mjs my-new-kit "My New Kit"
```

Edit `content/freebies/my-new-kit.json`, set `"published": true`, commit and push. To change a kit, edit its JSON. To hide it, set `"published": false` (it returns 404 and leaves `/free`). Files starting with `_` are never published.

`content/freebies/_template.json` shows every block type: `heading`, `text`, `list`, `callout`, `prompt`, `steps`, `groups`, `download`. Put downloadable files in `public/downloads/` and link them as `/downloads/name.pdf`.

## Links to share

| Platform | Link |
|---|---|
| Instagram | `/free/<slug>?src=ig` |
| TikTok | `/free/<slug>?src=tt` |
| Facebook | `/free/<slug>?src=fb` |

`src` decides which Follow button is shown. Without it, the visitor picks one.

## How the gate works

1. Tap Follow: the profile opens in a new tab and the server issues a signed token with a timestamp.
2. After `minSeconds` the unlock button appears. The server rejects early, forged, expired or other-kit tokens.
3. On success the server returns the content plus a signed 30-day token, stored in the browser so returning visitors skip the steps.

Code: `app/free/**`, `app/api/free/[slug]/route.ts`, `lib/freebies/**`, `components/freebies/**`. Tests: `tests/freebies-route.test.ts`.

## Not built yet

- Rate limiting on the API (Upstash / Vercel KV) if a post goes viral.
- Moving kits into Supabase so they can be edited from the admin area instead of Git.
