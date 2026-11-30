import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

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

const shots = new Set([
  "/about",
  "/projects",
  "/projects/sanur-house",
  "/projects/paradiso-house",
  "/news",
  "/news/top-3-architecture-bureau-in-germany",
  "/contact",
]);

const desktopDir = path.resolve(
  "docs/design-references/found-formed/pages/desktop",
);
const mobileDir = path.resolve(
  "docs/design-references/found-formed/pages/mobile",
);
await mkdir(desktopDir, { recursive: true });
await mkdir(mobileDir, { recursive: true });

for (let attempt = 0; attempt < 30; attempt += 1) {
  try {
    const response = await fetch(BASE);
    if (response.ok) break;
  } catch {
    // Server still starting.
  }
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});

const problems = [];
page.on("console", (message) => {
  if (message.type() === "error") {
    problems.push(`console: ${message.text()}`);
  }
});
page.on("pageerror", (error) => {
  problems.push(`pageerror: ${error.message}`);
});

async function autoScroll() {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((value) => window.scrollTo(0, value), y);
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(400);
}

for (const route of routes) {
  problems.length = 0;
  const response = await page.goto(`${BASE}${route}`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  await autoScroll();

  const metrics = await page.evaluate(() => ({
    title: document.title,
    h1: Array.from(document.querySelectorAll("h1")).map((element) =>
      (element.textContent || "").trim().replace(/\s+/g, " "),
    ),
    height: document.body.scrollHeight,
    overflow:
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    headerColor: getComputedStyle(document.querySelector("header")).color,
  }));

  console.log(
    `${route} status=${response?.status()} h=${metrics.height} overflow=${metrics.overflow} h1="${metrics.h1[0] || ""}"`,
  );

  if (response?.status() !== 200) problems.push(`status ${response?.status()}`);
  if (metrics.overflow > 1) problems.push(`horizontal overflow ${metrics.overflow}`);
  if (metrics.h1.length === 0) problems.push("missing h1");
  if (problems.length) {
    console.log(`  PROBLEMS: ${problems.join(" | ")}`);
  }

  if (shots.has(route) && route !== "/") {
    const name = route.replaceAll("/", "-").replace(/^-/, "") || "home";
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(700);
    await page.screenshot({
      path: path.join(desktopDir, `${name}.jpg`),
      fullPage: true,
      type: "jpeg",
      quality: 55,
    });
  }
}

// Header contrast on cream and dark pages.
for (const [route, expected] of [
  ["/projects", "rgb(0, 0, 0)"],
  ["/projects/sanur-house", "rgb(0, 0, 0)"],
  ["/about", "rgb(255, 255, 255)"],
  ["/contact", "rgb(0, 0, 0)"],
]) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const color = await page.evaluate(
    () => getComputedStyle(document.querySelector("header")).color,
  );
  console.log(`header ${route} color=${color} expected=${expected}`);
}

// Menu navigation from the homepage.
await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /menu/i }).click();
await page.waitForTimeout(600);
await page.locator("#site-menu").getByRole("link", { name: "Projects" }).click();
await page.waitForURL("**/projects", { timeout: 10000 });
await page.waitForTimeout(600);
const menuState = await page.evaluate(() => ({
  path: window.location.pathname,
  overflow: document.body.style.overflow,
  menuHidden: document.querySelector("#site-menu")?.getAttribute("aria-hidden"),
}));
console.log("menu navigation:", JSON.stringify(menuState));
if (menuState.path !== "/projects" || menuState.overflow !== "") {
  console.log("  PROBLEM: menu navigation or scroll unlock failed");
}

// Load More reveals the remaining two projects.
await page.goto(`${BASE}/projects`, { waitUntil: "networkidle" });
const beforeCount = await page.locator('a[data-cursor="View Project"]').count();
await page.getByRole("button", { name: "Load More" }).click();
await page.waitForTimeout(400);
const afterCount = await page.locator('a[data-cursor="View Project"]').count();
console.log(`load more: ${beforeCount} -> ${afterCount}`);
if (afterCount !== 6) console.log("  PROBLEM: Load More did not reveal six projects");

// Contact form submission.
await page.goto(`${BASE}/contact`, { waitUntil: "networkidle" });
const contactForm = page.locator("main form");
await contactForm.getByPlaceholder("Name").fill("Test Visitor");
await contactForm.getByPlaceholder("Email").fill("visitor@example.com");
await contactForm
  .getByPlaceholder("Message")
  .fill("I would like to discuss a project.");
await contactForm.getByRole("button", { name: "Submit" }).click();
await page.waitForTimeout(300);
const status = await contactForm.getByRole("status").textContent();
console.log(`contact status: ${status}`);
if (!status?.includes("Thank you")) {
  console.log("  PROBLEM: contact form did not confirm submission");
}

// Mobile overflow pass.
await page.setViewportSize({ width: 390, height: 844 });
for (const route of routes) {
  await page.goto(`${BASE}${route}`, {
    waitUntil: "networkidle",
    timeout: 60000,
  });
  const metrics = await page.evaluate(() => ({
    overflow:
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    height: document.body.scrollHeight,
  }));
  console.log(`mobile ${route} h=${metrics.height} overflow=${metrics.overflow}`);
  if (metrics.overflow > 1) {
    console.log(`  PROBLEM: mobile horizontal overflow ${metrics.overflow}`);
  }
}

for (const route of ["/about", "/projects", "/contact"]) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await autoScroll();
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
  await page.screenshot({
    path: path.join(mobileDir, `${route.replace("/", "")}.jpg`),
    fullPage: true,
    type: "jpeg",
    quality: 55,
  });
}

await browser.close();
