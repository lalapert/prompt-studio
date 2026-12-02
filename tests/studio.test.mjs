import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const dist = new URL('../dist/', import.meta.url);
const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8']
]);
const basePath = '/prompt-studio/';
let server;
let browser;
let url;

before(async () => {
  const files = new Set(await readdir(dist));
  server = createServer(async (request, response) => {
    if (!request.url.startsWith(basePath)) return response.writeHead(404).end();
    const name = request.url.slice(basePath.length) || 'index.html';
    const type = types.get(extname(name));
    if (!type || !files.has(name)) return response.writeHead(404).end();
    try {
      const content = await readFile(new URL(name, dist));
      response.writeHead(200, { 'Content-Type': type }).end(content);
    } catch {
      response.writeHead(500).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${server.address().port}${basePath}`;
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
});

after(async () => {
  await browser?.close();
  if (server?.listening) await new Promise(resolve => server.close(resolve));
});

async function openContext(t) {
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  t.after(() => context.close());
  await context.route('https://fonts.googleapis.com/**', route => route.abort());
  return context;
}

function card(page, id) {
  return page.locator('#prompt-grid article').filter({
    has: page.getByText(id, { exact: true })
  });
}

async function selectSection(page, style, title) {
  await page.locator(`#style-picker button[value="${style}"]`).click();
  await page.getByRole('group', { name: '배우', exact: true }).getByRole('button', { name: title }).click();
}

test('Pages 하위 경로에서 스타일과 전 캐릭터 목록을 불러온다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto(url);
  assert.equal(response.status(), 200);
  const assets = await page.locator('link[rel="stylesheet"][href^="./"], script[src^="./"]').evaluateAll(
    nodes => nodes.map(node => node.getAttribute('src') ?? node.getAttribute('href'))
  );
  assert.deepEqual(assets.map(name => name.replace(/\.[a-f0-9]{12}(?=\.)/, '.hash')), [
    './styles.hash.css', './prompts.hash.js', './app.hash.js'
  ]);
  assert.equal(await page.locator('#prompt-grid').evaluate(el => getComputedStyle(el).display), 'grid');
  assert.equal(await page.locator('#add-prompt-modal').isVisible(), false);
  assert.equal(await page.locator('#prompt-grid article').count(), 118);
  assert.match(await card(page, 'N01').locator('.prompt-box').innerText(), /^NijiSIS, masterpiece, very aesthetic, zidiusArt, .*shoulder-length to collarbone-length/);

  for (const [style, title, count] of [
    ['semireal', /RIN/, 33], ['semireal', /Others/, 38], ['lineart', /아오/, 102], ['lineart', /시온/, 92],
    ['lineart', /민티/, 92], ['lineart', /KIRA/, 12], ['lineart', /Others/, 54]
  ]) {
    await selectSection(page, style, title);
    assert.equal(await page.locator('#prompt-grid article').count(), count);
  }

  await selectSection(page, 'semireal', /RIN/);
  const leadCards = page.locator('#prompt-grid article');
  for (const [index, id] of ['RIN31', 'RIN33', 'RIN32'].entries()) {
    assert.equal(await leadCards.nth(index).getByText(id, { exact: true }).count(), 1);
  }
  const cameraTests = [
    ['RIN01', '로우앵글', /looking gently up\. The underside of the parking canopy/, 12],
    ['RIN02', '하이앵글', /camera above her eye line, tilted downward/, 10],
    ['RIN03', '아이레벨', /lens faces her horizontally from eye height/, 11]
  ];
  for (const [id, category, camera, count] of cameraTests) {
    await page.locator('#filter-pills').getByRole('button', { name: category, exact: true }).click();
    const prompts = page.locator('#prompt-grid article .prompt-box');
    assert.equal(await prompts.count(), count);
    const prompt = await card(page, id).locator('.prompt-box').innerText();
    assert.match(prompt, /^NijiSIS,/);
    assert.match(prompt, camera);
  }
  assert.match(await card(page, 'RIN33').locator('.prompt-box').innerText(), /wall-mounted rack of wrenches/);
  await page.locator('#filter-pills').getByRole('button', { name: '로우앵글', exact: true }).click();
  assert.match(await card(page, 'RIN31').locator('.prompt-box').innerText(), /underside of its overhanging edge/);
  assert.match(await card(page, 'RIN32').locator('.prompt-box').innerText(), /underside of a steel beam/);

  await selectSection(page, 'semireal', /SERA \(반실사/);
  await page.locator('#filter-pills').getByRole('button', { name: '모바일 배경화면', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await card(page, 'N60').count(), 1);
  await page.locator('#filter-pills').getByRole('button', { name: /전체/ }).click();
  await page.locator('#search-input').fill('n01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await card(page, 'N01').count(), 1);
  assert.deepEqual(errors, []);
});

test('새 화풍은 Others에서 열리고 Nova 네거티브를 공통으로 복사하고 저장한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);

  for (const [style, ids] of [
    ['cinematic', ['CINE01', 'CINE02']],
    ['anime', ['ANIME01', 'ANIME02', 'ANIME03']]
  ]) {
    await selectSection(page, style, /^Others/);
    assert.equal(await page.locator('#actor-picker button').count(), 1);
    assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
    assert.equal(await page.locator('#prompt-grid article').count(), ids.length);
    for (const id of ids) {
      const prompt = await card(page, id).locator('.prompt-box').innerText();
      assert.match(prompt, /^masterpiece, /);
      assert.doesNotMatch(prompt, /NijiSIS|SERA|1girl/);
    }
    await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
    assert.equal(await page.locator('#np-style').inputValue(), style);
    assert.deepEqual(await page.locator('#np-target option').evaluateAll(options => options.map(option => option.value)), ['others']);
    await page.locator('#add-prompt-modal button').first().click();
  }

  const recipe = await page.locator('#recipe-grid').innerText();
  assert.match(recipe, /일반_노바\.safetensors/);
  assert.match(recipe, /무검열_원옵세션\.safetensors/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);

  const negative = 'worst quality, low quality, score_1, score_2, score_3, blurry, jpeg artifacts, sepia';
  await page.getByRole('button', { name: '네거티브 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, negative);
  const firstCard = card(page, 'ANIME01');
  const positive = await firstCard.locator('.prompt-box').innerText();
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, positive);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.ok(exported.includes(`## 네거티브 프롬프트\n${negative}\n`));
  assert.ok(exported.includes(positive));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.match(await page.locator('#mobile-active-label').innerText(), /애니 일러스트 · Others/);
  assert.equal(await page.locator('#section-picker').evaluate(nav => nav.previousElementSibling.id), 'studio-search');
  await selectSection(page, 'lineart', /^KIRA/);
  assert.match(await page.locator('#active-section-title').innerText(), /KIRA/);
  await selectSection(page, 'cinematic', /^Others/);
  assert.equal(await page.locator('#sidebar-backdrop').isVisible(), false);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  assert.match(await page.locator('#recipe-grid').innerText(), /공식터보_NVFP4/);
  await page.locator('#style-picker button[value="lineart"]').click();
  assert.equal(await page.locator('#actor-picker button[aria-pressed="true"]').innerText(), 'KIRA (기존 선화)');
});

test('선화 세 캐릭터에서 신규 50개를 각각 찾을 수 있다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);
  for (const [title, id] of [[/아오/, 'AO'], [/시온/, 'SI'], [/민티/, 'MN']]) {
    await selectSection(page, 'lineart', title);
    const cards = page.locator('#prompt-grid article');
    const leadingText = await Promise.all(Array.from({ length: 5 }, (_, i) => cards.nth(i).innerText()));
    assert(leadingText.some(text => new RegExp(`\\b${id}\\d{2}\\b`).test(text)));
    assert(leadingText.some(text => new RegExp(`\\b${id}-NEW\\d{2}\\b`).test(text)));
    if (id === 'MN') {
      assert(leadingText.every(text => !/tongue|fang/i.test(text)));
      const expressions = await cards.locator('.prompt-box').allTextContents();
      assert.equal(expressions.filter(text => /tongue/i.test(text)).length, 2);
    }
    if (id === 'SI') {
      assert.match(await card(page, 'SI-NEW01').locator('.prompt-box').innerText(), /a distinctly large bust.*fitted white lace-up knit hoodie/);
      assert.match(await card(page, 'SI01').locator('.prompt-box').innerText(), /18-year-old high school senior.*a distinctly large bust/);
    }
    if (id === 'AO') {
      assert.match(await card(page, 'AO-NEW01').locator('.prompt-box').innerText(), /a distinctly large bust.*sports bra with individually shaped cups/);
      assert.match(await card(page, 'AO23').locator('.prompt-box').innerText(), /a distinctly large bust.*sports bra with individually shaped cups/);
    }
    await page.locator('#filter-pills').getByRole('button', { name: '신규 50', exact: true }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), 50);
    assert.match(await card(page, `${id}-NEW01`).locator('.prompt-box').innerText(), /18-year-old/);
    assert.equal(await card(page, `${id}-NEW50`).count(), 1);
  }
  await selectSection(page, 'lineart', /아오/);
  await page.locator('#filter-pills').getByRole('button', { name: '일상 추가 10', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 10);
  assert.match(await card(page, 'AO-NEW51').locator('.prompt-box').innerText(), /quietly friendly demeanor/);
  assert.equal(await card(page, 'AO-NEW60').count(), 1);
});

test('이전 저장 포맷의 프롬프트와 체크를 기존 탭에서 복구한다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  await page.addInitScript(() => {
    if (localStorage.getItem('test_seeded')) return;
    localStorage.setItem('test_seeded', '1');
    localStorage.setItem('sera_studio_nav_v3', '{"style":"lineart","section":"kira"}');
    localStorage.setItem('sera_studio_models_v1', JSON.stringify([
      { id: 'custom_123', name: 'Saved model', summary: 'Saved summary', dna: 'a woman with auburn hair' }
    ]));
    const legacy = { target: 'main', shot: 'upper', ratio: '9:16', tags: [], category: '직접 추가', body: 'Legacy body', isCustom: true };
    localStorage.setItem('sera_studio_custom_prompts_v3', JSON.stringify([
      { ...legacy, id: 'MY01', style: 'lineart', title: 'Saved line art' },
      { ...legacy, id: 'MY02', style: 'semireal', title: 'Saved semireal' }
    ]));
    localStorage.setItem('sera_studio_checked_v2', JSON.stringify({
      kira_lineart_KL01: true, kira_lineart_MY01: true, sera_semireal_N01: true
    }));
  });

  await page.goto(url);
  assert.match(await page.locator('#active-section-title').innerText(), /KIRA/);
  for (const id of ['KL01', 'MY01']) assert.equal(await card(page, id).getByRole('checkbox').isChecked(), true);
  assert.equal(await card(page, 'MY01').getByText('Saved line art').count(), 1);

  await selectSection(page, 'semireal', /SERA \(반실사/);
  assert.equal(await card(page, 'MY02').getByText('Saved semireal').count(), 1);
  assert.equal(await card(page, 'N01').getByRole('checkbox').isChecked(), true);
  assert.equal(await card(page, 'L01').getByRole('checkbox').isChecked(), false);

  await selectSection(page, 'semireal', /Saved model/);
  assert.equal(await card(page, 'MY02').count(), 1);
  const customBody = await card(page, 'N01').locator('.prompt-box').innerText();
  assert.match(customBody, /auburn hair/);
  assert.doesNotMatch(customBody, /platinum-blonde/);
});

test('SERA 재학습 50컷의 생성 프롬프트와 캡션을 따로 복사한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);
  await selectSection(page, 'semireal', /SERA 재학습/);
  const cards = page.locator('#prompt-grid article');
  assert.equal(await cards.count(), 50);
  assert.equal(await cards.getByRole('button', { name: '캡션 복사' }).count(), 50);
  for (const [name, count] of [['클로즈업', 16], ['상반신·무릎', 22], ['전신', 12]]) {
    await page.locator('#filter-pills').getByRole('button', { name, exact: true }).click();
    assert.equal(await cards.count(), count);
  }
  const lastCard = card(page, 'sera_050');
  await lastCard.getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).startsWith('NijiSIS, masterpiece'));
  await lastCard.getByRole('button', { name: '캡션 복사' }).click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).startsWith('SERA, adult woman'));
});

