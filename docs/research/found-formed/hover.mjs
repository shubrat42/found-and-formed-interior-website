import { chromium } from "playwright";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto("https://foundformed.framer.website/", { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
await p.evaluate(() => window.scrollTo(0, 4000));
await p.waitForTimeout(1500);
await p.mouse.move(720, 480);
await p.waitForTimeout(1200);
await p.screenshot({ path: "docs/design-references/found-formed/source-project-hover2.png" });
const info = await p.evaluate(() => {
  const els = document.elementsFromPoint(720, 480).slice(0, 6).map((el) => ({
    tag: el.tagName,
    text: (el.innerText || "").slice(0, 60),
    pos: getComputedStyle(el).position,
    z: getComputedStyle(el).zIndex,
  }));
  const fixed = [...document.querySelectorAll("div")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return getComputedStyle(el).position === "fixed" && r.width > 0 && r.width < 300;
    })
    .map((el) => ({
      text: (el.innerText || "").replace(/\s+/g, " ").slice(0, 40),
      rect: el.getBoundingClientRect().toJSON(),
      bg: getComputedStyle(el).backgroundColor,
      z: getComputedStyle(el).zIndex,
    }));
  return { els, fixed };
});
console.log(JSON.stringify(info, null, 1));
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(800);
await p.getByText("MENU", { exact: true }).first().click();
await p.waitForTimeout(1000);
await p.getByText("CLOSE", { exact: true }).first().click();
await p.waitForTimeout(1200);
await p.screenshot({ path: "docs/design-references/found-formed/source-after-close.png" });
console.log("after close menu visible?", await p.getByText("About", { exact: true }).first().isVisible());
await b.close();
