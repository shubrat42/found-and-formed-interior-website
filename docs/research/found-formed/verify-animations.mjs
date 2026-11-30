import { chromium } from "playwright";

const BASE = "http://localhost:3000";
const browser = await chromium.launch();
const errors = [];
const results = {};

function watch(page) {
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
}

// Desktop
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.waitForTimeout(300);

  const frames = [];
  for (let i = 0; i < 34; i++) {
    const frame = await page.evaluate(() => {
      const img = document.querySelector("#top img");
      const living = document.querySelector(".hero-intro-living");
      const fn = document.querySelector(".hero-intro-function");
      const plus = document.querySelector(".hero-intro-plus");
      const link = document.querySelector(".hero-intro-link");
      const siteHeader = document.querySelector("body > header");
      const words = [...document.querySelectorAll("#top .tr-inner")];
      const sample = [0, Math.floor(words.length / 2), words.length - 1]
        .filter((n) => n >= 0 && words[n])
        .map((n) => ({ n, o: +getComputedStyle(words[n]).opacity, t: getComputedStyle(words[n]).transform }));
      return {
        img: img ? getComputedStyle(img).transform : null,
        living: living ? { o: getComputedStyle(living).opacity, t: getComputedStyle(living).transform } : null,
        fn: fn ? { o: getComputedStyle(fn).opacity, t: getComputedStyle(fn).transform } : null,
        plus: plus ? { o: getComputedStyle(plus).opacity, t: getComputedStyle(plus).transform } : null,
        link: link ? { o: getComputedStyle(link).opacity, t: getComputedStyle(link).transform } : null,
        siteHeader: siteHeader ? { o: getComputedStyle(siteHeader).opacity, t: getComputedStyle(siteHeader).transform } : null,
        words: sample,
        overflow: document.documentElement.scrollWidth - innerWidth,
      };
    });
    frames.push({ ms: i * 100 + 300, ...frame });
    await page.waitForTimeout(100);
  }
  results.intro = frames;
  const first = frames[0];
  const mid = frames[6];
  const end = frames[frames.length - 1];
  console.log("INTRO first", JSON.stringify(first));
  console.log("INTRO ~900ms", JSON.stringify(mid));
  console.log("INTRO end", JSON.stringify(end));
  console.log(
    "INTRO changed:",
    JSON.stringify({
      img: first.img !== end.img,
      living: first.living?.t !== end.living?.t,
      function: first.fn?.t !== end.fn?.t,
      plus: first.plus?.t !== end.plus?.t,
      header: first.siteHeader?.t !== end.siteHeader?.t,
      words: first.words[0]?.o !== end.words[0]?.o,
    }),
  );

  await page.waitForTimeout(1200);
  const heroDone = await page.evaluate(() => {
    const words = [...document.querySelectorAll("#top .tr-inner")];
    return {
      words: words.length,
      visible: words.filter((w) => +getComputedStyle(w).opacity > 0.9).length,
      heroOverflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  results.heroDone = heroDone;
  console.log("HERO DONE", JSON.stringify(heroDone));

  // About text reveal
  await page.evaluate(() => window.scrollTo(0, 980));
  await page.waitForTimeout(220);
  const aboutEarly = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("#about .text-reveal .tr-inner")];
    return { total: nodes.length, visible: nodes.filter((n) => +getComputedStyle(n).opacity > 0.9).length };
  });
  await page.waitForTimeout(1400);
  const aboutLate = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("#about .text-reveal .tr-inner")];
    return {
      total: nodes.length,
      visible: nodes.filter((n) => +getComputedStyle(n).opacity > 0.9).length,
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  results.about = { early: aboutEarly, late: aboutLate };
  console.log("ABOUT REVEAL", JSON.stringify({ aboutEarly, aboutLate }));

  // Collage zoom
  const collageTop = await page.evaluate(() => {
    const img = document.querySelector("[data-collage-image]");
    const section = img?.closest("section");
    return section ? section.offsetTop : 0;
  });
  const collage = [];
  for (const y of [collageTop - 700, collageTop - 300, collageTop, collageTop + 300, collageTop + 700]) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(350);
    collage.push(
      await page.evaluate((scroll) => {
        const el = document.querySelector("[data-collage-image]");
        return { y: scroll, scrollY: Math.round(window.scrollY), transform: el ? getComputedStyle(el).transform : null };
      }, y),
    );
  }
  results.collage = collage;
  console.log("COLLAGE", JSON.stringify(collage));

  // Stacked project panels
  const projectsTop = await page.evaluate(() => document.querySelector("#projects > section")?.offsetTop ?? 0);
  const projects = [];
  for (const offset of [0, 400, 900, 1000, 1800, 1900, 2700]) {
    const y = projectsTop + offset;
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(350);
    projects.push(
      await page.evaluate((scroll) => {
        const panels = [...document.querySelectorAll("#projects > section")];
        return {
          y: scroll,
          scrollY: Math.round(window.scrollY),
          panels: panels.map((panel) => {
            const r = panel.getBoundingClientRect();
            const c = getComputedStyle(panel);
            return {
              top: Math.round(r.top),
              pos: c.position,
              opacity: c.opacity,
              title: panel.querySelector("h2")?.textContent?.trim(),
            };
          }),
        };
      }, y),
    );
  }
  results.projects = projects;
  console.log("PROJECTS", JSON.stringify(projects));

  // CTA reveals and slide
  const ctaTop = await page.evaluate(() => document.getElementById("contact")?.offsetTop ?? 0);
  const cta = [];
  for (const offset of [-300, 0, 234, 634, 1200]) {
    const y = ctaTop + offset;
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(600);
    cta.push(
      await page.evaluate((scroll) => {
        const section = document.getElementById("contact");
        const slides = [...section.querySelectorAll("[data-cta-slide]")].map((el) => ({
          from: el.dataset.ctaSlide,
          t: getComputedStyle(el).transform,
        }));
        const words = [...section.querySelectorAll("h2 .tr-inner")].map((w) => ({
          text: w.textContent,
          o: +getComputedStyle(w).opacity,
          t: getComputedStyle(w).transform,
        }));
        return { y: scroll, scrollY: Math.round(window.scrollY), slides, words };
      }, y),
    );
  }
  results.cta = cta;
  console.log("CTA", JSON.stringify(cta));

  // Menu open
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /MENU/i }).click();
  const menu = [];
  for (let i = 0; i < 8; i++) {
    menu.push(
      await page.evaluate((ms) => {
        const el = document.getElementById("site-menu");
        const c = getComputedStyle(el);
        return {
          ms,
          clip: c.clipPath,
          opacity: c.opacity,
          links: [...el.querySelectorAll("a")].slice(0, 4).map((a) => a.textContent?.trim()),
        };
      }, i * 80),
    );
    await page.waitForTimeout(80);
  }
  results.menu = menu;
  console.log("MENU", JSON.stringify(menu));
  await page.getByRole("button", { name: /CLOSE/i }).click();
  await page.waitForTimeout(700);

  // Footer hide
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(700);
  const footer = await page.evaluate(() => {
    const h = document.querySelector("body > header");
    return { headerOpacity: h ? getComputedStyle(h).opacity : null };
  });
  results.footer = footer;
  console.log("FOOTER", JSON.stringify(footer));

  await ctx.close();
}

