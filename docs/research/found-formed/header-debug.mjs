import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
for (const y of [2400, 3000, 3200, 3600, 3800, 4000]) {
  await p.evaluate((v) => window.scrollTo(0, v), y);
  await p.waitForTimeout(800);
  const d = await p.evaluate(() => {
    const btn = document.querySelector("header button");
    const logo = document.querySelector("header a");
    const navs = [...document.querySelectorAll("[data-nav]")].map(el => ({nav:el.dataset.nav, top:Math.round(el.getBoundingClientRect().top), bottom:Math.round(el.getBoundingClientRect().bottom)}));
    const els = [document.querySelector("#about"), document.querySelector("#projects")].map(el => el ? {id:el.id, top:Math.round(el.getBoundingClientRect().top), h:Math.round(el.getBoundingClientRect().height)} : null);
    return {scrollY, btnColor:getComputedStyle(btn).color, logoColor:getComputedStyle(logo).color, navs, els};
  });
  console.log(JSON.stringify(d));
}
await b.close();
