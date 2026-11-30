import { chromium } from "playwright";
const b = await chromium.launch();
async function check(url,label){
  const p = await (await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})).newPage();
  await p.goto(url,{waitUntil:"networkidle"});
  await p.waitForTimeout(2500);
  const d = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll("[data-framer-name]").forEach(el => {
      const name = el.getAttribute("data-framer-name");
      const r = el.getBoundingClientRect();
      if (r.height < 300 || r.width < 300) return;
      if (!["Hero","About","Projects","Services","News","Get In Touch","Desktop","Project 1","Project 2","Project 3"].includes(name)) return;
      out.push({name, top: Math.round(r.top + scrollY), h: Math.round(r.height)});
    });
    return {out, pageH: document.body.scrollHeight};
  });
  console.log(label, JSON.stringify(d,null,1));
  await p.context().close();
}
await check("https://foundformed.framer.website/","SOURCE");
await check("http://localhost:3000/","LOCAL");
await b.close();