test('두 탭에서 카드와 체크를 저장하고 새로고침해도 각 변경이 남는다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const second = await context.newPage();
  await page.goto(url);
  await second.goto(url);

  await card(page, 'N01').getByRole('checkbox').click();
  await card(second, 'N02').getByRole('checkbox').click();
  await second.reload();
  for (const id of ['N01', 'N02']) assert.equal(await card(second, id).getByRole('checkbox').isChecked(), true);

  await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
  await page.locator('#np-style').selectOption('lineart');
  assert.deepEqual(await page.locator('#np-target option').evaluateAll(options => options.map(option => option.value)), [
    'ao', 'sion', 'minty', 'others', 'kira'
  ]);
  await page.locator('#np-target').selectOption('minty');
  await page.locator('#np-title').fill('New Minty card');
  await page.locator('#np-body').fill('Ink line art, long shot overlooking a courtyard');
  await page.locator('#add-prompt-form').getByRole('button', { name: '저장하기' }).click();
  const added = page.locator('#prompt-grid article').filter({ hasText: 'New Minty card' });
  assert.equal(await added.count(), 1);
  await added.getByRole('checkbox').click();
  await page.reload();
  assert.match(await page.locator('#active-section-title').innerText(), /민티/);
  assert.equal(await added.getByRole('checkbox').isChecked(), true);
  assert.equal(await page.locator('#prompt-grid article').count(), 93);
});
