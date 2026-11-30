import { chromium } from "playwright";
import fs from "node:fs";

const refs = "docs/design-references/found-formed/local";
fs.mkdirSync(refs, { recursive: true });
fs.mkdirSync(`${refs}/scroll`, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function prepare(width, height, isMobile = false) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile,
    hasTouch: isMobile,
  });
  const page = await ctx.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: "html{scroll-behavior:auto!important}",
  });
  await page.waitForTimeout(1500);
  return { ctx, page };
}

// Desktop
{
  const { ctx, page } = await prepare(1440, 900);
  const total = await page.evaluate(() => document.body.scrollHeight);
  console.log("desktop height", total);

  await page.screenshot({ path: `${refs}/desktop-top.png` });

  for (let y = 0; y < total; y += 800) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(600);
    await page.screenshot({
      path: `${refs}/scroll/desktop-${String(y).padStart(5, "0")}.png`,
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 1) console.log("horizontal overflow at", y, overflow);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${refs}/desktop-full.png`, fullPage: true });

  // menu
  await page.getByRole("button", { name: /MENU/i }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${refs}/desktop-menu.png` });
  const menu = page.locator("#site-menu");
  const menuVisible = await menu
    .getByRole("link", { name: "About", exact: true })
    .isVisible();
  await menu.getByRole("link", { name: "Projects", exact: true }).click();
  await page.waitForTimeout(1600);
  const afterMenu = await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    aboutTop: Math.round(
      document.querySelector("#projects")?.getBoundingClientRect().top ?? -1,
    ),
    bodyOverflow: document.body.style.overflow,
  }));
  console.log("menu visible", menuVisible, "after nav", afterMenu);

  // badge check
  const banned = await page.evaluate(() => {
    const text = document.body.innerText;
    return ["Get Template", "Made in Framer", "Template by VISUVIUM"].filter(
      (item) => text.includes(item),
    );
  });
  console.log("template chrome present:", banned);

  // services hover
  await page.evaluate(() =>
    document.querySelector('[aria-label="What we do"]')?.scrollIntoView(),
  );
  await page.waitForTimeout(1200);
  const serviceButtons = page.getByRole("button", { name: /Furniture Design/i });
  await serviceButtons.hover();
  await page.waitForTimeout(900);
  const pressed = await serviceButtons.getAttribute("aria-pressed");
  console.log("furniture service pressed:", pressed);
  await page.screenshot({ path: `${refs}/desktop-services-hover.png` });

  await ctx.close();
}

// Mobile
{
  const { ctx, page } = await prepare(390, 844, true);
  const total = await page.evaluate(() => document.body.scrollHeight);
  console.log("mobile height", total);
  await page.screenshot({ path: `${refs}/mobile-top.png` });

  for (let y = 0; y < total; y += 760) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(600);
    await page.screenshot({
      path: `${refs}/scroll/mobile-${String(y).padStart(5, "0")}.png`,
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    if (overflow > 1) console.log("mobile horizontal overflow at", y, overflow);
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${refs}/mobile-full.png`, fullPage: true });

  await page.getByRole("button", { name: /MENU/i }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${refs}/mobile-menu.png` });
  console.log(
    "mobile menu About visible:",
    await page
      .locator("#site-menu")
      .getByRole("link", { name: "About", exact: true })
      .isVisible(),
  );
  await ctx.close();
}

console.log("ERRORS", errors);
await browser.close();
