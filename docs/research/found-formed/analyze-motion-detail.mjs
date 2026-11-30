import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "https://foundformed.framer.website";
const browser = await chromium.launch();
const out = {};

// Inner page text reveal inventory
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const route of ["about", "projects", "projects/sanur-house", "news", "news/meet-anthoni-the-visionary-behind-found-formed", "contact"]) {
    await page.goto(`${BASE}/${route}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(2600);
    const data = await page.evaluate(() => {
      const blocks = [];
      for (const p of document.querySelectorAll("p")) {
        const spans = [...p.querySelectorAll("span[style]")].filter(s => s.style.display === "inline-block" && /opacity/.test(s.style.cssText));
        if (!spans.length) continue;
        blocks.push({ text: (p.innerText || "").replace(/\s+/g, " ").trim().slice(0, 100), spans: spans.length, revealed: spans.filter(s => parseFloat(getComputedStyle(s).opacity) > .5).length, top: Math.round(p.getBoundingClientRect().top + scrollY) });
      }
      return { h: document.body.scrollHeight, appear: [...document.querySelectorAll("[data-framer-appear-id]")].length, blocks };
    });
    out[route] = data;
    console.log(`\n${route} h=${data.h} appear=${data.appear} textBlocks=${data.blocks.length}`);
    for (const b of data.blocks) console.log(`  ${b.top} spans=${b.spans} revealed=${b.revealed} :: ${b.text}`);
  }
  await ctx.close();
}

// Menu open animation + hero paragraph span structure
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(4200);
  const structure = await page.evaluate(() => {
    const p = document.querySelector('header [data-framer-name="Bottom Text"] p');
    const words = [...p.children].map(w => ({ tag: w.tagName, text: w.innerText, style: w.getAttribute("style"), childCount: w.children.length, childOpacities: [...w.querySelectorAll("span")].slice(0,4).map(s => getComputedStyle(s).opacity) }));
    return { words: words.slice(0, 12), wordCount: words.length };
  });
  out.heroTextStructure = structure;
  console.log("\nHERO TEXT STRUCTURE", JSON.stringify(structure, null, 1).slice(0, 3000));

  await page.getByText("MENU", { exact: true }).first().click();
  const menu = [];
  for (let i = 0; i < 14; i++) {
    const s = await page.evaluate(() => {
      const menu = document.querySelector('[data-framer-name="Dropdown Menu"]');
      const links = [...document.querySelectorAll('[data-framer-name="Left Container"] a')];
      const nav = document.querySelector('[data-framer-name="Navigation"]');
      const r = menu?.getBoundingClientRect();
      return {
        menu: r ? { top: Math.round(r.top), h: Math.round(r.height), t: getComputedStyle(menu).transform, o: getComputedStyle(menu).opacity } : null,
        navTop: nav ? Math.round(nav.getBoundingClientRect().top) : null,
        links: links.map(a => { const c = getComputedStyle(a); return { text: a.innerText.trim().slice(0,12), x: c.transform, o: c.opacity, top: Math.round(a.getBoundingClientRect().top) }; }),
      };
    });
    menu.push({ ms: i * 80, ...s });
    await page.waitForTimeout(80);
  }
  out.menu = menu;
  console.log("\nMENU", JSON.stringify(menu.filter((_, i) => i % 2 === 0), null, 1).slice(0, 5000));
  await ctx.close();
}

// Project carousel + collage + CTA scroll morph
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(3000);

  const probe = async (ys, rootSelector) => {
    const rows = [];
    for (const y of ys) {
      await page.evaluate(v => window.scrollTo(0, v), y);
      await page.waitForTimeout(400);
      const snap = await page.evaluate((rootSel) => {
        const root = document.querySelector(rootSel);
        if (!root) return null;
        const all = [root, ...root.querySelectorAll("*")];
        const rows = [];
        for (const el of all) {
          const c = getComputedStyle(el);
          if (c.transform === "none" && c.opacity === "1") continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          rows.push({
            tag: el.tagName,
            name: el.getAttribute("data-framer-name"),
            cls: (el.className || "").toString().slice(0, 50),
            t: c.transform,
            o: c.opacity,
            top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height),
            text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 30),
          });
        }
        return { y: Math.round(scrollY), rows };
      }, rootSelector);
      rows.push(snap);
    }
    return rows;
  };

  const collageYs = [1700, 1821, 2100, 2400, 2643, 2800, 3000, 3200, 3400, 3600, 3693];
  out.collage = await probe(collageYs, '[data-framer-name="Projects"]');
  const projectYs = [3693, 3800, 4000, 4200, 4400, 4593, 4700, 4900, 5100, 5300, 5493, 5600, 5800, 6000, 6200, 6393];
  out.projects = await probe(projectYs, '[data-framer-name="Projects"]');
  const ctaYs = [8766, 9000, 9400, 9800, 10200, 10700, 11200, 11600, 12000, 12400];
  out.cta = await probe(ctaYs, '[data-framer-name="Get In Touch"]');

  fs.writeFileSync("docs/research/found-formed/motion-detail.json", JSON.stringify(out, null, 2));
  console.log("\nWROTE motion-detail.json; collage rows", out.collage.length, "project rows", out.projects.length, "cta rows", out.cta.length);

  // print compact diffs for project images
  for (const snap of out.projects) {
    if (!snap) continue;
    const imgs = snap.rows.filter(r => r.tag === "IMG" || r.name === "Project" || r.name === "Overlay");
    console.log(`y=${snap.y}`, imgs.slice(0, 8).map(r => `${r.tag}${r.name ? "[" + r.name + "]" : ""} t=${r.t.slice(0, 50)} o=${r.o} top=${r.top} left=${r.left}`).join(" | ").slice(0, 500));
  }
  await ctx.close();
}
await browser.close();
