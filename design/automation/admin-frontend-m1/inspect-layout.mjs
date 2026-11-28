import { chromium } from '@playwright/test';
import fs from 'node:fs';
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page=await browser.newPage({viewport:{width:1024,height:900}});await page.goto('http://127.0.0.1:5173/bookings');await page.getByRole('table').waitFor();
const results=await page.evaluate(()=>({document:document.documentElement.scrollWidth, viewport:innerWidth,boxes:[...document.querySelectorAll('body,.app-shell,main,.table-scroll,table,caption,.sr-only')].map(el=>({tag:el.tagName,class:el.className,text:el.textContent?.slice(0,40),x:el.getBoundingClientRect().x,w:el.getBoundingClientRect().width,scroll:el.scrollWidth,overflow:getComputedStyle(el).overflow}))}));
console.log(JSON.stringify(results,null,2));fs.writeFileSync('../../docs/evidence/admin-frontend-m1/layout-diagnostic.json',JSON.stringify(results,null,2));
await page.getByRole('button',{name:'Filters',exact:true}).click();console.log('FILTERS',await page.getByRole('dialog').innerHTML());
await browser.close();
