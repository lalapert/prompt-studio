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
  await page.locator('#actor-picker').getByRole('button', { name: title }).click();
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
    './styles.hash.css', './prompts.hash.js', './prompts-adult.hash.js', './prompts-serin.hash.js', './app.hash.js'
  ]);
  assert.equal(await page.locator('#prompt-grid').evaluate(el => getComputedStyle(el).display), 'grid');
  assert.equal(await page.locator('#add-prompt-modal').isVisible(), false);
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('[data-convert-toggle]').count(), 0);
  assert.match(await card(page, 'N01').locator('.prompt-box').innerText(), /^NijiSIS, masterpiece, very aesthetic, .*shoulder-length to collarbone-length/);

  for (const [style, title, count] of [
    ['semireal', /RIN/, 59], ['semireal', /Others/, 63], ['korean', /^Others$/, 20], ['lineart', /아오/, 160], ['lineart', /시온/, 149],
    ['lineart', /민티/, 160], ['lineart', /KIRA/, 22], ['lineart', /Others/, 79]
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
  await page.locator('#filter-pills').getByRole('button', { name: '전신', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 82);
  for (const [id, framing] of [
    ['N01', /at her eye height and faces her squarely, with a level lens.*frames run horizontally.*below both heels/],
    ['C14', /looks gently up from one side.*underside of the nearest concrete beam.*beneath both boots/],
    ['N17', /level at her seated eye height.*bench's front edge and the floor beneath both heels/]
  ]) {
    assert.match(await card(page, id).locator('.prompt-box').innerText(), framing);
  }
  await page.locator('#filter-pills').getByRole('button', { name: '모바일 배경화면', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await card(page, 'N60').count(), 1);
  await page.locator('#filter-pills').getByRole('button', { name: /전체/ }).click();
  await page.locator('#search-input').fill('n01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await card(page, 'N01').count(), 1);
  assert.deepEqual(errors, []);
});

test('두 화풍에서 작품마다 열 컷을 열고 전체 프롬프트를 복사한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);

  const works = [
    ['장송의 프리렌', 'FRIEREN', [/hexagonal barrier/, /wildflowers/]],
    ['체인소 맨', 'REZE', [/sugar cube/, /(?:flare|spray)/]],
    ['젠레스 존 제로', 'ELLEN', [/Frost blooms along her path/, /(?:tiny shark|condensation)/]],
    ['붕괴: 스타레일', 'FIREFLY', [/SAM armor/, /(?:rolled map|dawn)/]]
  ];
  const workTitles = works.map(([title]) => title);
  const allTargetTitles = [
    ...workTitles,
    'Fate/Grand Order', '신세기 에반게리온', '스파이 패밀리', '원신', '달링 인 더 프랑키스',
    '귀멸의 칼날', '바이올렛 에버가든', '최애의 아이', '진격의 거인',
    '블루 아카이브', '봇치 더 록!', '그 비스크 돌은 사랑을 한다', '리코리스 리코일',
    '공각기동대', '약사의 혼잣말', '카우보이 비밥', '주술회전', '명일방주', '소드 아트 온라인', '페르소나 5', '파이널 판타지 VII', '명조: 워더링 웨이브', '이 멋진 세계에 축복을!'
  ];

  // 시네마틱 반실사는 비워둔 상태 검증
  await selectSection(page, 'cinematic', /^Others/);
  const picker = page.getByRole('group', { name: '작품', exact: true });
  assert.deepEqual(await picker.getByRole('button').allTextContents(), ['Others']);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  assert.equal(await page.locator('#prompt-grid article').count(), 0);

  // 애니 일러스트 (Anima) 전체 27개 작품 + Others 13컷 검증
  const animeSignature = /^masterpiece, best quality, very aesthetic, 1girl, solo,.*top-tier 2D anime illustration/;
  await selectSection(page, 'anime', /^Others/);
  assert.deepEqual(await picker.getByRole('button').allTextContents(), ['Others', ...allTargetTitles]);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  const animeOtherIds = ['ANIME01', 'ANIME02', 'ANIME03', 'ANIME04', 'ANIME05', 'ANIME06', 'ANIME07', 'ANIME08', 'ANIME09', 'ANIME10', 'ANIME11', 'ANIME12', 'ANIME13'];
  assert.equal(await page.locator('#prompt-grid article').count(), animeOtherIds.length);
  for (const id of animeOtherIds) {
    const prompt = await card(page, id).locator('.prompt-box').innerText();
    assert.match(prompt, /^masterpiece, /);
    assert.doesNotMatch(prompt, /NijiSIS|SERA|1girl/);
  }
  await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
  assert.equal(await page.locator('#np-style').inputValue(), 'anime');
  assert.equal(await page.locator('#np-target').inputValue(), 'others');
  assert.deepEqual(await page.locator('#np-target option').allTextContents(), ['Others', ...allTargetTitles, '+ 새 작품 등록']);
  assert.equal(await page.getByLabel('작품명', { exact: true }).isVisible(), false);
  await page.locator('#add-prompt-modal button').first().click();

  for (const [title, character, animeScenes] of works) {
    await selectSection(page, 'anime', title);
    assert.equal(await page.locator('#active-section-title').innerText(), title);
    const bodies = await page.locator('#prompt-grid article .prompt-box p').allTextContents();
    const expectedCount = { FRIEREN: 22, REZE: 24, ELLEN: 30, FIREFLY: 42 }[character] ?? 10;
    assert.equal(bodies.length, expectedCount);
    assert.equal(new Set(bodies).size, expectedCount);
    for (const body of bodies) assert.match(body, animeSignature);
    const [firstScene, lastScene] = animeScenes;
    for (const [number, scene] of [['01', firstScene], ['10', lastScene]]) {
      const id = `${character}${number}`;
      assert.match(await card(page, id).locator('.prompt-box').innerText(), scene);
    }
  }

  // FGO 재작업 15컷 및 제인 도 이식 검증
  await selectSection(page, 'anime', 'Fate/Grand Order');
  assert.equal(await page.locator('#prompt-grid article').count(), 22);
  assert.match(await card(page, 'SABER01').locator('.prompt-box').innerText(), /artoria pendragon/);
  assert.match(await card(page, 'JALTER01').locator('.prompt-box').innerText(), /jeanne d'arc/);
  assert.match(await card(page, 'ISHTAR01').locator('.prompt-box').innerText(), /Maanna/);

  // 애니 일러스트 전용 화풍 변환 (반실사 · 예쁜선화) 접이식 패널 검증
  const jalterCard = card(page, 'JALTER01');
  const convertBtn = jalterCard.locator('[data-convert-toggle="JALTER01"]');
  const convertPanel = jalterCard.locator('#convert-panel-JALTER01');
  assert.equal(await convertBtn.isVisible(), true);
  assert.equal(await convertPanel.isVisible(), false);
  await convertBtn.click();
  assert.equal(await convertPanel.isVisible(), true);
  const semirealText = await convertPanel.locator('[data-converted="semireal"]').innerText();
  const prettyText = await convertPanel.locator('[data-converted="prettyline"]').innerText();
  assert.match(semirealText, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime editorial illustration/);
  assert.doesNotMatch(semirealText, /no 3D look|top-tier 2D anime illustration/);
  assert.match(prettyText, /clean Japanese anime ink lineart illustration.*monochrome fine black ink lineart/);
  await convertPanel.getByRole('button', { name: '반실사 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, semirealText);
  await convertPanel.getByRole('button', { name: '예쁜선화 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, prettyText);

  await selectSection(page, 'anime', '붕괴: 스타레일');
  const firstCard = card(page, 'FIREFLY01');
  const body = await firstCard.locator('.prompt-box').innerText();
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);

  const recipe = await page.locator('#recipe-grid').innerText();
  assert.doesNotMatch(recipe, /노바|Nova/i);
  assert.match(recipe, /애니\(Anima\)_보석광택_호세키\.safetensors/);
  assert.match(recipe, /애니대비강화_카비스_밸런스\.safetensors/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);

  const negative = 'worst quality, low quality, jpeg artifacts, signature, sepia, fewer digits, extra digits, bad hands, bad anatomy, watermark, censored, score_1, score_2, score_3';
  await page.getByRole('button', { name: '네거티브 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, negative);
  const positive = await firstCard.locator('.prompt-box').innerText();
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, positive);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 애니 일러스트 \(Anima\) - 붕괴: 스타레일 \(42개\)/);
  assert.ok(exported.includes(`## 네거티브 프롬프트\n${negative}\n`));
  assert.ok(exported.includes(positive));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.match(await page.locator('#mobile-active-label').innerText(), /애니 일러스트 \(Anima\) · 붕괴: 스타레일/);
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

test('새 작품에 카드를 저장하면 해당 화풍 메뉴에 생기고 다른 화풍에서 재사용할 수 있다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const second = await context.newPage();
  const picker = page.getByRole('group', { name: '작품', exact: true });
  const form = page.locator('#add-prompt-form');
  const addButton = page.getByRole('button', { name: /새 프롬프트 직접 추가/ });
  const saveButton = form.getByRole('button', { name: '저장하기' });
  const title = 'NieR: Automata';
  await page.goto(url);
  await second.goto(url);
  await selectSection(page, 'cinematic', /^Others/);
  await selectSection(second, 'cinematic', /^Others/);
  await addButton.click();
  await page.getByLabel('저장 대상').selectOption({ label: '+ 새 작품 등록' });
  const workTitle = page.getByLabel('작품명', { exact: true });
  assert.equal(await workTitle.isVisible(), true);
  await workTitle.fill('  NieR:  Automata ');
  await page.locator('#np-title').fill('Cinematic 2B');
  await page.locator('#np-body').fill('2B in a foggy factory corridor, wide composition');
  await saveButton.click();
  const workButton = picker.getByRole('button', { name: title, exact: true });
  assert.equal(await workButton.getAttribute('aria-pressed'), 'true');
  await second.getByRole('group', { name: '작품', exact: true }).getByRole('button', { name: title }).click();
  assert.equal(await second.getByText('Cinematic 2B', { exact: true }).count(), 1);

  await page.reload();
  assert.equal(await page.locator('#active-section-title').innerText(), title);
  await page.locator('#style-picker button[value="anime"]').click();
  assert.equal(await workButton.count(), 0);
  await addButton.click();
  await page.getByLabel('저장 대상').selectOption({ label: title });
  assert.equal(await workTitle.isVisible(), false);
  await page.locator('#np-title').fill('Anime 2B');
  await page.locator('#np-body').fill('2B on a rooftop at dawn, cel-shaded anime illustration');
  await saveButton.click();
  assert.equal(await workButton.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await page.locator('#prompt-grid article h4').innerText(), 'Anime 2B');

  await addButton.click();
  await page.getByLabel('저장 대상').selectOption({ label: '+ 새 작품 등록' });
  await workTitle.fill('nier: automata');
  await page.locator('#np-title').fill('Second anime 2B');
  await page.locator('#np-body').fill('2B standing under the trees, profile view');
  await saveButton.click();
  assert.equal(await workButton.count(), 1);
  assert.equal(await page.locator('#prompt-grid article').count(), 2);
  await page.getByRole('button', { name: '삭제', exact: true }).first().click();
  await page.getByRole('button', { name: '삭제', exact: true }).click();
  assert.equal(await workButton.count(), 0);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  assert.equal(await page.locator('#prompt-grid article').count(), 13);

  await selectSection(page, 'cinematic', title);
  assert.equal(await page.getByText('Cinematic 2B', { exact: true }).count(), 1);
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
});

test('카라선화의 색과 체형, 새 포즈를 확인한다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);
  for (const [title, id] of [[/아오/, 'AO'], [/시온/, 'SI'], [/민티/, 'MN']]) {
    await selectSection(page, 'lineart', title);
    assert.equal(await page.locator('#style-picker button[aria-pressed="true"]').innerText(), '카라선화');
    const cards = page.locator('#prompt-grid article');
    const leadingText = await Promise.all(Array.from({ length: 8 }, (_, i) => cards.nth(i).innerText()));
    assert(leadingText.some(text => new RegExp(`\\b${id}\\d{2}\\b`).test(text)));
    assert(leadingText.some(text => new RegExp(`\\b${id}-NEW\\d{2}\\b`).test(text)));
    if (id === 'MN') {
      assert(leadingText.slice(0, 5).every(text => !/tongue|fang/i.test(text)));
      const expressions = await cards.locator('.prompt-box').allTextContents();
      const tongueCount = expressions.filter(text => /tongue/i.test(text)).length;
      // 민티 혀 장면은 10장당 2장 이하 (20% 상한), 최소 2장
      assert(tongueCount >= 2);
      assert(tongueCount <= Math.ceil(expressions.length * 0.2));
      for (const number of [15, 39]) {
        assert.match(await card(page, `MN-NEW${number}`).locator('.prompt-box').innerText(), /tip of her tongue/);
      }
    }
    if (id === 'SI') {
      assert.match(await card(page, 'SI-V01').locator('.prompt-box').innerText(), /large heavy bust, narrow waist.*electric-cyan/);
      assert.match(await card(page, 'SI-NEW01').locator('.prompt-box').innerText(), /Sion, a calm reserved early-20s woman, mature female, .*a large heavy bust, narrow waist, wide hips/);
      assert.match(await card(page, 'SI01').locator('.prompt-box').innerText(), /a large heavy bust, narrow waist, wide hips.*cyan glass panes/);
      assert.match(await card(page, 'SI-NEW07').locator('.prompt-box').innerText(), /beaker contains a measured layer of ice-cyan liquid/);
      const vest = await card(page, 'SI-NEW51').locator('.prompt-box').innerText();
      const knit = await card(page, 'SI-NEW61').locator('.prompt-box').innerText();
      assert.equal(vest.replace('a fitted white collared blouse under a neat gray knit vest', 'a smooth fine-gauge white crew-neck knit with no rib or cable pattern'), knit);
    }
    if (id === 'AO') {
      assert.match(await page.locator('#active-section-desc').innerText(), /패션 모델/);
      for (const body of await cards.locator('.prompt-box').allTextContents()) {
        assert.equal(body.split('Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette').length, 2);
        assert.doesNotMatch(body, /\b(?:sprinter|athletic|track athlete|sports bra|running shorts|relay|stadium)\b/i);
      }
      assert.match(await card(page, 'AO-NEW01').locator('.prompt-box').innerText(), /runway rehearsal/);
      assert.match(await card(page, 'AO23').locator('.prompt-box').innerText(), /tailored accessories shoot/);
    }
    await page.locator('#filter-pills').getByRole('button', { name: '신규 50', exact: true }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), 50);
    const bodies = await cards.locator('.prompt-box').allTextContents();
    for (const body of bodies) {
      assert.doesNotMatch(body, /Scene detail:|Composition:|Lighting:|individually shaped cups/);
      if (id === 'MN') assert.match(body, /early-20s adult woman/);
      if (id === 'SI' || id === 'AO') assert.match(body, /large heavy bust, narrow waist/);
    }
    assert.equal(await card(page, `${id}-NEW50`).count(), 1);

    await page.locator('#filter-pills').getByRole('button', { name: '새 포즈 10', exact: true }).click();
    assert.equal(await cards.count(), 10);
    if (id === 'AO') {
      const knit = await card(page, 'AO-NEW61').locator('.prompt-box').innerText();
      const vest = await card(page, 'AO-NEW62').locator('.prompt-box').innerText();
      assert.equal(knit.replace('a smooth fine-gauge cobalt crew-neck knit with no rib or cable pattern', 'a structured cobalt tailored vest with a high neckline'), vest);
    } else if (id === 'SI') {
      assert.match(await card(page, 'SI-NEW52').locator('.prompt-box').innerText(), /ice-cyan glass panel/);
    } else {
      assert.match(await card(page, 'MN-NEW51').locator('.prompt-box').innerText(), /seafoam-mint scooter/);
    }
  }
  await selectSection(page, 'lineart', /아오/);
  await page.locator('#filter-pills').getByRole('button', { name: '일상 추가 10', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 10);
  assert.match(await card(page, 'AO-NEW51').locator('.prompt-box').innerText(), /making room for a passenger/);
  assert.equal(await card(page, 'AO-NEW60').count(), 1);
});

test('예쁜선화의 랜덤 캐릭터에서 현재 조건의 전체 프롬프트를 복사한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('sera_studio_nav_v3', '{"style":"prettyline","section":"sion"}');
  });
  await page.goto(url);
  assert.equal(await page.locator('#active-section-title').innerText(), '노아 (NOA)');
  assert.deepEqual(await page.locator('#actor-picker button').allTextContents(), ['노아 (NOA)', '베라 (VERA)', '랜덤 캐릭터']);
  assert.match(await page.locator('#recipe-grid').innerText(), /모치즈키화풍\s*0\.7/);

  for (const [tabName, palettePattern, tabCount] of [
    ['노아 (NOA)', /cobalt-blue color palette/, 64],
    ['베라 (VERA)', /emerald-green color palette/, 53],
    ['랜덤 캐릭터', /color palette$/, 47]
  ]) {
    await selectSection(page, 'prettyline', tabName);
    const tabBodies = await page.locator('#prompt-grid article .prompt-box p').allTextContents();
    assert.equal(tabBodies.length, tabCount);
    assert.equal(new Set(tabBodies).size, tabCount);
    for (const body of tabBodies) {
      assert.match(body, /clean Japanese anime ink lineart illustration.*solid pure white background/);
      assert.match(body, palettePattern);
      assert.doesNotMatch(body, /\b(?:Ao|Sion|Minty|zidiusArt)\b/);
    }
  }

  const cards = page.locator('#prompt-grid article');
  const random = page.getByRole('button', { name: '랜덤 한 컷 복사' });
  await page.evaluate(() => { Math.random = () => 0; });
  await page.locator('#filter-pills').getByRole('button', { name: '전신', exact: true }).click();
  assert.equal(await cards.count(), 13);
  for (const id of ['PRETTY03', 'PRETTY05']) {
    const body = await card(page, id).locator('.prompt-box').innerText();
    await random.click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
  }
  await card(page, 'PRETTY03').getByRole('checkbox').check();
  await page.locator('#only-unchecked').check();
  assert.equal(await cards.count(), 12);
  const next = await card(page, 'PRETTY08').locator('.prompt-box').innerText();
  await random.click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, next);

  await page.locator('#search-input').fill('no-matching-pretty-card');
  assert.equal(await cards.count(), 0);
  assert.equal(await random.isDisabled(), true);
  await page.locator('#clear-search-btn').click();
  assert.equal(await random.isEnabled(), true);

  await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
  assert.deepEqual(await page.locator('#np-target option').allTextContents(), ['노아 (NOA)', '베라 (VERA)', '랜덤 캐릭터']);
  await page.locator('#add-prompt-modal button').first().click();
  await selectSection(page, 'lineart', /시온/);
  assert.equal(await random.count(), 0);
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
      { ...legacy, id: 'MY02', style: 'semireal', title: 'Saved semireal' },
      { ...legacy, id: 'MY-PRETTY', style: 'prettyline', target: 'ao', title: 'Saved pretty line art' }
    ]));
    localStorage.setItem('sera_studio_checked_v2', JSON.stringify({
      kira_lineart_KL01: true, kira_lineart_MY01: true, sera_semireal_N01: true, 'ao_prettyline_MY-PRETTY': true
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

  await selectSection(page, 'prettyline', '랜덤 캐릭터');
  assert.equal(await card(page, 'MY-PRETTY').count(), 0);
  await selectSection(page, 'lineart', /아오/);
  const migrated = card(page, 'MY-PRETTY');
  assert.equal(await migrated.getByText('Saved pretty line art').count(), 1);
  assert.equal(await migrated.getByRole('checkbox').isChecked(), true);
  await migrated.getByRole('checkbox').uncheck();
  await page.reload();
  assert.equal(await migrated.getByRole('checkbox').isChecked(), false);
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

test('세나의 다크니스 카드 30컷을 같은 반실사 메뉴에서 찾고 복사한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);
  await selectSection(page, 'semireal', 'SENA (세나)');
  const cards = page.locator('#prompt-grid article');
  assert.equal(await cards.count(), 58);
  assert.equal(await page.locator('#active-style-badge').innerText(), '반실사 (다크니스)');
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 다크니스/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);
  const bodies = await cards.locator('.prompt-box p').allTextContents();
  for (const body of bodies.filter(text => !text.startsWith('NijiSIS'))) {
    assert.match(body, /^masterpiece, very aesthetic, semi-realistic anime fashion illustration\. Sena is a 24-year-old.*gold sunburst hair clip/);
  }
  assert.equal(bodies.filter(text => text.startsWith('NijiSIS')).length, 3);
  const first = card(page, 'SENA01');
  const positive = await first.locator('.prompt-box').innerText();
  assert.match(positive, /turquoise lemon-soda can.*matching coaster/);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, positive);
  const last = card(page, 'SENA30');
  assert.match(await last.locator('.prompt-box').innerText(), /white terrace/);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  assert.match(await readFile(await download.path(), 'utf8'), /^# 반실사 \(다크니스\) - sena \(58개\)/);
  await selectSection(page, 'semireal', /RIN/);
  assert.match(await card(page, 'RIN31').locator('.prompt-box').innerText(), /^NijiSIS,/);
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
  assert.equal(await page.locator('#prompt-grid article').count(), 161);
});

test('성인 토글을 켜면 성인 카드만, 끄면 일반 카드만 보이고 설정이 남는다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  const toggle = page.locator('#adult-toggle');
  assert.equal(await toggle.getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 170);

  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-checked'), 'true');
  const adultIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(adultIds.length, 104);
  assert(adultIds.every(id => /^(SA\d{2}|SERA-X\d{2})$/.test(id)));
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'anime']
  );
  const adultBody = await card(page, 'SA45').locator('.prompt-box').innerText();

  await page.locator('#prompt-grid article').first().locator('input[type="checkbox"]').check();
  await page.locator('#style-picker button[value="anime"]').click();
  assert.match(await page.locator('#recipe-negative-text').innerText(), /\bcensored\b/);
  assert.doesNotMatch(await page.locator('#recipe-negative-text').innerText(), /nipples/);
  const works = await page.locator('#actor-picker button').allInnerTexts();
  assert(!works.includes('블루 아카이브'));

  await page.reload();
  assert.equal(await toggle.getAttribute('aria-checked'), 'true');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-checked'), 'false');
  assert.match(await page.locator('#recipe-negative-text').innerText(), /\bcensored\b/);
  assert.doesNotMatch(await page.locator('#recipe-negative-text').innerText(), /nipples/);
  assert((await page.locator('#actor-picker button').allInnerTexts()).includes('블루 아카이브'));

  await selectSection(page, 'semireal', 'SERA (반실사 MAIN OC)');
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('#collected-count').innerText(), '32');
  const generalBody = await card(page, 'SA45').locator('.prompt-box').innerText();
  assert.notEqual(generalBody, adultBody);
  assert.match(generalBody, /tasteful non-explicit/);
  assert.doesNotMatch(generalBody, /\b(nude|naked|wearing nothing)\b/i);
  assert.deepEqual(errors, []);
});

