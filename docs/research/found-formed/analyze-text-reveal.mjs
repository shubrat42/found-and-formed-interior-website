import { chromium } from "playwright";
import fs from "node:fs";

const URL = "https://foundformed.framer.website/";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

// Record intro states at small intervals
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
const intro = [];
const introIds = ["zh9eyq", "ot43ob", "9vjkce", "wuzlyb", "7as5lt", "5jawc1"];
const t0 = Date.now();
for (let i = 0; i < 24; i++) {
  const snap = await page.evaluate((ids) => {
    const out = {};
    for (const id of ids) {
      const el = document.querySelector(`[data-framer-appear-id="${id}"]`);
      if (!el) continue;
      const c = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      out[id] = { o: c.opacity, t: c.transform, top: Math.round(r.top) };
    }
    const p = document.querySelector('header [data-framer-name="Bottom Text"] p');
    if (p) {
      const spans = [...p.querySelectorAll("span[style]")].filter(s => s.style.display === "inline-block");
      const sample = [0, 5, 10, 20, 40, 80, 120].filter(n => n < spans.length).map(n => ({ n, o: getComputedStyle(spans[n]).opacity, t: getComputedStyle(spans[n]).transform }));
      out.text = { count: spans.length, sample };
    }
    return out;
  }, introIds);
  intro.push({ ms: Date.now() - t0, ...snap });
  await page.waitForTimeout(90);
}
fs.writeFileSync("docs/research/found-formed/intro-probe.json", JSON.stringify(intro, null, 2));
console.log("INTRO SAMPLE");
for (const s of intro.filter((_, i) => i % 3 === 0)) console.log(s.ms, JSON.stringify(s).slice(0, 800));

// Inventory all rich text blocks containing letter spans
await page.waitForTimeout(1200);
const blocks = await page.evaluate(() => {
  const set = new Map();
  for (const p of document.querySelectorAll("p")) {
    const spans = [...p.querySelectorAll("span[style]")].filter(s => s.style.display === "inline-block" && /opacity/.test(s.style.cssText));
    if (!spans.length) continue;
    const r = p.getBoundingClientRect();
    let named = p;
    let name = null;
    while (named && named !== document.body) { if (named.hasAttribute("data-framer-name")) { name = named.getAttribute("data-framer-name"); break; } named = named.parentElement; }
    set.set(p, {
      text: (p.innerText || "").replace(/\s+/g, " ").trim(),
      top: Math.round(r.top + scrollY),
      h: Math.round(r.height),
      width: Math.round(r.width),
      spans: spans.length,
      opacity: getComputedStyle(p).opacity,
      visibleNow: spans.filter(s => parseFloat(getComputedStyle(s).opacity) > 0.5).length,
      section: name,
      style: p.getAttribute("style")?.slice(0, 200),
    });
  }
  return [...set.values()];
});
fs.writeFileSync("docs/research/found-formed/text-reveal-blocks.json", JSON.stringify(blocks, null, 2));
console.log("\nTEXT BLOCKS", blocks.length);
for (const b of blocks) console.log(`${b.top} ${b.section} spans=${b.spans} revealed=${b.visibleNow} :: ${b.text.slice(0, 70)}`);

// Sample reveal timing of a mid-page block (services description around y=6600)
async function sampleAt(y, label, selector) {
  await page.evaluate(v => window.scrollTo(0, v), y);
  const samples = [];
  for (let i = 0; i < 26; i++) {
    const state = await page.evaluate((sel) => {
      const p = document.querySelector(sel);
      if (!p) return null;
      const spans = [...p.querySelectorAll("span[style]")].filter(s => s.style.display === "inline-block");
      const pick = [0, 2, 4, 8, 16, 24, 32, 40, 60].filter(n => n < spans.length);
      return { at: Math.round(scrollY), n: spans.length, states: pick.map(n => ({ n, o: +getComputedStyle(spans[n]).opacity, y: getComputedStyle(spans[n]).transform })) };
    }, selector);
    samples.push({ ms: i * 70, ...state });
    if (i === 0) await page.waitForTimeout(80); else await page.waitForTimeout(70);
  }
  fs.writeFileSync(`docs/research/found-formed/text-reveal-${label}.json`, JSON.stringify(samples, null, 2));
  console.log(`\nTIMING ${label}`, JSON.stringify(samples.filter((_, i) => i % 3 === 0).slice(0, 9), null, 1).slice(0, 3500));
}

// services intro paragraph
await sampleAt(6600, "services", '[data-framer-name="Services"] p');

// about paragraph
await sampleAt(950, "hero-scroll", 'header [data-framer-name="Bottom Text"] p');

// CTA paragraph
await sampleAt(11200, "cta", '[data-framer-name="Get In Touch"] p');

await ctx.close();
await browser.close();
