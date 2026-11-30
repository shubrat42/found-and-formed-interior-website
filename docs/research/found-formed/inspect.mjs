import { chromium } from "playwright";
import fs from "node:fs";

const refs = "docs/design-references/found-formed";
fs.mkdirSync(`${refs}/mobile`, { recursive: true });
const browser = await chromium.launch();

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const styleOf = async (sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return null;
    const c = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      text: (el.textContent || "").trim().slice(0, 120),
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
      font: c.fontFamily,
      size: c.fontSize,
      weight: c.fontWeight,
      lh: c.lineHeight,
      ls: c.letterSpacing,
      color: c.color,
      bg: c.backgroundColor,
      pad: c.padding,
      margin: c.margin,
      border: c.border,
      radius: c.borderRadius,
      display: c.display,
    };
  }, sel);

const report = {};
report.body = await styleOf("body");
report.headerLogo = await page.evaluate(() => {
  const a = document.querySelector('a[href="./"]');
  const c = a && getComputedStyle(a);
  return c ? { font: c.fontFamily, size: c.fontSize, color: c.color, ls: c.letterSpacing } : null;
});

// click MENU
const menuBtn = page.getByText("MENU", { exact: true }).first();
await menuBtn.click();
await page.waitForTimeout(1600);
await page.screenshot({ path: `${refs}/source-menu.png` });
report.menu = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("div, a, h2, h3, p")) {
    const t = (el.textContent || "").trim().replace(/\s+/g, " ");
    if (!t || t.length > 80 || el.children.length > 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0) continue;
    const c = getComputedStyle(el);
    if (c.position === "fixed" || r.top < 900) {
      out.push({
        t,
        tag: el.tagName,
        x: Math.round(r.x),
        y: Math.round(r.y),
        size: c.fontSize,
        weight: c.fontWeight,
        color: c.color,
        font: c.fontFamily,
      });
    }
  }
  return out.slice(0, 60);
});
await page.keyboard.press("Escape");
await page.waitForTimeout(800);

// hover first project to see cursor label
await page.evaluate(() => window.scrollTo(0, 3600));
await page.waitForTimeout(1200);
await page.mouse.move(720, 450);
await page.waitForTimeout(500);
await page.screenshot({ path: `${refs}/source-project-hover.png` });

// colors of sections
report.colors = await page.evaluate(() => {
  const set = new Set();
  document.querySelectorAll("section, header, footer, main div").forEach((el) => {
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)") set.add(bg);
  });
  return [...set];
});
fs.writeFileSync("docs/research/found-formed/styles.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await ctx.close();

// mobile
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
await m.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
await m.waitForTimeout(3000);
await m.screenshot({ path: `${refs}/mobile/source-hero.png` });
const total = await m.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 780) {
  await m.evaluate((v) => window.scrollTo(0, v), y);
  await m.waitForTimeout(900);
  await m.screenshot({ path: `${refs}/mobile/source-${String(y).padStart(5, "0")}.png` });
}
console.log("mobile height", total);
await m.getByText("MENU", { exact: true }).first().click();
await m.waitForTimeout(1200);
await m.screenshot({ path: `${refs}/mobile/source-menu.png` });
await mctx.close();
await browser.close();