test('세린 카탈로그는 화풍별 99·94·133·112·43·41장 총 522장이며 형식·금지어·태그·중복 규칙을 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-serin.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-serin 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { SERIN_PROMPT_CATALOG, SERIN_CHARACTERS, SERIN_STYLES } = new Function(
    source + '; return { SERIN_PROMPT_CATALOG, SERIN_CHARACTERS, SERIN_STYLES };'
  )();
  const signatures = {
    lineart: /^masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights, .+, limited pop-art palette with explosive [a-z-]+ accents, .+\.$/,
    prettyline: /^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, solid pure white background with subtle hand-drawn accent lines, .+, clean ink contours with [a-z-]+ accent shadows, limited monochrome and [a-z-]+ color palette$/,
    semireal: /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime (?:fashion editorial of|fashion illustration of).+, .+\.$/,
    anime: /^masterpiece, best quality, very aesthetic, 1girl, solo, .+, mature female, adult woman, .+, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\. .+\. Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/,
    colorline: /^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. .+, loose colored pencil contour lines with visible paper grain and soft graphite shading\.$/,
    t4444: /^(?:A|An|From|Shot|Framed) .+, masterpiece, very aesthetic\.$/
  };
  const counts = { lineart: 99, prettyline: 94, semireal: 133, anime: 112, colorline: 43, t4444: 41 };
  const groupCounts = {
    lineart: { ao: 25, sion: 25, minty: 24, kira: 25 },
    prettyline: { noa: 49, vera: 45 },
    semireal: { sera: 46, rin: 45, sena: 42 },
    colorline: { hayun: 18, dain: 14, makima: 5, reze: 3, jane: 3 },
    t4444: { eve: 21, noel: 20 }
  };
  assert.deepEqual(SERIN_STYLES, ['lineart', 'prettyline', 'semireal', 'anime', 'colorline', 't4444']);
  assert.equal(Object.hasOwn(SERIN_PROMPT_CATALOG, 'ukii'), false, 'ukii는 제외한다');
  assert.equal(Object.hasOwn(SERIN_CHARACTERS, 'ukii'), false, 'ukii는 제외한다');
  assert.equal(Object.keys(SERIN_PROMPT_CATALOG.anime).length, 16, '애니메는 성인 캐릭터 16명');
  for (const [style, expected] of Object.entries(groupCounts)) {
    for (const [group, count] of Object.entries(expected)) {
      assert.equal(SERIN_PROMPT_CATALOG[style][group].length, count, `${style}.${group} ${count}장`);
    }
  }
  const cards = [];
  for (const [style, groups] of Object.entries(SERIN_PROMPT_CATALOG)) {
    assert.equal(Object.values(groups).flat().length, counts[style], `${style} ${counts[style]}장`);
    for (const [group, list] of Object.entries(groups)) {
      for (const card of list) {
        cards.push({ style, group, ...card });
        assert.equal(card.serin, true, card.id);
        if (style === 'anime') assert.ok(card.tags.includes('성인'), card.id);
        else assert.ok(card.tags.includes('세린'), card.id);
        assert.match(card.body, signatures[style], card.id);
        assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), card.id);
        assert.ok(/^\d+:\d+/.test(card.ratio), card.id);
      }
    }
  }
  assert.equal(cards.length, 522);
  assert.equal(new Set(cards.map(card => card.id)).size, 522);
  assert.equal(new Set(cards.map(card => card.body)).size, 522);
  for (const card of cards) {
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|naked|nude)\b/i, card.id);
    assert.doesNotMatch(card.body, /\b(?:petite|loli|shota|child|underage|schoolgirl)\b/i, card.id);
    assert.doesNotMatch(card.body, /tasteful non-explicit|with opaque cups|stays in place|held closed/, card.id);
  }
  for (const character of Object.keys(SERIN_CHARACTERS.semireal)) {
    const dna = SERIN_CHARACTERS.semireal[character].dna;
    for (const card of SERIN_PROMPT_CATALOG.semireal[character]) {
      assert.ok(card.body.startsWith('NijiSIS, masterpiece, very aesthetic, '), card.id);
      assert.ok(card.body.includes(dna), card.id);
    }
  }
  for (const card of cards.filter(card => /^SR-LA/.test(card.id))) {
    assert.doesNotMatch(card.body, /\b(?:sprinter|athletic|track athlete|sports bra|running shorts|relay|stadium)\b/i, card.id);
  }
  const minty = cards.filter(card => /^SR-LM/.test(card.id));
  assert.ok(minty.filter(card => /tongue/i.test(card.body)).length <= Math.ceil(minty.length * 0.2));
  assert.ok(minty.slice(0, 5).every(card => !/tongue|fang/i.test(card.body)));
  for (const card of cards) {
    if (/tongue/i.test(card.body) && card.style !== 'anime') assert.match(card.body, /natural pink tongue/, card.id);
  }
  for (const card of cards.filter(card => card.style === 'anime')) {
    assert.ok(card.tags.includes('유혹구도') || card.tags.includes('행위묘사'), `${card.id} 유혹·행위 태그`);
  }
  assert.ok(cards.filter(card => card.style === 'anime' && card.tags.includes('행위묘사')).length >= 60, '애니 행위묘사 60장 이상');
  assert.ok(cards.filter(card => card.tags.includes('행위묘사')).length >= 180, '세린 카탈로그 행위묘사 180장 이상');
  for (const card of cards) {
    const body = card.body;
    if (/\b(mirror|reflection|reflected)\b/i.test(body)) {
      assert.match(body, /(only her face|just her profile|nothing of her front|only her shoulder|only her cheek|her jawline|her nape|nothing past her neck|only the back of her head|fogged|steamed|clouded|blurred|frosted|silhouette|haze|wiped clear|clear streak)/i, `${card.id} 거울 반사 차단`);
    }
    if (/\b(lies on (?:her )?stomach|on her stomach|face down|prone|on all fours)\b/i.test(body)) {
      assert.match(body, /(thighs pressed|legs pressed|pressed tight|held together|kept together|draped between|between her legs|knees (?:held|drawn|pressed)|thighs (?:kept|drawn|closed))/i, `${card.id} 엎드린 다리 가림`);
    }
    if (/\b(sits|sitting|perched|seated|kneels on the cushions)\b/i.test(body) && /\b(stool|chair|sofa|couch|armchair|bench|ottoman|chaise|settee)\b/i.test(body)) {
      assert.match(body, /both (?:legs|feet|calves)/i, `${card.id} 가구 하체 연결`);
    }
  }
  assert.deepEqual(Object.keys(SERIN_PROMPT_CATALOG.anime).sort(), [
    'acheron', 'anis', 'evelyn', 'fubuki', 'jane', 'kafka', 'makima', 'misato',
    'n2b', 'raiden', 'rapi', 'reze', 'swan', 'tifa', 'yae', 'yor'
  ]);
  for (const title of ['아스카', '키타가와 마린', '블루 아카이브', '융융', '레이 아야나미']) {
    assert.ok(cards.every(card => !card.title.includes(title)), `${title} 제외`);
  }
  const strip = card => {
    let text = card.body;
    const dna = SERIN_CHARACTERS[card.style]?.[card.group]?.dna;
    if (dna && text.includes(dna)) text = text.replace(dna, ' ');
    if (card.style === 'lineart') {
      text = text.replace(/^masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights, /, '')
        .replace(/, limited pop-art palette with explosive [a-z-]+ accents, .+$/, '');
    }
    if (card.style === 'prettyline') {
      text = text.replace(/^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, solid pure white background with subtle hand-drawn accent lines, /, '')
        .replace(/, clean ink contours with .+$/, '');
    }
    if (card.style === 'semireal') text = text.replace(/^NijiSIS, masterpiece, very aesthetic, /, '');
    if (card.style === 'anime') text = text.replace(/^masterpiece, best quality, very aesthetic, 1girl, solo, .*?adult woman, /, '').replace(/top-tier 2D anime illustration.*$/, '');
    if (card.style === 'colorline') text = text.replace(/^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. /, '').replace(/, loose colored pencil contour lines.*$/, '');
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  };
  const shingles = words => {
    const set = new Set();
    for (let index = 0; index + 8 <= words.length; index += 1) set.add(words.slice(index, index + 8).join(' '));
    return set;
  };
  for (const style of Object.keys(counts)) {
    const list = cards.filter(card => card.style === style).map(card => ({ id: card.id, words: strip(card) }));
    const sets = list.map(item => shingles(item.words));
    for (let a = 0; a < list.length; a += 1) {
      const scene = list[a].words.join(' ');
      for (let b = a + 1; b < list.length; b += 1) {
        let shared = 0;
        for (const shingle of sets[a]) if (sets[b].has(shingle)) shared += 1;
        assert.ok(shared < 2, `${list[a].id} · ${list[b].id} 장면 8단어 겹침 ${shared}`);
        const other = list[b].words.join(' ');
        for (let start = 0; start + 90 <= scene.length; start += 10) {
          assert.ok(!other.includes(scene.slice(start, start + 90)), `${list[a].id} · ${list[b].id} 90자 공통 구절`);
        }
      }
    }
  }
});

