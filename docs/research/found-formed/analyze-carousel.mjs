import { chromium } from "playwright";
const BASE="https://foundformed.framer.website/";
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1440,height:900}});
const page=await ctx.newPage();
await page.goto(BASE,{waitUntil:"networkidle",timeout:60000});
await page.waitForTimeout(3000);
await page.evaluate(()=>window.scrollTo(0,3800));
await page.waitForTimeout(1000);
const structure=await page.evaluate(()=>{
  const secs=[...document.querySelectorAll('[data-framer-name^="Project"]')].map(el=>{
    const r=el.getBoundingClientRect();
    return {name:el.getAttribute('data-framer-name'),tag:el.tagName,cls:el.className,top:Math.round(r.top+scrollY),h:Math.round(r.height),w:Math.round(r.width),style:el.getAttribute('style')?.slice(0,180),imgs:[...el.querySelectorAll('img')].map(i=>({src:i.currentSrc.split('/').pop()?.slice(0,30),top:Math.round(i.getBoundingClientRect().top),w:Math.round(i.getBoundingClientRect().width)}))};
  });
  const sec = document.querySelector('section[data-framer-name="Project 1"]');
  const parents=[]; let p=sec;
  while(p&&p!==document.body){parents.push({tag:p.tagName,cls:(p.className||'').toString().slice(0,70),name:p.getAttribute('data-framer-name'),style:p.getAttribute('style')?.slice(0,200)});p=p.parentElement;}
  return {secs,parents};
});
console.log(JSON.stringify(structure,null,1).slice(0,8000));
const rows=[];
for(let y=3500;y<=6600;y+=100){
  await page.evaluate(v=>window.scrollTo(0,v),y);
  await page.waitForTimeout(220);
  const snap=await page.evaluate(()=>{
    const secs=[...document.querySelectorAll('section[data-framer-name^="Project "]')];
    return secs.map(sec=>{
      const r=sec.getBoundingClientRect();
      const c=getComputedStyle(sec);
      const imgs=[...sec.querySelectorAll('img')].map(img=>{const ir=img.getBoundingClientRect();const ic=getComputedStyle(img);return {src:img.currentSrc.split('/').pop()?.slice(0,24),top:Math.round(ir.top),left:Math.round(ir.left),w:Math.round(ir.width),op:ic.opacity,t:ic.transform};});
      const txt=[...sec.querySelectorAll('h2,p')].slice(0,3).map(t=>({text:(t.innerText||'').replace(/\s+/g,' ').slice(0,24),op:getComputedStyle(t).opacity,t:getComputedStyle(t).transform}));
      return {name:sec.getAttribute('data-framer-name'),top:Math.round(r.top),h:Math.round(r.height),op:c.opacity,t:c.transform,z:c.zIndex,imgs,txt};
    });
  });
  rows.push({y,...{secs:snap}});
}
const fs=await import('node:fs');
fs.writeFileSync('docs/research/found-formed/carousel-probe.json',JSON.stringify(rows,null,2));
for(const r of rows.filter((_,i)=>i%4===0)) console.log('y',r.y,JSON.stringify(r.secs).slice(0,700));
await browser.close();
