import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const failed = [];
p.on("response", (r) => { if (r.status() >= 400) failed.push([r.status(), r.url()]); });
await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
const h = await p.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 600) {
  await p.evaluate((v) => window.scrollTo(0, v), y);
  await p.waitForTimeout(180);
}
await p.waitForTimeout(1500);
const imgs = await p.evaluate(() => [...document.querySelectorAll("img")].map((i) => ({ src: i.getAttribute("src"), ok: i.complete && i.naturalWidth > 0, nw: i.naturalWidth })).filter((i) => !i.ok));
console.log("height", h, "broken", imgs, "http failures", failed.slice(0, 8));
await b.close();
