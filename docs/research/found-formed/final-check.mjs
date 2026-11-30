import { chromium } from "playwright";
import fs from "node:fs";

const refs = "docs/design-references/found-formed/final";
fs.mkdirSync(refs, { recursive: true });
const browser = await chromium.launch();

const page = await (
  await browser.newContext({ viewport: { width: 1440, height: 900 } })
).newPage();
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
await page.waitForTimeout(1200);

await page.screenshot({ path: `${refs}/desktop-top.png` });

await page.evaluate(() => window.scrollTo(0, 800));
await page.waitForTimeout(1400);
await page.screenshot({ path: `${refs}/desktop-hero-transition.png` });
console.log(
  "header at 800:",
  await page.evaluate(() => {
    const btn = document.querySelector("header button");
    return {
      color: getComputedStyle(btn).color,
      heroTop: Math.round(
        document.querySelector("#top").getBoundingClientRect().top,
      ),
      aboutTop: Math.round(
        document.querySelector("#about").getBoundingClientRect().top,
      ),
      scrollY,
    };
  }),
);

await page.evaluate(() => window.scrollTo(0, 5200));
await page.waitForTimeout(1000);
await page.screenshot({ path: `${refs}/desktop-project.png` });

await page.evaluate(() => window.scrollTo(0, 9600));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${refs}/desktop-cta.png` });

await page.evaluate(() => window.scrollTo(0, 20000));
await page.waitForTimeout(1200);
await page.screenshot({ path: `${refs}/desktop-footer.png` });
console.log(
  "footer/header:",
  await page.evaluate(() => {
    const header = document.querySelector("header");
    const mark = [...document.querySelectorAll("footer p")].find(
      (el) => el.textContent?.trim() === "FOUND + FORMED",
    );
    const r = mark?.getBoundingClientRect();
    return {
      headerOpacity: getComputedStyle(header).opacity,
      markRight: r ? Math.round(r.right) : null,
      bodyW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      pageH: document.body.scrollHeight,
    };
  }),
);

const images = await page.evaluate(() =>
  [...document.querySelectorAll("img")].map((img) => ({
    src: img.getAttribute("src"),
    ok: img.complete && img.naturalWidth > 0,
  })),
);
console.log(
  "images",
  images.length,
  "broken",
  images.filter((image) => !image.ok),
);
await page.context().close();

const mobile = await (
  await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
).newPage();
await mobile.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await mobile.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: `${refs}/mobile-top.png` });

await mobile.evaluate(() => window.scrollTo(0, 3100));
await mobile.waitForTimeout(900);
await mobile.screenshot({ path: `${refs}/mobile-project.png` });

await mobile.evaluate(() => window.scrollTo(0, 9300));
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: `${refs}/mobile-cta.png` });

const ctaInfo = await mobile.evaluate(() => {
  const h2s = [...document.querySelectorAll("#contact h2")];
  return {
    pageH: document.body.scrollHeight,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    lines: h2s.map((h) => {
      const r = h.getBoundingClientRect();
      return {
        text: h.textContent?.trim(),
        w: Math.round(r.width),
        h: Math.round(r.height),
        top: Math.round(r.top + scrollY),
      };
    }),
  };
});
console.log("mobile cta", ctaInfo);

await mobile.evaluate(() => window.scrollTo(0, 30000));
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: `${refs}/mobile-footer.png` });
console.log(
  "mobile footer",
  await mobile.evaluate(() => {
    const mark = [...document.querySelectorAll("footer p")].find(
      (el) => el.textContent?.trim() === "FOUND + FORMED",
    );
    const r = mark?.getBoundingClientRect();
    return {
      markRight: r ? Math.round(r.right) : null,
      innerW: window.innerWidth,
      headerOpacity: getComputedStyle(document.querySelector("header")).opacity,
    };
  }),
);

await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.waitForTimeout(1200);
await mobile.getByRole("button", { name: /MENU/i }).click();
await mobile.waitForTimeout(700);
await mobile.screenshot({ path: `${refs}/mobile-menu.png` });
await mobile.locator("#site-menu").getByRole("link", { name: "News" }).click();
await mobile.waitForTimeout(1500);
console.log(
  "mobile menu nav:",
  await mobile.evaluate(() => ({
    y: Math.round(scrollY),
    newsTop: Math.round(
      document.querySelector("#news").getBoundingClientRect().top,
    ),
    menuHidden: document
      .querySelector("#site-menu")
      ?.getAttribute("aria-hidden"),
  })),
);
await mobile.context().close();

await browser.close();
