import { chromium } from "playwright";
import fs from "node:fs";

const out = "docs/research/found-formed";
const refs = "docs/design-references/found-formed";
fs.mkdirSync(`${refs}/scroll`, { recursive: true });

const browser = await chromium.launch();

async function run(name, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  const total = await page.evaluate(() => document.body.scrollHeight);
  console.log(name, "height", total);

  const shots = [];
  for (let y = 0; y < total; y += Math.round(height * 0.85)) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(1100);
    const path = `${refs}/scroll/${name}-${String(y).padStart(5, "0")}.png`;
    await page.screenshot({ path });
    shots.push({ y, path });
  }
  const data = await page.evaluate(() => {
    const named = [...document.querySelectorAll("[data-framer-name]")].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        name: el.getAttribute("data-framer-name"),
        tag: el.tagName,
        top: Math.round(r.top + scrollY),
        height: Math.round(r.height),
        width: Math.round(r.width),
        text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 90),
      };
    });
    const links = [...document.querySelectorAll("a")].map((a) => ({
      text: (a.innerText || "").replace(/\s+/g, " ").trim(),
      href: a.getAttribute("href"),
      top: Math.round(a.getBoundingClientRect().top + scrollY),
      aria: a.getAttribute("aria-label"),
    }));
    const images = [...document.querySelectorAll("img")].map((img) => {
      const r = img.getBoundingClientRect();
      return {
        src: img.currentSrc || img.src,
        srcset: img.getAttribute("srcset")?.slice(0, 300),
        alt: img.alt,
        top: Math.round(r.top + scrollY),
        left: Math.round(r.left),
        w: Math.round(r.width),
        h: Math.round(r.height),
        radius: getComputedStyle(img).borderRadius,
        fit: getComputedStyle(img).objectFit,
      };
    });
    const inlineCss = [...document.querySelectorAll("style")]
      .map((s) => s.textContent)
      .join("\n");
    return { named, links, images, inlineCss, height: document.body.scrollHeight };
  });
  fs.writeFileSync(`${out}/${name}-scroll-data.json`, JSON.stringify({ ...data, inlineCss: undefined, shots }, null, 2));
  fs.writeFileSync(`${out}/${name}-inline.css`, data.inlineCss);
  await ctx.close();
}

await run("desktop", 1440, 900);
await run("mobile", 390, 844);
await browser.close();