// Mobile
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.waitForTimeout(3900);
  const top = await page.evaluate(() => ({
    words: [...document.querySelectorAll("#top .tr-inner")].filter((w) => +getComputedStyle(w).opacity > 0.9).length,
    overflow: document.documentElement.scrollWidth - innerWidth,
    projects: document.querySelectorAll("#projects > section").length,
  }));
  const mobileProjectsTop = await page.evaluate(() => document.querySelector("#projects > section")?.offsetTop ?? 0);
  await page.evaluate((v) => window.scrollTo(0, v), mobileProjectsTop + 1000);
  await page.waitForTimeout(400);
  const mobileProjects = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    panels: [...document.querySelectorAll("#projects > section")].map((p) => ({
      top: Math.round(p.getBoundingClientRect().top),
      pos: getComputedStyle(p).position,
    })),
  }));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: /MENU/i }).click();
  await page.waitForTimeout(500);
  const mobileMenu = await page.evaluate(() => {
    const el = document.getElementById("site-menu");
    return {
      clip: getComputedStyle(el).clipPath,
      opacity: getComputedStyle(el).opacity,
      aboutVisible: !![...el.querySelectorAll("a")].find((a) => a.textContent?.trim() === "About"),
    };
  });
  results.mobile = { top, mobileProjects, mobileMenu };
  console.log("MOBILE", JSON.stringify(results.mobile));
  await ctx.close();
}

console.log("ERRORS", JSON.stringify(errors));
await browser.close();
