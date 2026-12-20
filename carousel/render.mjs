// Renders every slide in slides.json to output/<tier>/NN-<tier>.png at 1080x1350.
// Usage:  npm install   then   npm run render
// Needs Google Chrome installed (playwright-core drives your existing Chrome).

import { chromium } from "playwright-core";
import { readFile, mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(await readFile(path.join(here, "slides.json"), "utf8"));
const only = process.argv[2]; // optional: render one tier, e.g. `npm run render -- otaku`

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(here, "template.html")).href);

let failures = 0;
for (const tier of data.tiers) {
  if (only && tier.id !== only) continue;
  const dir = path.join(here, "output", tier.id);
  await mkdir(dir, { recursive: true });

  for (const [index, slide] of tier.slides.entries()) {
    await page.evaluate(args => window.renderSlide(args),
      { site: data.site, handle: data.handle, tier, slide, index, total: tier.slides.length });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => window.fitText());
    const problems = await page.evaluate(() => window.checkLayout());

    const name = `${String(index + 1).padStart(2, "0")}-${tier.id}.png`;
    await page.screenshot({ path: path.join(dir, name) });
    if (problems.length) {
      failures++;
      console.log(`✗ ${tier.id}/${name}\n   ${problems.join("\n   ")}`);
    } else {
      console.log(`✓ ${tier.id}/${name}`);
    }
  }
}

await browser.close();
if (failures) { console.log(`\n${failures} slide(s) need attention.`); process.exit(1); }
console.log("\nAll slides inside the frame. No overlaps.");
