import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({viewport:{width:1000,height:300}})
await p.goto('http://localhost:5173/logos/tata-autocomp.svg'); await p.screenshot({path:'qa/shots/after/tata-svg.png'})
const r = await p.evaluate(async()=>{const i=new Image(); i.src='/logos/tata-autocomp.svg'; await i.decode().catch(e=>0); return [i.naturalWidth,i.naturalHeight]})
console.log(r); await b.close()
