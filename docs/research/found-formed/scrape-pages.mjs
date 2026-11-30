import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://foundformed.framer.website";
const DEFAULT_ROUTES = [
  "about",
  "projects",
  "projects/sanur-house",
  "projects/villa-cavaleri",
  "projects/lake-estate",
  "news",
  "news/top-3-architecture-bureau-in-germany",
  "news/meet-anthoni-the-visionary-behind-found-formed",
  "news/latest-commercial-design-by-found-formed",
  "contact",
];
const ROUTES = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_ROUTES;

const outDir = path.resolve("docs/research/found-formed/pages");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const route of ROUTES) {
  const slug = route.replaceAll("/", "-");
  const url = `${BASE}/${route}`;
  console.log(`\n=== ${url} ===`);
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });

    // Scroll through the page to trigger lazy images and scroll animations.
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);

    const data = await page.evaluate(() => {
      const text = (document.body.innerText || "").replace(/\n{3,}/g, "\n\n").trim();
      const images = Array.from(document.querySelectorAll("img"))
        .map((img) => ({
          src: img.currentSrc || img.src,
          alt: img.alt,
          width: img.naturalWidth,
          height: img.naturalHeight,
        }))
        .filter((img) => img.src && !img.src.startsWith("data:"));
      const links = Array.from(document.querySelectorAll("a[href]")).map((a) => ({
        href: a.getAttribute("href"),
        text: (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80),
      }));
      const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4")).map((h) => ({
        tag: h.tagName,
        text: (h.textContent || "").trim().replace(/\s+/g, " "),
        font: getComputedStyle(h).fontFamily,
        size: getComputedStyle(h).fontSize,
        weight: getComputedStyle(h).fontWeight,
      }));
      return {
        title: document.title,
        description:
          document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
        height: document.body.scrollHeight,
        text,
        images,
        links,
        headings,
      };
    });

    await writeFile(path.join(outDir, `${slug}.json`), JSON.stringify(data, null, 2));
    await page.screenshot({
      path: path.join(outDir, `${slug}.jpg`),
      fullPage: true,
      type: "jpeg",
      quality: 55,
    });
    console.log(`height=${data.height} text=${data.text.length} images=${data.images.length}`);
  } catch (error) {
    console.error(`FAILED ${route}: ${error.message}`);
  }
}

await browser.close();
