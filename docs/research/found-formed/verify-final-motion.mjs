import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const routes = [
  "/",
  "/about",
  "/projects",
  "/projects/sanur-house",
  "/projects/villa-cavaleri",
  "/projects/lake-estate",
  "/projects/villa-248",
  "/projects/the-communion",
  "/projects/paradiso-house",
  "/news",
  "/news/meet-anthoni-the-visionary-behind-found-formed",
  "/news/top-3-architecture-bureau-in-germany",
  "/news/latest-commercial-design-by-found-formed",
  "/news/how-we-developed-our-work-culture",
  "/news/villa-248-nominated-as-villa-of-the-year",
  "/contact",
];

const browser = await chromium.launch();
const errors = [];

// Project stacking boundary
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.waitForTimeout(4500);

  const top = await page.evaluate(() => document.querySelector("#projects > section")?.offsetTop ?? 0);
  const rows = [];
  for (const offset of [0, 900, 1800, 1900, 2600, 2690, 2700]) {
    await page.evaluate((v) => window.scrollTo(0, v), top + offset);
    await page.waitForTimeout(350);
    rows.push(
      await page.evaluate((scroll) => {
        const panels = [...document.querySelectorAll("#projects > section")].map((panel) => {
          const r = panel.getBoundingClientRect();
          return { top: Math.round(r.top), z: getComputedStyle(panel).zIndex };
        });
        const services = document.querySelector('section[aria-label="What we do"]');
        return {
          scroll,
          panels,
          servicesTop: services ? Math.round(services.getBoundingClientRect().top) : null,
        };
      }, top + offset),
    );
  }
  console.log("PROJECT BOUNDARY", JSON.stringify(rows));
  await ctx.close();
}

// Full route sweep
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

  for (const route of routes) {
    const response = await page.goto(`${BASE}${route}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      height: document.body.scrollHeight,
      hiddenReveals: [...document.querySelectorAll(".text-reveal")].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top < innerHeight && r.bottom > 0 && !el.classList.contains("is-visible");
      }).length,
    }));
    console.log(
      route,
      response?.status(),
      "overflow",
      info.overflow,
      "height",
      info.height,
      "visible-unrevealed",
      info.hiddenReveals,
    );
  }
  await ctx.close();
}

console.log("ERRORS", JSON.stringify(errors));
await browser.close();
