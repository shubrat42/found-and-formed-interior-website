import { chromium } from "playwright";

const browser = await chromium.launch();

async function measure(url, label, scrolls) {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  for (const y of scrolls) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(900);
    const data = await page.evaluate(() => {
      const find = (text) =>
        [...document.querySelectorAll("h1,h2,h3,h4,h5,p,a,span")].find(
          (el) =>
            el.children.length === 0 &&
            (el.textContent || "").includes(text) &&
            el.checkVisibility(),
        );
      const info = (el) => {
        if (!el) return null;
        const c = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          text: (el.textContent || "").trim().slice(0, 60),
          rect: {
            x: Math.round(r.x),
            y: Math.round(r.y),
            w: Math.round(r.width),
            h: Math.round(r.height),
          },
          size: c.fontSize,
          lh: c.lineHeight,
          weight: c.fontWeight,
          family: c.fontFamily.split(",")[0],
          color: c.color,
          transform: c.transform,
        };
      };
      const logo = [...document.querySelectorAll("header p, header a, a")].find(
        (el) => (el.textContent || "").replace(/\s+/g, " ").trim().startsWith("FOUND"),
      );
      const footer = document.querySelector("footer");
      const wordmark = [...document.querySelectorAll("p,h2,div")].find(
        (el) =>
          el.children.length === 0 &&
          (el.textContent || "").replace(/\s+/g, " ").trim() === "FOUND + FORMED" &&
          el.getBoundingClientRect().width > 500,
      );
      return {
        heading: info(find("Where Spaces")),
        aboutImage: info(find("About Us")) && info(document.querySelectorAll("img")[1]),
        heroLiving: info(find("LIVING")),
        heroFunction: info(find("FUNCTION")),
        headerColor: logo ? getComputedStyle(logo).color : null,
        footerTop: footer ? Math.round(footer.getBoundingClientRect().top) : null,
        wordmark: info(wordmark),
        viewportH: innerHeight,
        pageH: document.body.scrollHeight,
      };
    });
    console.log(label, y, JSON.stringify(data, null, 1));
  }
  await page.context().close();
}

await measure("https://foundformed.framer.website/", "SOURCE", [0, 800, 765]);
await measure("http://localhost:3000/", "LOCAL", [0, 800, 765]);

await browser.close();
