import { chromium } from "playwright";
const b = await chromium.launch();
{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
  await p.waitForTimeout(2200);
  const d = await p.evaluate(() => {
    const plus = [...document.querySelectorAll('[data-framer-name="Plus Icon"], [data-framer-name="Plus"]')].map(el => ({name: el.getAttribute("data-framer-name"), rect: el.getBoundingClientRect().toJSON(), child: el.firstElementChild?.getBoundingClientRect().toJSON()}));
    const h1s = [...document.querySelectorAll("h1")].map(el => ({text:(el.textContent||'').trim(), rect:el.getBoundingClientRect().toJSON(), style:getComputedStyle(el).cssText.slice(0,0), font:getComputedStyle(el).fontSize}));
    const footer = document.querySelector("footer")?.getBoundingClientRect().toJSON();
    const main = document.querySelector("main")?.getBoundingClientRect().toJSON();
    return {plus, h1s, footer, main, bodyH: document.body.scrollHeight};
  });
  console.log("SOURCE", JSON.stringify(d,null,1));
  await p.context().close();
}
{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  await p.evaluate(() => window.scrollTo(0, 800));
  await p.waitForTimeout(900);
  const d = await p.evaluate(() => {
    const header = document.querySelector("header");
    const btn = [...header.querySelectorAll("button")][0];
    const logo = header.querySelector("a");
    const navs = [...document.querySelectorAll("[data-nav]")].map(el => ({nav:el.dataset.nav, rect:el.getBoundingClientRect().toJSON()}));
    return {headerColor:getComputedStyle(header).color, btnColor:getComputedStyle(btn).color, logoColor:getComputedStyle(logo).color, navs, scrollY, h1s:[...document.querySelectorAll("h1")].map(el=>el.getBoundingClientRect().toJSON())};
  });
  console.log("LOCAL", JSON.stringify(d,null,1));
  await p.context().close();
}
await b.close();