test('세린 토글은 일반·성인 두 모드에서 동작하고 모드별로 따로 기억된다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const adult = page.locator('#adult-toggle');
  const serin = page.locator('#serin-toggle');
  assert.equal(await serin.isVisible(), true);
  assert.equal(await serin.getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 170);

  await serin.click();
  assert.equal(await serin.getAttribute('aria-checked'), 'true');
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'colorline', 't4444']
  );
  assert.equal(await page.locator('#active-section-title').innerText(), '세린 · 반실사 (NijiSIS) 전체 (3)');
  assert.equal(await page.locator('#prompt-grid article').count(), 3);
  const generalIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(generalIds.every(id => id.startsWith('SR-')));

  for (const [style, label, count] of [
    ['lineart', '세린 · 카라선화 전체 (1)', 1],
    ['prettyline', '세린 · 예쁜선화 전체 (6)', 6],
    ['colorline', '세린 · 색연필선화 전체 (7)', 7],
    ['t4444', '세린 · t4444작가체 전체 (9)', 9]
  ]) {
    await page.locator(`#style-picker button[value="${style}"]`).click();
    assert.equal(await page.locator('#active-section-title').innerText(), label);
    assert.equal(await page.locator('#prompt-grid article').count(), count);
    const bodies = await page.locator('#prompt-grid article .prompt-box').allTextContents();
    assert.ok(bodies.every(body => /tasteful non-explicit framing/.test(body)), style);
  }
  const first = page.locator('#prompt-grid article').first();
  const body = await first.locator('.prompt-box').innerText();
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);

  await adult.click();
  assert.equal(await serin.getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 104);
  await serin.click();
  assert.equal(await page.locator('#active-section-title').innerText(), '세린 · 반실사 (NijiSIS) 전체 (133)');
  assert.equal(await page.locator('#prompt-grid article').count(), 133);
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['lineart', 'prettyline', 'semireal', 'anime', 'colorline', 't4444']
  );

  for (const [style, label, count] of [
    ['lineart', '세린 · 카라선화 전체 (99)', 99],
    ['prettyline', '세린 · 예쁜선화 전체 (94)', 94],
    ['anime', '세린 · 애니 일러스트 (Anima) 전체 (112)', 112]
  ]) {
    await page.locator(`#style-picker button[value="${style}"]`).click();
    assert.equal(await page.locator('#active-section-title').innerText(), label);
    assert.equal(await page.locator('#prompt-grid article').count(), count);
  }
  assert.equal(await page.locator('[data-convert-toggle]').count(), 112);

  await page.locator('#style-picker button[value="semireal"]').click();
  const semirealBody = await page.locator('#prompt-grid article').first().locator('.prompt-box').innerText();
  assert.match(semirealBody, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime/);
  await page.locator('#actor-picker').getByRole('button', { name: /세라/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 46);
  assert.equal(await page.locator('#active-section-title').innerText(), '세라 (SERA) · 46');
  const seraBodies = await page.locator('#prompt-grid article .prompt-box').allTextContents();
  assert.ok(seraBodies.every(text => /long straight pale platinum-blonde hair reaching mid-back/.test(text)), '세라 장발 유지');
  assert.ok(seraBodies.every(text => /soft matte finish|matte/i.test(text)), '세라 매트 피부');

  await page.locator('#style-picker button[value="anime"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /마키마/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  const animeBody = await page.locator('#prompt-grid article').first().locator('.prompt-box').innerText();
  assert.ok(animeBody.includes(String.raw`makima \(chainsaw man\)`), 'Anima 태그 표기 유지');

  await page.locator('#style-picker button[value="lineart"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /아오/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.equal(await page.locator('#active-section-title').innerText(), '아오 (AO) · 25');
  await page.locator('#actor-picker').getByRole('button', { name: /전체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 99);

  await page.locator('#search-input').fill('SR-LA01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();
  await page.locator('#style-picker button[value="semireal"]').click();

  await page.reload();
  assert.equal(await adult.getAttribute('aria-checked'), 'true');
  assert.equal(await serin.getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#active-section-title').innerText(), '세라 (SERA) · 46');
  assert.equal(await page.locator('#prompt-grid article').count(), 46);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.equal(await page.locator('#serin-toggle-mobile').isVisible(), true);
  assert.equal(await page.locator('#serin-toggle').isVisible(), false);

  await page.setViewportSize({ width: 1366, height: 900 });
  await adult.click();
  assert.equal(await serin.getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 3);
  assert.equal(await page.locator('#active-section-title').innerText(), '세린 · 반실사 (NijiSIS) 전체 (3)');
  await page.locator('#style-picker button[value="t4444"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 9);
  assert.deepEqual(errors, []);
});

test('세린 토글에서 신규 2화풍(색연필선화 · t4444)을 선택 · 필터 · 복사 · 내보내기한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const stylePicker = page.locator('#style-picker');
  // 일반 모드에도 색연필선화·t4444의 일상 카드가 들어왔다
  assert.equal(await stylePicker.getByRole('button', { name: '색연필선화', exact: true }).count(), 1);
  await page.locator('#style-picker button[value="colorline"]').click();
  let movedCount = 0;
  for (const name of [/다인/, /레제/, /제인 도/]) {
    await page.locator('#actor-picker').getByRole('button', { name }).click();
    movedCount += await page.locator('#prompt-grid article').count();
  }
  assert.equal(movedCount, 7);
  await page.locator('#style-picker button[value="t4444"]').click();
  movedCount = 0;
  for (const name of [/이브/, /노엘/]) {
    await page.locator('#actor-picker').getByRole('button', { name }).click();
    movedCount += await page.locator('#prompt-grid article').count();
  }
  assert.equal(movedCount, 9);

  await page.locator('#adult-toggle').click();
  await page.locator('#serin-toggle').click();
  assert.equal(await stylePicker.getByRole('button', { name: 'UKIi작가체', exact: true }).count(), 0);

  const styles = [
    ['colorline', '색연필선화', 'SR-CL', /^Colorful Line Art, /, 'Colorful_Line_Art_Krea2', '0.00 ~ 0.30', 43, 18, '하윤'],
    ['t4444', 't4444작가체', 'SR-TT', /^(?:A|An|From|Shot|Framed) /, 't4444-krea-2-base-epoch-10', '0.30 ~ 0.50', 41, 21, '이브']
  ];
  for (const [style, label, prefix, start, lora, strength, total, firstCount, firstName] of styles) {
    await page.locator(`#style-picker button[value="${style}"]`).click();
    await page.locator('#actor-picker').getByRole('button', { name: /전체/ }).click();
    assert.equal(await page.locator('#active-style-badge').innerText(), label);
    assert.equal(await page.locator('#active-section-title').innerText(), `세린 · ${label} 전체 (${total})`);
    assert.equal(await page.locator('#prompt-grid article').count(), total);
    const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
    assert.equal(new Set(ids).size, total);
    assert.ok(ids.every(id => id.startsWith(prefix)));
    const bodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts();
    assert.ok(bodies.every(body => start.test(body)), style);
    const recipe = await page.locator('#recipe-grid').innerText();
    assert.ok(recipe.includes(lora), style);
    assert.ok(recipe.includes(strength), style);
    assert.ok(recipe.includes('0.80 ~ 1.00'), style);
    assert.match(recipe, /Clip Skip 2/);
    assert.equal(await page.locator('#recipe-negative').isVisible(), false);

    assert.equal(await page.locator('#actor-picker').getByRole('button', { name: new RegExp(firstName) }).count(), 1);
    await page.locator('#actor-picker').getByRole('button', { name: new RegExp(firstName) }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), firstCount);
    const first = page.locator('#prompt-grid article').first();
    const body = await first.locator('.prompt-box').innerText();
    await first.getByRole('button', { name: '복사', exact: true }).click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
  }

  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /전체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 43);
  await page.locator('#search-input').fill('SR-CL01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 색연필선화 - 세린 · 색연필선화 전체 \(43\) \(43개\)/);
  assert.ok(exported.includes('### [SR-CL01]'));
  assert.ok(!exported.includes('## 네거티브 프롬프트'));

  await page.reload();
  assert.equal(await page.locator('#style-picker button[value="colorline"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 43);

  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#style-picker button[value="colorline"]').count(), 1);
  assert.equal(await page.locator('#style-picker button[value="t4444"]').count(), 1);
  assert.deepEqual(errors, []);
});

test('유혹구도·행위묘사 태그 필터로 성인 카드를 골라 본다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#adult-toggle').click();
  await page.locator('#serin-toggle').click();
  await page.locator('#style-picker button[value="semireal"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /전체/ }).click();

  const pills = page.locator('#filter-pills');
  const actionPill = pills.getByRole('button', { name: /^행위묘사/ });
  const allurePill = pills.getByRole('button', { name: /^유혹구도/ });
  assert.equal(await actionPill.count(), 1);
  assert.equal(await allurePill.count(), 1);

  await actionPill.click();
  assert.equal(await page.locator('[id^="filter-pills"] button[class*="bg-indigo-600"]').count() >= 0, true);
  const actionTags = await page.locator('#prompt-grid article').evaluateAll(nodes => nodes.map(node => node.innerText));
  assert.ok(actionTags.length > 0);
  assert.ok(actionTags.every(text => text.includes('#행위묘사') || text.includes('행위묘사')));

  await allurePill.click();
  const allureCount = await page.locator('#prompt-grid article').count();
  assert.ok(allureCount > actionTags.length);

  await pills.getByRole('button', { name: /전체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 133);
  assert.deepEqual(errors, []);
});
