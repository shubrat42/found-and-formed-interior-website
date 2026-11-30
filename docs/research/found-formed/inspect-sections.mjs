import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

for (const y of [2300, 2600, 2900, 3060, 3300, 9300, 9800, 10400]) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(1400);
  const data = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll("h1,h2,h3,h4,h5,h6,p,a,span").forEach((el) => {
      if (el.children.length > 0) return;
      if (el.closest("header, #site-menu")) return;
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!text) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.bottom < -50 || r.top > window.innerHeight + 50) return;
      const c = getComputedStyle(el);
      out.push({
        text: text.slice(0, 80),
        tag: el.tagName,
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        size: c.fontSize,
        color: c.color,
        weight: c.fontWeight,
        family: c.fontFamily.split(",")[0],
      });
    });
    const imgs = [...document.querySelectorAll("img")].map((img) => {
      const r = img.getBoundingClientRect();
      return { src: img.src.split("/").pop(), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    }).filter((i) => i.y < 950 && i.y + i.h > -50);
    return { out, imgs };
  });
  console.log("\n===== SCROLL", y, "=====");
  for (const d of data.out) console.log(d);
  console.log("IMAGES", data.imgs);
}
await browser.close();
