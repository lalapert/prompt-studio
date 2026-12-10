// v95 UI 실측 — 성인 스위치 ON에서 원작 성인 솔로·2인 로맨스 카드가 작품 도감·필터·LoRA 배지로 보이는지.
//
//   node scripts/verify-v95-ui.mjs            # 통과/실패 JSON
//   node scripts/verify-v95-ui.mjs --verbose
//
// `dist/`를 정적으로 서빙해 Chromium으로 열고 DOM을 실제로 잰다. 브라우저 라이브러리가 없는
// 환경(예: libnspr4 누락)에서는 `LD_LIBRARY_PATH=$(python3 /workspace/.apt/ldpath.py)`를 붙인다.
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const dist = new URL('../dist/', import.meta.url).pathname;
const basePath = '/prompt-studio/';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const files = new Set(readdirSync(dist));
const server = createServer((request, response) => {
  if (!request.url.startsWith(basePath)) return response.writeHead(404).end();
  const name = request.url.slice(basePath.length) || 'index.html';
  const type = types[extname(name)];
  if (!type || !files.has(name)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': type }).end(readFileSync(join(dist, name)));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const checks = [];
const check = (name, ok, detail) => checks.push({ name, ok: Boolean(ok), detail });

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(`http://127.0.0.1:${port}${basePath}`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // 1. 일반 화면은 그대로 — 작품 31 · 1251컷(성인 카드가 섞이지 않는다).
  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  await page.waitForTimeout(250);
  const generalStat = await page.locator('#work-browser-stat').innerText();
  check('일반 모드 통계 불변(31작품 · 82캐릭터 · 1251컷)', /31작품 · 82캐릭터 · 1251컷/.test(generalStat), generalStat);

  // 2. 성인 스위치 ON — 작품 도감에 v95 카드가 붙는다.
  await page.locator('[data-main-menu="adult"]').click();
  await page.waitForTimeout(300);
  check('성인 스위치 ON', (await page.locator('#adult-toggle').getAttribute('aria-checked')) === 'true');
  const adultStat = await page.locator('#work-browser-stat').innerText();
  const adultTotal = Number(adultStat.match(/(\d+)컷/)?.[1] ?? 0);
  // v94 머지 후: v93 908 + v94 44 + v95 70 = 1,022컷(작품·캐릭터 수는 20·55 그대로).
  check('성인 도감 통계 20작품 · 55캐릭터 · 1022컷(v93 908 + v94 44 + v95 70)', /20작품 · 55캐릭터 · 1022컷/.test(adultStat) && adultTotal === 1022, adultStat);

  // 3. 체인소 맨 — 마키마 캐릭터 칩에 솔로·로맨스가 함께 잡힌다.
  await page.locator('[data-work-card="work:체인소 맨"]').click();
  await page.waitForTimeout(250);
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  const makimaChip = chips.find(text => text.startsWith('마키마'));
  // v94 머지 후: 기존 51 + v94 5장 + v95 5장 = 61.
  check('마키마 칩에 v94·v95 10장 합산(51 → 61)', /마키마/.test(makimaChip ?? '') && /\b61\b/.test(makimaChip ?? ''), makimaChip ?? '없음');
  check('기타 컷에 v95 로맨스가 섞이지 않는다', !chips.some(text => text.startsWith('기타 컷')), chips.join(' / '));

  const solo = page.locator('article').filter({ hasText: 'KA-V95-MAKIMA-X01' });
  check('솔로 카드 표시', (await solo.count()) === 1);
  check('솔로 카드 LoRA 1.0 배지', (await solo.locator('[data-lora-badge]').innerText()).includes('LoRA 1.0'));
  const soloBody = await solo.locator('.prompt-box').innerText();
  check('솔로 본문 1girl, solo', /1girl, solo, makima/.test(soloBody.replace(/\n+/g, ' ')));
  check('솔로 본문 원작 배경', /public safety office after midnight/.test(soloBody.replace(/\n+/g, ' ')));

  const romance = page.locator('article').filter({ hasText: 'KA-V95-MAKIMA-R01' });
  check('로맨스 카드 표시', (await romance.count()) === 1);
  const romanceBody = await romance.locator('.prompt-box').innerText().then(text => text.replace(/\n+/g, ' '));
  check('로맨스 본문 1boy, 1girl', /1boy, 1girl, hetero, makima/.test(romanceBody));
  check('로맨스 카드 성인·로맨스 태그', /성인/.test(await romance.innerText()) && /로맨스/.test(await romance.innerText()));

  // 4. 장면 태그 '로맨스·밀착' 필터
  const kindChips = await page.locator('[data-kind-chip]').allInnerTexts();
  check('로맨스·밀착 장면 칩', kindChips.some(text => text.startsWith('로맨스·밀착')), kindChips.join(' / '));
  await page.locator('[data-kind-chip="romance"]').click();
  await page.waitForTimeout(200);
  const romanceIds = await page.locator('#prompt-grid article').evaluateAll(nodes =>
    nodes.map(node => node.querySelector('.font-mono.font-bold').textContent.trim()));
  const v95Romance = romanceIds.filter(id => id.startsWith('KA-V95-'));
  check('로맨스 필터에 v95 4컷(체인소 맨)', v95Romance.length === 4, romanceIds.join(' / '));
  check('로맨스 필터 전체 5컷(기존 SR-MAKIMA07 포함)', romanceIds.length === 5, romanceIds.join(' / '));
  const romanceTexts = await page.locator('#prompt-grid article').allInnerTexts();
  check('로맨스 필터 결과 전부 로맨스·밀착', romanceTexts.every(text => /로맨스|밀착/.test(text)));
  await page.locator('[data-kind-chip="romance"]').click();
  await page.waitForTimeout(150);

  // 5. 성인 카드 성기·유륜·노골적 어휘 0건 (화면 본문 기준)
  const allAdultBodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts();
  const forbidden = /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina|cock)\b/i;
  check('성인 화면 본문 성기·유륜 어휘 0', allAdultBodies.every(text => !forbidden.test(text)));

  // 6. 복사 버튼이 로맨스 카드에서도 동작한다.
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.locator('[data-kind-chip="all"]').click();
  await page.waitForTimeout(150);
  const copyTarget = page.locator('article').filter({ hasText: 'KA-V95-MAKIMA-R01' });
  await copyTarget.getByRole('button', { name: '복사', exact: true }).first().click();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  check('로맨스 카드 복사', /1boy, 1girl, hetero, makima/.test(clipboard.replace(/\n+/g, ' ')), clipboard.slice(0, 60));

  check('콘솔·페이지 오류 0', errors.length === 0, errors.slice(0, 3).join(' | '));
} finally {
  await browser.close();
  server.close();
}

const failed = checks.filter(item => !item.ok);
console.log(JSON.stringify({ checks: checks.length, passed: checks.length - failed.length, failed: failed.length, table: checks }, null, 2));
if (failed.length) process.exitCode = 1;
