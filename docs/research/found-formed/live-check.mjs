import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
await p.waitForTimeout(4000);
await p.screenshot({ path: "docs/design-references/found-formed/source-hero-now.png" });
const info = await p.evaluate(() => [...document.querySelectorAll("img")].slice(0,4).map(img => ({src: img.currentSrc, srcset: img.getAttribute("srcset"), rect: img.getBoundingClientRect().toJSON()})));
console.log(JSON.stringify(info, null, 1));
await b.close();
