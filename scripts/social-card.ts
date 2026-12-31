/**
 * Render public/img/social-card.png, the 1200x630 preview link unfurlers show, from the site's own
 * stylesheet, fonts and the home page's Ages and risks chart. Needs a fresh `bun run build`
 * and a local Chrome (CHROME=/path/to/chrome to pick another); the PNG is committed, so CI never
 * runs this.
 */
import { Glob } from "bun";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const dist = join(root, "dist");
const chrome = process.env.CHROME ?? "google-chrome";

const css = [...new Glob("assets/site-*.css").scanSync(dist)][0];
if (!css) throw new Error("no built stylesheet in dist/; run `bun run build` first");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<link rel="stylesheet" href="/${css}">
<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  .sc { position: relative; display: grid; grid-template-columns: 390px 1fr; gap: 38px; align-items: center; width: 1200px; height: 630px; padding: 0 44px; box-sizing: border-box; background: var(--color-paper); background-image: var(--grain); }
  .sc::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: var(--brand-stripe); }
  .sc-brand { display: flex; align-items: center; gap: 14px; font-family: var(--font-display); font-weight: 700; font-size: 34px; color: var(--color-ink); }
  .sc-brand img { width: 52px; height: 52px; border-radius: 50%; }
  .sc-text h1 { margin: 40px 0 22px; font-size: 64px; line-height: 1.02; }
  .sc-text p { margin: 0; font-size: 26px; line-height: 1.4; color: var(--color-ink-2); }
  .sc-url { margin-top: 40px; font-family: var(--font-outlier); font-size: 24px; color: var(--color-accent-deep); }
  .sc-art { border-radius: var(--radius-card); box-shadow: var(--shadow-card); overflow: hidden; aspect-ratio: 1024 / 454; }
  .sc-art img { width: 100%; }
</style></head>
<body><div class="sc">
  <div class="sc-text">
    <div class="sc-brand"><img src="/img/logo-96.png" alt=""><span>Just-DNA</span></div>
    <h1>Your genome, in context.</h1>
    <p>Compare two genomes alongside ages at first record in England.</p>
    <div class="sc-url">just-dna.life</div>
  </div>
  <div class="sc-art">
    <img src="/img/6-ages-and-risks.webp" alt="Ages and risks comparison">
  </div>
</div></body></html>`;

const page = join(dist, "_social-card.html");
await Bun.write(page, html);
const server = Bun.serve({
  port: 0,
  async fetch(request) {
    const file = Bun.file(join(dist, decodeURIComponent(new URL(request.url).pathname)));
    return (await file.exists()) ? new Response(file) : new Response("not found", { status: 404 });
  },
});
const target = join(root, "public", "img", "social-card.png");
const proc = Bun.spawn(
  [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${target}`, `http://localhost:${server.port}/_social-card.html`],
  { stdout: "ignore", stderr: "ignore" },
);
const code = await proc.exited;
server.stop();
await Bun.file(page).delete();
if (code !== 0) throw new Error(`${chrome} exited with ${code}`);
console.log(`wrote ${target}`);
