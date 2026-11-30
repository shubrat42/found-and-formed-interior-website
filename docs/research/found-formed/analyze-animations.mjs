import { chromium } from "playwright";
import fs from "node:fs";

const URL = "https://foundformed.framer.website/";
const browser = await chromium.launch();

// 1. Initial animated elements with JS disabled (SSR state)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(800);
  const inventory = await page.evaluate(() => {
    const stripped = (el) => (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 90);
    const namedAncestor = (el) => {
      let p = el;
      while (p && p !== document.body) {
        if (p.hasAttribute?.("data-framer-name")) return p.getAttribute("data-framer-name");
        p = p.parentElement;
      }
      return null;
    };
    const animated = [...document.querySelectorAll("[style*='opacity:0.001'], [style*='opacity: 0.001']")];
    const groups = new Map();
    for (const el of animated) {
      const key = `${namedAncestor(el) || "(none)"} :: ${el.tagName} :: ${stripped(el).slice(0, 50)}`;
      const g = groups.get(key) || { key, count: 0, sampleStyle: el.getAttribute("style")?.slice(0, 200) };
      g.count++;
      groups.set(key, g);
    }
    const appear = [...document.querySelectorAll("[data-framer-appear-id]")].map((el) => ({
      id: el.getAttribute("data-framer-appear-id"),
      name: el.getAttribute("data-framer-name"),
      text: stripped(el).slice(0, 60),
      style: el.getAttribute("style")?.slice(0, 220),
    }));
    const transformEls = [...document.querySelectorAll("[style*='transform:']")];
    return { animatedCount: animated.length, groups: [...groups.values()], appear, transformCount: transformEls.length };
  });
  fs.writeFileSync("docs/research/found-formed/animation-inventory.json", JSON.stringify(inventory, null, 2));
  console.log("INVENTORY animated=", inventory.animatedCount, "groups=", inventory.groups.length, "appear=", inventory.appear.length);
  console.log(JSON.stringify(inventory.groups, null, 2).slice(0, 16000));
  await ctx.close();
}

// 2. Scroll-linked style probe
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(2600);
  const heroImgs1 = await page.evaluate(() => [...document.querySelectorAll("header [data-framer-name='Background'] img")].map(i => i.currentSrc));
  await page.waitForTimeout(9000);
  const heroImgs2 = await page.evaluate(() => [...document.querySelectorAll("header [data-framer-name='Background'] img")].map(i => i.currentSrc));
  console.log("HERO SLIDESHOW same=", JSON.stringify(heroImgs1) === JSON.stringify(heroImgs2), heroImgs1.length, heroImgs2.length);

  const ys = [0, 300, 600, 850, 950, 1400, 1821, 2200, 2643, 3100, 3500, 3693, 4100, 5000, 5900, 6393, 6800, 7300, 7747, 8200, 8766, 9500, 10400, 11400, 12458, 13000];
  const all = [];
  for (const y of ys) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(450);
    const snap = await page.evaluate(() => {
      const els = [...document.querySelectorAll("[data-framer-name]")];
      const out = {};
      for (const el of els) {
        const name = el.getAttribute("data-framer-name");
        if (!name) continue;
        const c = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const key = name + "|" + el.tagName;
        if (out[key]) continue;
        out[key] = {
          transform: c.transform,
          opacity: c.opacity,
          top: Math.round(r.top),
          h: Math.round(r.height),
          text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 40),
        };
      }
      return { y: Math.round(scrollY), h: document.body.scrollHeight, out };
    });
    all.push(snap);
  }
  const changed = {};
  const keys = new Set(all.flatMap(s => Object.keys(s.out)));
  for (const key of keys) {
    const series = all.map(s => s.out[key]).filter(Boolean);
    if (series.length < 2) continue;
    const uniqT = new Set(series.map(s => s.transform));
    const uniqO = new Set(series.map(s => s.opacity));
    if (uniqT.size > 1 || uniqO.size > 1) {
      changed[key] = all.filter(s => s.out[key]).map(s => ({ y: s.y, ...s.out[key] })).map(v => ({ y: v.y, t: v.transform.slice(0, 90), o: v.opacity, top: v.top }));
    }
  }
  fs.writeFileSync("docs/research/found-formed/animation-scroll-probe.json", JSON.stringify({ all, changed }, null, 2));
  console.log("\nCHANGED ELEMENTS:", Object.keys(changed).length);
  for (const [key, series] of Object.entries(changed)) {
    console.log("\n###", key);
    console.log(JSON.stringify(series.filter((_, i) => i < 10 || i > series.length - 4), null, 0).slice(0, 1800));
  }
  await ctx.close();
}
await browser.close();
