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
    './styles.hash.css', './prompts.hash.js', './app.hash.js'
  ]);
  assert.equal(await page.locator('#prompt-grid').evaluate(el => getComputedStyle(el).display), 'grid');
  assert.equal(await page.locator('#add-prompt-modal').isVisible(), false);
  assert.equal(await page.locator('#prompt-grid article').count(), 118);
  assert.match(await card(page, 'N01').locator('.prompt-box').innerText(), /^NijiSIS, masterpiece, very aesthetic, .*shoulder-length to collarbone-length/);

  for (const [style, title, count] of [
    ['semireal', /RIN/, 33], ['semireal', /Others/, 38], ['korean', /^Others$/, 20], ['lineart', /아오/, 115], ['lineart', /시온/, 106],
    ['lineart', /민티/, 102], ['lineart', /KIRA/, 12], ['lineart', /Others/, 54]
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
  assert.equal(await page.locator('#prompt-grid article').count(), 61);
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
    ['장송의 프리렌', 'FRIEREN', [/hexagonal barrier/, /wildflowers/], [/broken parapet/, /S-shaped path/]],
    ['체인소 맨', 'REZE', [/sugar cube/, /(?:flare|spray)/], [/slow, sleepy smile/, /burst of fireworks/]],
    ['젠레스 존 제로', 'ELLEN', [/Frost blooms along her path/, /(?:tiny shark|condensation)/], [/sliding wave of ice/, /tiny shark in the condensation/]],
    ['붕괴: 스타레일', 'FIREFLY', [/SAM armor/, /(?:rolled map|dawn)/], [/helm plates/, /stone causeway at dawn/]]
  ];
  const workTitles = works.map(([title]) => title);
  const addedWorks = [
    ['Fate/Grand Order', 25, ['세이버', 10, 'CINE-ALTRIA01', /Excalibur/], ['잔느 얼터', 10, 'CINE-JEANNE01', /Avenger armor/], ['이슈타르', 5, 'CINE-ISHTAR01', /Maanna/]],
    ['신세기 에반게리온', 20, ['레이', 10, 'CINE-REI01', /Unit-00/], ['아스카', 10, 'CINE-ASUKA01', /Unit-02/]],
    ['스파이 패밀리', 5, ['요르 포저', 5, 'CINE-YOR01', /Thorn Princess/]],
    ['원신', 20, ['라이덴 쇼군', 5, 'CINE-RAIDEN01', /Engulfing Lightning/], ['푸리나', 5, 'CINE-FURINA01', /Opera Epiclese/], ['아를레키노', 5, 'CINE-ARLECCHINO01', /crimson moon/], ['스커크', 5, 'CINE-SKIRK01', /abyssal/]],
    ['달링 인 더 프랑키스', 5, ['제로투', 5, 'CINE-ZEROTWO01', /sakura trees/]],
    ['귀멸의 칼날', 10, ['코쵸우 시노부', 5, 'CINE-SHINOBU01', /wisteria/], ['칸로지 미츠리', 5, 'CINE-MITSURI01', /nichirin/]],
    ['바이올렛 에버가든', 5, ['바이올렛 에버가든', 5, 'CINE-VIOLET01', /parasol/]],
    ['최애의 아이', 10, ['호시노 아이', 5, 'CINE-AI01', /star highlights/], ['쿠로카와 아카네', 5, 'CINE-AKANE01', /spotlight/]],
    ['진격의 거인', 5, ['미카사 아커만', 5, 'CINE-MIKASA01', /ODM/]],
    ['공각기동대', 5, ['쿠사나기 모토코', 5, 'CINE-MOTOKO01', /megacity/]],
    ['약사의 혼잣말', 5, ['마오마오', 5, 'CINE-MAOMAO01', /emerald elixir/]],
    ['카우보이 비밥', 5, ['페이 발렌타인', 5, 'CINE-FAYE01', /jazz-noir/]],
    ['주술회전', 10, ['젠인 마키', 5, 'CINE-MAKI01', /Split Soul Katana/], ['쿠기사키 노바라', 5, 'CINE-NOBARA01', /Shibuya/]],
    ['명일방주', 10, ['텍사스', 5, 'CINE-TEXAS01', /Siracusan/], ['수르트', 5, 'CINE-SURTR01', /Laevateinn/]],
    ['소드 아트 온라인', 5, ['아스나', 5, 'CINE-SAO_ASUNA01', /Lambent Light/]],
    ['페르소나 5', 5, ['니지마 마코토', 5, 'CINE-MAKOTO01', /Johanna/]],
    ['파이널 판타지 VII', 5, ['티파 록하트', 5, 'CINE-TIFA01', /Midgar/]],
    ['명조: 워더링 웨이브', 15, ['장리', 5, 'CINE-CHANGLI01', /phoenix/], ['음림', 5, 'CINE-YINLIN01', /crimson lightning/], ['젠니', 5, 'CINE-ZANI01', /trench coat/]]
  ];
  const addedAnimeTitles = ['Fate/Grand Order', '스파이 패밀리', '원신', '귀멸의 칼날', '최애의 아이', '블루 아카이브', '봇치 더 록!', '그 비스크 돌은 사랑을 한다', '리코리스 리코일', '명조: 워더링 웨이브'];
  const animeOnlyTitles = ['블루 아카이브', '봇치 더 록!', '그 비스크 돌은 사랑을 한다', '리코리스 리코일'];
  const addedCineTitles = addedWorks.map(([title]) => title);
  const allTargetTitles = [
    ...workTitles,
    'Fate/Grand Order', '신세기 에반게리온', '스파이 패밀리', '원신', '달링 인 더 프랑키스',
    '귀멸의 칼날', '바이올렛 에버가든', '최애의 아이', '진격의 거인',
    ...animeOnlyTitles,
    '공각기동대', '약사의 혼잣말', '카우보이 비밥', '주술회전', '명일방주', '소드 아트 온라인', '페르소나 5', '파이널 판타지 VII', '명조: 워더링 웨이브'
  ];
  for (const [style, ids, prefix, signature] of [
    ['cinematic', ['CINE01', 'CINE02'], 'CINE-', /^masterpiece, very aesthetic, cinematic semi-realistic anime illustration\..*directional light, dimensional shadows/],
    ['anime', ['ANIME01', 'ANIME02', 'ANIME03', 'ANIME04', 'ANIME05', 'ANIME06', 'ANIME07', 'ANIME08', 'ANIME09', 'ANIME10', 'ANIME11', 'ANIME12', 'ANIME13'], '', /^masterpiece, best quality, 1girl, solo,.*top-tier 2D anime illustration/]
  ]) {
    await selectSection(page, style, /^Others/);
    const picker = page.getByRole('group', { name: '작품', exact: true });
    assert.deepEqual(await picker.getByRole('button').allTextContents(),
      style === 'cinematic' ? ['Others', ...workTitles, ...addedCineTitles] : ['Others', ...workTitles, ...addedAnimeTitles]);
    assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
    assert.equal(await page.locator('#prompt-grid article').count(), ids.length);
    for (const id of ids) {
      const prompt = await card(page, id).locator('.prompt-box').innerText();
      assert.match(prompt, /^masterpiece, /);
      assert.doesNotMatch(prompt, /NijiSIS|SERA|1girl/);
    }
    await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
    assert.equal(await page.locator('#np-style').inputValue(), style);
    assert.equal(await page.locator('#np-target').inputValue(), 'others');
    assert.deepEqual(await page.locator('#np-target option').allTextContents(), ['Others', ...allTargetTitles, '+ 새 작품 등록']);
    assert.equal(await page.getByLabel('작품명', { exact: true }).isVisible(), false);
    await page.locator('#add-prompt-modal button').first().click();

    for (const [title, character, animeScenes, cinematicScenes] of works) {
      await selectSection(page, style, title);
      assert.equal(await page.locator('#active-section-title').innerText(), title);
      const bodies = await page.locator('#prompt-grid article .prompt-box p').allTextContents();
      const expectedCount = style === 'cinematic'
        ? ({ FRIEREN: 21, REZE: 21, ELLEN: 26, FIREFLY: 20 }[character] ?? 10)
        : ({ REZE: 15, ELLEN: 25, FIREFLY: 40 }[character] ?? 10);
      assert.equal(bodies.length, expectedCount);
      assert.equal(new Set(bodies).size, expectedCount);
      for (const body of bodies) assert.match(body, signature);
      const [firstScene, lastScene] = style === 'cinematic' ? cinematicScenes : animeScenes;
      for (const [number, scene] of [['01', firstScene], ['10', lastScene]]) {
        const id = `${prefix}${character}${number}`;
        assert.match(await card(page, id).locator('.prompt-box').innerText(), scene);
      }
      if (style === 'cinematic' && character === 'FRIEREN') {
        assert.match(await card(page, 'CINE-FRIEREN05').locator('.prompt-box').innerText(), /mimic snaps halfway shut/);
        assert.match(await card(page, 'CINE-FRIEREN06').locator('.prompt-box').innerText(), /extreme low close-up looks up/);
      }
      if (style === 'cinematic' && character === 'REZE') {
        assert.match(await card(page, 'CINE-REZE02').locator('.prompt-box').innerText(), /looks back over one shoulder.*clear umbrella/);
        assert.match(await card(page, 'CINE-REZE05').locator('.prompt-box').innerText(), /empty night pool/);
      }
    }

    if (style === 'cinematic') {
      for (const [title, totalCount, ...actors] of addedWorks) {
        await selectSection(page, style, title);
        assert.equal(await page.locator('#prompt-grid article').count(), totalCount);
        for (const [name, actorCount, id, scene] of actors) {
          await page.locator('#filter-pills').getByRole('button', { name, exact: true }).click();
          assert.equal(await page.locator('#prompt-grid article').count(), actorCount);
          assert.match(await card(page, id).locator('.prompt-box').innerText(), scene);
        }
      }
      await selectSection(page, style, '붕괴: 스타레일');
    }

    const firstCard = card(page, `${prefix}FIREFLY01`);
    const body = await firstCard.locator('.prompt-box').innerText();
    await firstCard.getByRole('button', { name: '복사', exact: true }).click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
  }

  const recipe = await page.locator('#recipe-grid').innerText();
  assert.doesNotMatch(recipe, /노바|Nova/i);
  assert.match(recipe, /애니\(Anima\)_보석광택_호세키\.safetensors/);
  assert.match(recipe, /애니대비강화_카비스_밸런스\.safetensors/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);

  const negative = 'worst quality, low quality, jpeg artifacts, signature, sepia, fewer digits, extra digits, bad hands, bad anatomy, watermark, censored, score_1, score_2, score_3';
  await page.getByRole('button', { name: '네거티브 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, negative);
  const firstCard = card(page, 'FIREFLY01');
  const positive = await firstCard.locator('.prompt-box').innerText();
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, positive);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 애니 일러스트 \(Anima\) - 붕괴: 스타레일 \(40개\)/);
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
      assert.equal(expressions.filter(text => /tongue/i.test(text)).length, 2);
      for (const number of [15, 39]) {
        assert.match(await card(page, `MN-NEW${number}`).locator('.prompt-box').innerText(), /tip of her tongue/);
      }
    }
    if (id === 'SI') {
      assert.match(await card(page, 'SI-V01').locator('.prompt-box').innerText(), /large heavy bust, narrow waist.*electric-cyan/);
      assert.match(await card(page, 'SI-NEW01').locator('.prompt-box').innerText(), /petite curvy early-20s woman with a large heavy bust.*fitted white ribbed knit/);
      assert.match(await card(page, 'SI01').locator('.prompt-box').innerText(), /petite curvy early-20s woman with a large heavy bust.*cyan glass panes/);
      assert.match(await card(page, 'SI-NEW07').locator('.prompt-box').innerText(), /beaker contains a measured layer of ice-cyan liquid/);
      const vest = await card(page, 'SI-NEW51').locator('.prompt-box').innerText();
      const knit = await card(page, 'SI-NEW61').locator('.prompt-box').innerText();
      assert.equal(vest.replace('a fitted white collared blouse under a neat gray knit vest', 'a fitted white ribbed mock-neck'), knit);
    }
    if (id === 'AO') {
      assert.match(await page.locator('#active-section-desc').innerText(), /패션 모델/);
      for (const body of await cards.locator('.prompt-box').allTextContents()) {
        assert.match(body, /curvy voluptuous early-20s fashion model with a large heavy bust/);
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
      if (id === 'MN') assert.match(body, /18-year-old/);
      if (id === 'SI' || id === 'AO') assert.match(body, /large heavy bust, narrow waist/);
    }
    assert.equal(await card(page, `${id}-NEW50`).count(), 1);

    await page.locator('#filter-pills').getByRole('button', { name: '새 포즈 10', exact: true }).click();
    assert.equal(await cards.count(), 10);
    if (id === 'AO') {
      const knit = await card(page, 'AO-NEW61').locator('.prompt-box').innerText();
      const vest = await card(page, 'AO-NEW62').locator('.prompt-box').innerText();
      assert.equal(knit.replace('a fitted cobalt ribbed mock-neck', 'a structured cobalt tailored vest with a high neckline'), vest);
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

  for (const [tabName, palettePattern] of [
    ['노아 (NOA)', /cobalt-blue color palette/],
    ['베라 (VERA)', /emerald-green color palette/],
    ['랜덤 캐릭터', /color palette$/]
  ]) {
    await selectSection(page, 'prettyline', tabName);
    const tabBodies = await page.locator('#prompt-grid article .prompt-box p').allTextContents();
    assert.equal(tabBodies.length, 22);
    assert.equal(new Set(tabBodies).size, 22);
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
  assert.equal(await cards.count(), 4);
  for (const id of ['PRETTY03', 'PRETTY05']) {
    const body = await card(page, id).locator('.prompt-box').innerText();
    await random.click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
  }
  await card(page, 'PRETTY03').getByRole('checkbox').check();
  await page.locator('#only-unchecked').check();
  assert.equal(await cards.count(), 3);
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
  assert.equal(await cards.count(), 30);
  assert.equal(await page.locator('#active-style-badge').innerText(), '반실사 (다크니스)');
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 다크니스/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);
  const bodies = await cards.locator('.prompt-box p').allTextContents();
  for (const body of bodies) {
    assert.match(body, /^masterpiece, very aesthetic, semi-realistic anime fashion illustration\. Sena is a 24-year-old.*gold sunburst hair clip/);
  }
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
  assert.match(await readFile(await download.path(), 'utf8'), /^# 반실사 \(다크니스\) - sena \(30개\)/);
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
  assert.equal(await page.locator('#prompt-grid article').count(), 103);
});
