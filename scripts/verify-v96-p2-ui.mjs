// v96 보완 브라우저 실기 확인 — 데스크톱·모바일에서 상단 작품 줄·헤더 집계·Others 배지를 본다.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const url = pathToFileURL(fileURLToPath(new URL('index.html', dist))).href;
const shots = new URL('file:///workspace/browser/');

const browser = await chromium.launch();
const results = {};
for (const [name, viewport] of Object.entries({ desktop: { width: 1366, height: 900 }, mobile: { width: 390, height: 844 } })) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  await page.waitForTimeout(300);
  const row = page.locator('#nav-x-work-row');
  const box = await row.boundingBox();
  const stat = await page.locator('#work-browser-stat').innerText();
  const others = await page.locator('[data-work-card="others"]').innerText();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.screenshot({ path: new URL(`v96-p2-${name}.png`, shots).pathname, fullPage: false });
  // 작품 도감을 펼쳐 Others 칸까지 보이게 한 장 더.
  await page.locator('#work-browser-toggle').click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: new URL(`v96-p2-${name}-browser.png`, shots).pathname, fullPage: false });
  results[name] = {
    rowHidden: await row.isHidden(),
    rowHeight: box?.height ?? 0,
    stat,
    othersBadge: others.split('\n')[0],
    overflowX: overflow,
    errors
  };
  await context.close();
}
await browser.close();
console.log(JSON.stringify(results, null, 2));
