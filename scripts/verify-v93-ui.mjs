// v93 UI 실측 — 작품 도감·캐릭터/장면 필터·아스나 2종 분리·LoRA 배지·전체 작품 보기.
//
//   node scripts/verify-v93-ui.mjs          # 통과/실패 JSON
//   node scripts/verify-v93-ui.mjs --verbose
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

  // 1. 카라 애니메로 바꾸면 작품 도감이 열린다.
  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  await page.waitForTimeout(250);
  check('작품 도감 표시', await page.locator('#work-browser').isVisible());
  check('작품 카드 31개', (await page.locator('[data-work-card]').count()) === 31, `${await page.locator('[data-work-card]').count()}개`);
  const stat = await page.locator('#work-browser-stat').innerText();
  check('작품 도감 통계', /31작품 · 82캐릭터 · \d+컷/.test(stat), stat);

  // 2. 블루 아카이브 — 캐릭터 칩과 아스나 분리
  await page.locator('[data-work-card="work:블루 아카이브"]').click();
  await page.waitForTimeout(250);
  check('작품 제목', (await page.locator('#active-section-title').innerText()) === '블루 아카이브');
  const charChips = await page.locator('[data-char-chip]').allInnerTexts();
  check('블루 아카이브 캐릭터 8명 + 전체', charChips.length === 9, charChips.join(' / '));
  check('아스나 (블루 아카이브) 칩', charChips.some(text => text.includes('아스나 (블루 아카이브)')), charChips.find(text => text.includes('아스나')) ?? '없음');
  check('블루 아카이브에 아스나 (SAO) 없음', !charChips.some(text => text.includes('아스나 (SAO)')));

  await page.locator('[data-char-chip="asuna"]').click();
  await page.waitForTimeout(200);
  const baAsunaCount = await page.locator('#prompt-grid article').count();
  check('블루 아카이브 아스나 17컷', baAsunaCount === 17, `${baAsunaCount}컷`);
  const badges = await page.locator('[data-character-badge]').allInnerTexts();
  check('아스나 카드 배지 분리', badges.every(text => text === '아스나 (블루 아카이브)'), badges[0]);

  // 3. 소드 아트 온라인 — SAO 아스나
  await page.locator('[data-work-card="work:소드 아트 온라인"]').click();
  await page.waitForTimeout(250);
  const saoChips = await page.locator('[data-char-chip]').allInnerTexts();
  check('SAO 아스나 칩', saoChips.some(text => text.includes('아스나 (SAO)')), saoChips.join(' / '));
  check('SAO 카드 5컷', (await page.locator('#prompt-grid article').count()) === 5);

  // 4. 장면 태그 필터 — 원작 재현·전투
  await page.locator('[data-work-card="work:체인소 맨"]').click();
  await page.waitForTimeout(250);
  const kindChips = await page.locator('[data-kind-chip]').allInnerTexts();
  check('장면 태그 줄(전체·원작·전투·상황)', kindChips.some(t => t.startsWith('전체')) && kindChips.some(t => t.startsWith('원작 재현')) && kindChips.some(t => t.startsWith('전투')), kindChips.join(' / '));
  await page.locator('[data-kind-chip="battle"]').click();
  await page.waitForTimeout(200);
  const battleCards = await page.locator('#prompt-grid article').count();
  check('체인소 맨 전투 필터', battleCards > 0 && battleCards < 101, `${battleCards}컷`);
  const battleTexts = await page.locator('#prompt-grid article').allInnerTexts();
  check('전투 카드에 전투 태그', battleTexts.every(text => text.includes('전투')));
  await page.locator('[data-kind-chip="battle"]').click();
  await page.waitForTimeout(150);

  // 5. 전체 작품 모아 보기 — 작품별 헤더
  await page.locator('#work-all-btn').click();
  await page.waitForTimeout(400);
  check('전체 작품 제목', (await page.locator('#active-section-title').innerText()) === '전체 작품 모아 보기');
  check('작품 헤더 31개', (await page.locator('[data-work-header]').count()) === 31, `${await page.locator('[data-work-header]').count()}개`);
  check('전체 작품 카드 1251', (await page.locator('#prompt-grid article').count()) === 1251, `${await page.locator('#prompt-grid article').count()}컷`);

  // 6. LoRA 배지 — 일반 0.5, v92 성인 1.0
  const normalBadges = await page.locator('[data-lora-badge]').evaluateAll(nodes => [...new Set(nodes.map(node => node.dataset.loraBadge))]);
  check('일반 카드 LoRA 0.5 배지', normalBadges.includes('LoRA 0.5'), normalBadges.join(','));
  await page.locator('#work-all-btn').click();
  await page.waitForTimeout(200);
  await page.locator('[data-main-menu="adult"]').click();
  await page.waitForTimeout(200);
  await page.locator('[data-work-card="work:체인소 맨"]').click();
  await page.waitForTimeout(250);
  const adultBadge = await page.locator('article').filter({ hasText: 'KA-V92-MAKIMA-X01' }).locator('[data-lora-badge]').first().innerText();
  check('v92 성인 카드 LoRA 1.0 배지', adultBadge.includes('LoRA 1.0'), adultBadge);

  // 7. X 업로드 — 작품 묶음과 아스나 2종
  await page.locator('#catalog-link').click();
  await page.waitForTimeout(200);
  await page.locator('[data-main-menu="x"]').click();
  await page.waitForTimeout(200);
  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  await page.waitForTimeout(350);
  check('X 작품 묶음 줄', await page.locator('#nav-x-work-row').isVisible());
  check('X 작품 칩 33개', (await page.locator('[data-x-work]').count()) === 33, `${await page.locator('[data-x-work]').count()}개`);
  const xAsuna = await page.locator('#actor-picker button', { hasText: '아스나' }).allInnerTexts();
  check('X 아스나 2종 분리', xAsuna.length === 2 && xAsuna.some(t => t.includes('SAO')), xAsuna.join(' / '));
  await page.locator('[data-x-work="블루 아카이브"]').click();
  await page.waitForTimeout(250);
  check('X 작품 선택 후 캐릭터 좁힘', (await page.locator('#actor-picker button').count()) === 9, `${await page.locator('#actor-picker button').count()}개`);

  check('콘솔·페이지 오류 0', errors.length === 0, errors.slice(0, 3).join(' | '));
} finally {
  await browser.close();
  server.close();
}

const failed = checks.filter(item => !item.ok);
console.log(JSON.stringify({ checks: checks.length, passed: checks.length - failed.length, failed: failed.length, table: checks }, null, 2));
if (failed.length) process.exitCode = 1;
