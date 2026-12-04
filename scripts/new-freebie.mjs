// Usage: node scripts/new-freebie.mjs my-new-kit "My New Kit"
// Copies content/freebies/_template.json to content/freebies/<slug>.json and fills in slug + title.
import fs from "fs";
import path from "path";

const [slug, ...titleParts] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/new-freebie.mjs my-kit-slug "Kit Title"\nSlug: lowercase letters, numbers, dashes.');
  process.exit(1);
}
const dir = path.join(process.cwd(), "content", "freebies");
const out = path.join(dir, `${slug}.json`);
if (fs.existsSync(out)) { console.error(`${out} already exists.`); process.exit(1); }

const data = JSON.parse(fs.readFileSync(path.join(dir, "_template.json"), "utf8"));
data.slug = slug;
data.title = titleParts.join(" ") || slug;
fs.writeFileSync(out, JSON.stringify(data, null, 2) + "\n");

console.log(`Created ${out}
Edit it, set "published": true, then share:
  /free/${slug}?src=ig   (Instagram)
  /free/${slug}?src=tt   (TikTok)
  /free/${slug}?src=fb   (Facebook)`);
