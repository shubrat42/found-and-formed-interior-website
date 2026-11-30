import { chromium } from "playwright";
import fs from "node:fs";

const out = "docs/research/found-formed";
const refs = "docs/design-references/found-formed";
fs.mkdirSync(refs, { recursive: true });

const browser = await chromium.launch();

async function capture(name, width, height) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
  await page.waitForTimeout(4000);
  // dismiss cookie things / preview banner if any
  await page.screenshot({ path: `${refs}/${name}-viewport.png` });
  await page.screenshot({ path: `${refs}/${name}-full.png`, fullPage: true });

  const data = await page.evaluate(() => {
    const txt = (el) => (el?.innerText || "").replace(/\s+/g, " ").trim();
    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          text: (el.innerText || "").replace(/\s+/g, " ").trim(),
          top: Math.round(r.top + scrollY),
          left: Math.round(r.left),
          size: getComputedStyle(el).fontSize,
          family: getComputedStyle(el).fontFamily,
          weight: getComputedStyle(el).fontWeight,
          lineHeight: getComputedStyle(el).lineHeight,
          letterSpacing: getComputedStyle(el).letterSpacing,
          color: getComputedStyle(el).color,
        };
      })
      .filter((h) => h.text);
    const links = [...document.querySelectorAll("a")]
      .map((a) => ({
        text: (a.innerText || "").replace(/\s+/g, " ").trim(),
        href: a.href,
        top: Math.round(a.getBoundingClientRect().top + scrollY),
      }))
      .filter((l) => l.text || l.href);
    const images = [...document.querySelectorAll("img")]
      .map((img) => {
        const r = img.getBoundingClientRect();
        return {
          src: img.currentSrc || img.src,
          alt: img.alt,
          w: Math.round(r.width),
          h: Math.round(r.height),
          top: Math.round(r.top + scrollY),
          left: Math.round(r.left),
        };
      })
      .filter((i) => i.src);
    const sections = [...document.querySelectorAll("main > div, main > section, body > div")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          cls: (el.className || "").toString().slice(0, 80),
          text: txt(el).slice(0, 100),
          top: Math.round(r.top + scrollY),
          height: Math.round(r.height),
          bg: getComputedStyle(el).backgroundColor,
        };
      })
      .filter((s) => s.height > 10);
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const fonts = [...new Set([...document.querySelectorAll("h1,h2,h3,h4,p,a,button,div")].slice(0, 400).map((el) => getComputedStyle(el).fontFamily))];
    return { text: document.body.innerText, headings, links, images, sections, bodyBg, fonts, height: document.body.scrollHeight };
  });
  fs.writeFileSync(`${out}/${name}-data.json`, JSON.stringify(data, null, 2));
  await ctx.close();
  return data;
}

const desktop = await capture("source-desktop", 1440, 900);
const mobile = await capture("source-mobile", 390, 844);

console.log("desktop height", desktop.height, "sections", desktop.sections.length, "images", desktop.images.length);
console.log("mobile height", mobile.height);
console.log("HEADINGS", JSON.stringify(desktop.headings, null, 1));
console.log("BODY TEXT\n", desktop.text.slice(0, 6000));
await browser.close();
