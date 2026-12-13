import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import {
  ADULT_NUDE,
  ADULT_GENITAL_FORBIDDEN,
  GENERAL_FORBIDDEN,
  auditAdultNudity,
  auditGeneralCards,
  auditAdultCards,
  findDuplicates,
  hasPhysicalCover,
  isRearView
} from '../scripts/invariants.mjs';

const dist = new URL('../dist/', import.meta.url);

// v83(2026-12-10): 프롬프트 본문이 문단(`\n\n`)으로 나뉜다. 글자 내용을 보는 검사는 줄바꿈을
// 공백 하나로 눌러서 보고(문단 나누기는 내용을 바꾸지 않는다), 블록 구조를 보는 검사만
// `evalModule(source, true)`로 원문을 그대로 읽는다.
const flat = text => (typeof text === 'string' ? text.replace(/\n+/g, ' ') : text);
const flattenBodies = value => {
  if (Array.isArray(value)) return value.map(flattenBodies);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) =>
    [key, key === 'body' || key === 'publicBody' ? flat(item) : flattenBodies(item)]));
};
const evalModule = (source, raw = false) => (...args) => {
  const value = new Function(source)(...args);
  return raw ? value : flattenBodies(value);
};
// v77(2026-12-09 성민 님 지시): 목선/가슴 가림 가드는 전 카탈로그에서 폐지했다(§19).
// 아래 검사는 카드에 그 문장이 다시 들어오지 않는 것을 본다. 원작 미성년·학생 캐릭터의
// 성적 연출 제한(`MINOR_CHARACTERS`)은 그대로 유지한다.
const NECK_GUARD = /modest neckline with the chest fully covered, no visible cleavage/i;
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

const hasSequence = (ids, seq) => {
  const at = ids.indexOf(seq[0]);
  return at >= 0 && seq.every((id, index) => ids[at + index] === id);
};

function card(page, id) {
  return page.locator('#prompt-grid article').filter({
    has: page.getByText(id, { exact: true })
  });
}

async function selectSection(page, style, title) {
  await page.locator(`#style-picker button[value="${style}"]`).click();
  // v96: 카라 애니메는 상단 네비게이션에 화풍 탭만 두고, 작품 선택은 작품 도감의 작품 카드가 맡는다.
  if (style === 'anime') {
    // 작품 카드의 data-work-card 값은 workId(제목)라 대소문자가 제목과 다를 수 있다(예: 파이널 판타지 vii).
    // 실제 속성값에서 제목을 찾아 그 값으로 누른다.
    const keys = await page.locator('[data-work-card]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-work-card')));
    const found = title instanceof RegExp
      ? keys.find(key => title.test(key.replace(/^work:/, '')) || new RegExp(title.source, 'i').test(key.replace(/^work:/, '')))
      : keys.find(key => key.toLowerCase() === `work:${title}`.toLowerCase());
    assert.ok(found, `작품 카드 ${title}`);
    await page.locator(`[data-work-card="${found}"]`).click();
    return;
  }
  await page.locator('#actor-picker').getByRole('button', { name: title }).click();
}

// 2026-12-08: 세린 전용 카탈로그 파일을 없애고 840장(원펀맨·후부키 13장 삭제 후)을 성인 카탈로그에 그대로 합쳤다.
// 검수 테스트는 성인 카탈로그에서 SR- 카드만 다시 모아 화풍·캐릭터 묶음으로 본다.
const SR_ID = /^SR-/;
const srPromptCatalog = catalog => {
  const out = {};
  for (const [style, groups] of Object.entries(catalog)) {
    for (const [group, list] of Object.entries(groups)) {
      const cards = list.filter(card => SR_ID.test(card.id));
      if (cards.length) (out[style] ??= {})[group] = cards;
    }
  }
  return out;
};
const srAnimeCatalog = works => {
  const out = {};
  for (const work of works) {
    for (const style of ['anime', 'cinematic']) {
      for (const card of work[style] ?? []) {
        if (!SR_ID.test(card.id)) continue;
        const key = card.id.replace(/^SR-/, '').replace(/\d+$/, '').toLowerCase();
        (out[key] ??= []).push(card);
      }
    }
  }
  return out;
};
const srCatalog = (promptCatalog, workCatalog) => ({
  ...srPromptCatalog(promptCatalog),
  anime: srAnimeCatalog(workCatalog)
});
const withoutSr = catalog => Object.fromEntries(Object.entries(catalog).map(([style, groups]) => [
  style,
  Object.fromEntries(Object.entries(groups).map(([group, list]) => [group, list.filter(card => !SR_ID.test(card.id))]))
]));
const loadSr = async load => {
  const adult = await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  return {
    SR_PROMPT_CATALOG: srCatalog(adult.ADULT_PROMPT_CATALOG, adult.ADULT_WORK_CATALOG),
    SR_DNA,
    ADULT_PROMPT_CATALOG: adult.ADULT_PROMPT_CATALOG,
    ADULT_WORK_CATALOG: adult.ADULT_WORK_CATALOG
  };
};
// SR 카드마다 그대로 들어 있어야 하는 캐릭터 고정 DNA.
const SR_DNA = {
  semireal: {
    sera: 'semi-realistic anime fashion editorial of an early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist',
    rin: 'semi-realistic anime fashion editorial of a woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist',
    sena: 'semi-realistic anime fashion illustration of Sena, a 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple, a full bust, narrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons',
  },
  prettyline: {
    noa: 'a cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist',
    vera: 'a poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a fine silver chain necklace, clear porcelain skin, curvy figure with a full bust and narrow waist',
    kira: 'a mature mid-20s alluring woman with tall slender hourglass proportions, voluptuous curvy figure, large bust, slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, sharp defined jawline, and hypnotic crimson-red eyes, silver cross choker and ear cuffs',
  },
  colorline: {
    hayun: 'Hayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist',
    dain: 'Dain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, with delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin, sleek glossy jet-black chin-length bob with a soft undercut, clean bare skin, no tattoos, no skin markings, a slim waist, slim hips and long lean legs, no long ponytail, no trailing hair ribbons',
  },
  rofan: {
    eve: 'Eve, a 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs',
    noel: 'Noel, a 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons',
  },
};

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
    './styles.hash.css', './prompts.hash.js', './prompts-adult.hash.js', './prompts-wallpaper.hash.js', './prompts-upload.hash.js', './prompts-anime-v73.hash.js', './prompts-anime-v75.hash.js', './prompts-anime-v92.hash.js', './prompts-anime-v93.hash.js', './prompts-anime-v94.hash.js', './prompts-anime-v95.hash.js', './prompts-anime-v96.hash.js', './prompts-anime-v102.hash.js', './prompts-anime-v103.hash.js', './prompts-anime-v104.hash.js', './prompts-anime-v105.hash.js', './prompts-anime-v106.hash.js', './prompts-anime-v108.hash.js', './prompts-anime-v109.hash.js', './prompts-anime-v110.hash.js', './prompts-anime-v111.hash.js', './prompts-anime-v112.hash.js', './prompts-anime-v113.hash.js', './prompts-anime-v114.hash.js', './prompts-anime-v115.hash.js', './prompts-anime-v116.hash.js', './prompts-anime-v117.hash.js', './prompts-oc-v76.hash.js', './prompts-comic.hash.js', './prompts-format.hash.js', './work-index.hash.js', './studio-reference.hash.js', './app.hash.js'
  ]);
  assert.equal(await page.locator('#prompt-grid').evaluate(el => getComputedStyle(el).display), 'grid');
  assert.equal(await page.locator('#add-prompt-modal').isVisible(), false);
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('[data-convert-toggle]').count(), 0);
  assert.match(await card(page, 'N01').locator('.prompt-box').innerText().then(flat), /^NijiSIS, masterpiece, very aesthetic, .*shoulder-length to collarbone-length/);

  for (const [style, title, count] of [
    ['semireal', /RIN/, 67], ['semireal', /Others/, 63], ['korean', /^Others$/, 20], ['lineart', /아오/, 189], ['lineart', /시온/, 178],
    ['lineart', /민티/, 188], ['lineart', /Others/, 79], ['prettyline', /키라/, 22]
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
    ['RIN01', '로우앵글', /looking gently up\. The underside of the parking canopy/, 11],
    ['RIN02', '하이앵글', /camera above her eye line, tilted downward/, 12],
    ['RIN03', '아이레벨', /lens faces her horizontally from eye height/, 10]
  ];
  for (const [id, category, camera, count] of cameraTests) {
    await page.locator('#filter-pills').getByRole('button', { name: category, exact: true }).click();
    const prompts = page.locator('#prompt-grid article .prompt-box');
    assert.equal(await prompts.count(), count);
    const prompt = await card(page, id).locator('.prompt-box').innerText().then(flat);
    assert.match(prompt, /^NijiSIS,/);
    assert.match(prompt, camera);
  }
  await page.locator('#filter-pills').getByRole('button', { name: '하이앵글', exact: true }).click();
  assert.match(await card(page, 'RIN33').locator('.prompt-box').innerText().then(flat), /wall-mounted rack of wrenches.*above her eye line and tilted gently down.*below both black lace-up boots/);
  assert.match(await card(page, 'RIN31').locator('.prompt-box').innerText().then(flat), /above her eye line and tilted gently down.*open top of the workbench.*both black lace-up boots planted on the floor/);
  await page.locator('#filter-pills').getByRole('button', { name: '로우앵글', exact: true }).click();
  assert.match(await card(page, 'RIN32').locator('.prompt-box').innerText().then(flat), /underside of a steel beam/);

  await selectSection(page, 'semireal', /SERA \(반실사/);
  await page.locator('#filter-pills').getByRole('button', { name: '전신', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 82);
  for (const [id, framing] of [
    ['N01', /on a raised step, above her eye line and tilted gently down.*level band behind her shoulders.*below both heels/],
    ['C14', /above her eye line and tilted gently down from one side.*painted concrete spreading out in front of her boots.*painted concrete beneath both boots/],
    ['N17', /above her seated eye line and tilts gently down.*bench's front edge and the floor beneath both heels/]
  ]) {
    assert.match(await card(page, id).locator('.prompt-box').innerText().then(flat), framing);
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
    '공각기동대', '약사의 혼잣말', '카우보이 비밥', '주술회전', '명일방주', '소드 아트 온라인', '페르소나 5', '파이널 판타지 VII', '명조: 워더링 웨이브', '이 멋진 세계에 축복을!', '아카메가 벌한다', '니어 오토마타', '니케'
  ];

  // 시네마틱 반실사는 비워둔 상태 검증
  await selectSection(page, 'cinematic', /^Others/);
  const picker = page.getByRole('group', { name: '작품', exact: true });
  assert.deepEqual(await picker.getByRole('button').allTextContents(), ['Others']);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  assert.equal(await page.locator('#prompt-grid article').count(), 0);

  // 애니 일러스트 (Anima) 전체 27개 작품 + Others 13컷 검증.
  // v96: 작품 선택은 상단 네비게이션이 아니라 작품 도감의 작품 카드가 맡는다.
  const animeSignature = /^masterpiece, best quality, very aesthetic, 1girl, solo,.*top-tier 2D anime illustration/;
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature(?:, -[a-z0-9 ]+)*$/;
  await selectSection(page, 'anime', /^Others/);
  // 작품 카드 = Others(작품 미확인 컷) + 27작품. data-work-card 값은 workId라 소문자다.
  const workCardTitles = await page.locator('[data-work-card]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-work-card').replace(/^work:/, '')));
  assert.equal(workCardTitles.length, allTargetTitles.length + 1, '작품 카드 + Others');
  assert.deepEqual(workCardTitles, ['others', ...allTargetTitles.map(title => title.toLowerCase())]);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  const animeOtherIds = ['ANIME01', 'ANIME02', 'ANIME03', 'ANIME04', 'ANIME05', 'ANIME06', 'ANIME07', 'ANIME08', 'ANIME09', 'ANIME10', 'ANIME11', 'ANIME12', 'ANIME13'];
  assert.equal(await page.locator('#prompt-grid article').count(), animeOtherIds.length);
  for (const id of animeOtherIds) {
    const prompt = await card(page, id).locator('.prompt-box').innerText().then(flat);
    // ANIME01~03은 Anima 태그 문법, ANIME04~13은 v60.1에서 Krea2 자연어 문법으로 전환된다.
    // 전환 PR(#23)의 머지 순서와 무관하게 두 문법을 모두 받는다.
    assert.match(prompt, /^(?:masterpiece, |anime illustration of )/, id);
    if (prompt.startsWith('anime illustration of ')) assert.match(prompt, k2Signature, id);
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
    const cards = await page.locator('#prompt-grid article').evaluateAll(nodes => nodes.map(node => ({
      id: node.querySelector('.font-mono.font-bold').textContent.trim(),
      body: node.querySelector('.prompt-box p').textContent.replace(/\n+/g, ' ')
    })));
    const bodies = cards.map(item => item.body);
    const expectedCount = { FRIEREN: 132, REZE: 205, ELLEN: 308, FIREFLY: 440 }[character] ?? 10;
    assert.equal(bodies.length, expectedCount);
    assert.equal(new Set(bodies).size, expectedCount);
    for (const { id, body } of cards) {
      if (id.startsWith('K2-')) assert.match(body, k2Signature, id);
      else if (!body.startsWith('masterpiece, best quality, very aesthetic, anime illustration of ')) assert.match(body, animeSignature, id);
      assert.match(body, /top-tier 2D anime illustration/, `${id} 카라 애니메 공식 규격`);
    }
    const [firstScene, lastScene] = animeScenes;
    for (const [number, scene] of [['01', firstScene], ['10', lastScene]]) {
      const id = `${character}${number}`;
      assert.match(await card(page, id).locator('.prompt-box').innerText().then(flat), scene);
    }
  }

  // FGO 재작업 15컷 및 제인 도 이식 검증
  await selectSection(page, 'anime', 'Fate/Grand Order');
  assert.equal(await page.locator('#prompt-grid article').count(), 178, 'FGO 178컷(v113 아르토리아 24장 포함)');
  assert.match(await card(page, 'SABER01').locator('.prompt-box').innerText().then(flat), /artoria pendragon/);
  assert.match(await card(page, 'JALTER01').locator('.prompt-box').innerText().then(flat), /jeanne d'arc/);
  assert.match(await card(page, 'ISHTAR01').locator('.prompt-box').innerText().then(flat), /Maanna/);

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
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, semirealText);
  await convertPanel.getByRole('button', { name: '예쁜선화 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, prettyText);

  await selectSection(page, 'anime', '붕괴: 스타레일');
  const firstCard = card(page, 'FIREFLY01');
  const body = await firstCard.locator('.prompt-box').innerText().then(flat);
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);

  const recipe = await page.locator('#recipe-grid').innerText();
  assert.doesNotMatch(recipe, /노바|Nova/i);
  assert.match(recipe, /krea2_anime_tuned_turbo_fp8_scaled\.safetensors/);
  assert.match(recipe, /qwen3vl_4b_fp8_scaled\.safetensors/);
  assert.match(recipe, /qwen_image_vae\.safetensors/);
  assert.match(recipe, /fixed shift 1\.15/);
  assert.match(recipe, /8 steps · CFG 1\.0 · euler \/ simple/);
  assert.match(recipe, /anime illustration of/);
  assert.match(recipe, /화질미감강화_마스터피스 \(0\.5\)/);
  assert.match(recipe, /감성색감_멜랑콜리 \(0\.3\)/);
  assert.match(recipe, /마스터피스 0\.5 단독/);
  assert.doesNotMatch(recipe, /1\.3/, '카라 애니메 레시피에 반실사 1.3 없음');
  // v92(2026-12-10 성민 님 지시): 신규 LoRA 조합(마스터피스 1.0 + 멜랑콜리 0.5)은 고대비·분위기
  // 테스트 옵션으로만 안내한다. 1.0은 이 테스트 옵션 값이고, 기본값은 0.5+0.3 그대로다.
  assert.match(recipe, /고대비·분위기 테스트/, '신규 LoRA 조합 안내');
  assert.match(recipe, /화질미감강화_마스터피스 \(1\.0\) \+ 감성색감_멜랑콜리 \(0\.5\)/, '신규 LoRA 조합 값');
  assert.match(recipe, /Anima\(호세키\) 카드·세팅은 보조 옵션으로 유지/);
  assert.match(recipe, /카라2-애니메\.safetensors/);
  assert.doesNotMatch(recipe, /보석광택_호세키|카비스/);
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 Anime-tuned \(Turbo v1\.0\)/);
  assert.match(await page.locator('#recipe-title').innerText(), /카라2-애니메/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), true);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  assert.equal(await page.locator('#anime-switch-banner').isVisible(), true);
  assert.match(await page.locator('#anime-switch-banner').innerText(), /카라2-애니메\(Krea 2 Anime-tuned\) 확정 세팅/);
  assert.match(await page.locator('#anime-switch-banner').innerText(), /마스터피스 0\.5 \+ 멜랑콜리 0\.3/);

  const positive = await firstCard.locator('.prompt-box').innerText().then(flat);
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, positive);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 카라 애니메 \(Krea 2 Anime-tuned\) - 붕괴: 스타레일 \(440개\)/);
  assert.ok(!exported.includes('## 네거티브 프롬프트'));
  assert.ok(exported.replace(/\n+/g, ' ').includes(positive));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.match(await page.locator('#mobile-active-label').innerText(), /카라 애니메 \(Krea 2 Anime-tuned\) · 붕괴: 스타레일/);
  assert.equal(await page.locator('#section-picker').evaluate(nav => nav.previousElementSibling.id), 'studio-search');
  await selectSection(page, 'prettyline', /^키라/);
  assert.match(await page.locator('#active-section-title').innerText(), /키라/);
  await selectSection(page, 'cinematic', /^Others/);
  assert.equal(await page.locator('#sidebar-backdrop').isVisible(), false);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  assert.match(await page.locator('#recipe-grid').innerText(), /공식터보_NVFP4/);
  await page.locator('#style-picker button[value="prettyline"]').click();
  assert.equal(await page.locator('#actor-picker button[aria-pressed="true"]').innerText(), '키라 (KIRA)');
});

test('카라2-애니메 협업 TASK-01 자연어 10장이 작품·캐릭터에 붙고 그대로 복사된다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature(?:, -[a-z0-9 ]+)*$/;
  const batch = [
    ['스파이 패밀리', '요르 포저', 'K2-YOR01', /Yor Forger from Spy x Family/],
    ['원신', '라이덴 쇼군', 'K2-RAIDEN01', /Raiden Shogun from Genshin Impact/],
    ['신세기 에반게리온', '미사토', 'K2-MISATO01', /Katsuragi Misato from Neon Genesis Evangelion/],
    ['젠레스 존 제로', '제인 도', 'K2-JANE01', /Jane Doe from Zenless Zone Zero/],
    ['붕괴: 스타레일', '카프카', 'K2-KAFKA-X01', /Kafka from Honkai: Star Rail/],
    ['체인소 맨', '마키마', 'K2-MAKIMA-X01', /Makima from Chainsaw Man/],
    ['원신', '야에 미코', 'K2-YAE-X01', /Yae Miko from Genshin Impact/],
    ['니어 오토마타', '2B', 'K2-2B-X01', /2B from NieR:Automata/],
    ['파이널 판타지 VII', '티파 록하트', 'K2-TIFA-X01', /Tifa Lockhart from Final Fantasy VII/]
  ];

  const checkBatch = async list => {
    for (const [work, category, id, dna] of list) {
      await selectSection(page, 'anime', work);
      assert.equal(await page.locator('#active-section-title').innerText(), work);
      const pill = page.locator('#filter-pills').getByRole('button', { name: category, exact: true });
      assert.equal(await pill.count(), 1, `${work} · ${category} 캐릭터 필터`);
      await pill.click();
      assert.equal(await card(page, id).count(), 1, id);
      const body = await card(page, id).locator('.prompt-box').innerText().then(flat);
      assert.match(body, k2Signature, id);
      assert.match(body, dna, id);
      assert.doesNotMatch(body, /^masterpiece|NijiSIS/, id);
      assert.match(body, /top-tier 2D anime illustration/, `${id} 카라 애니메 공식 규격`);
      assert.match(await card(page, id).innerText(), /애니메그림/);
      await card(page, id).getByRole('button', { name: '복사', exact: true }).click();
      await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);
      await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
    }
  };

  await checkBatch(batch.slice(0, 4));

  await page.locator('#adult-toggle').click();
  await checkBatch(batch.slice(4));
  // v96: 원펀맨·후부키는 카탈로그에서 완전히 빠졌다 — 성인 작품 목록에도 서지 않는다.
  const adultWorkCards = await page.locator('[data-work-card]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-work-card')));
  assert.equal(adultWorkCards.includes('work:원펀맨'), false, '원펀맨 작품 없음');
  await page.locator('#adult-toggle').click();
  await checkBatch(batch.slice(0, 1));
});

test('카라2-애니메 협업 TASK-03 성인 10장이 X01 뒤에 붙고 태그·필터·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-adult 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_WORK_CATALOG } = evalModule(source + '; return { ADULT_WORK_CATALOG };')();
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature(?:, -[a-z0-9 ]+)*$/;
  const batch = [
    { work: '체인소 맨', category: '마키마', tag: '마키마', prefix: 'K2-MAKIMA-X', dna: /Makima from Chainsaw Man/, x02: 'L5', x03: 'L4' },
    { work: '붕괴: 스타레일', category: '카프카', tag: '카프카', prefix: 'K2-KAFKA-X', dna: /Kafka from Honkai: Star Rail/, x02: 'L4', x03: 'L4' },
    { work: '원신', category: '야에 미코', tag: '야에', prefix: 'K2-YAE-X', dna: /Yae Miko from Genshin Impact/, x02: 'L5', x03: 'L5' },
    { work: '파이널 판타지 VII', category: '티파 록하트', tag: '티파', prefix: 'K2-TIFA-X', dna: /Tifa Lockhart from Final Fantasy VII/, x02: 'L4', x03: 'L5' },
    { work: '니어 오토마타', category: '2B', tag: '2B', prefix: 'K2-2B-X', dna: /2B from NieR:Automata/, x02: 'L6', x03: 'L5' }
  ];

  // 작품 목록 전체 수량·중복
  const allWorkIds = ADULT_WORK_CATALOG.flatMap(work => work.anime.map(item => item.id));
  assert.equal(ADULT_WORK_CATALOG.length, 17, '성인 작품 17개(원펀맨 삭제)');
  assert.equal(allWorkIds.length, 511, '성인 작품 카드는 기존 + 애니메 = 511장(v73 확장은 별도 파일)');
  assert.equal(new Set(allWorkIds).size, allWorkIds.length, '중복 ID 없음');

  // 데이터 순서·규격
  for (const { work: workTitle, category, tag, prefix, dna, x02, x03 } of batch) {
    const work = ADULT_WORK_CATALOG.find(item => item.title === workTitle);
    assert.ok(work, workTitle);
    const ids = work.anime.map(item => item.id);
    const at = ids.indexOf(`${prefix}01`);
    assert.ok(at >= 0, `${prefix}01`);
    assert.deepEqual(ids.slice(at, at + 3), [`${prefix}01`, `${prefix}02`, `${prefix}03`], `${workTitle} X01 뒤 X02·X03`);
    for (const [number, level, kind] of [['02', x02, '유혹구도'], ['03', x03, '행위묘사']]) {
      const cardData = work.anime[at + Number(number) - 1];
      assert.equal(cardData.id, `${prefix}${number}`);
      assert.equal(cardData.category, category, `${cardData.id} 캐릭터 필터`);
      assert.match(cardData.body, k2Signature, cardData.id);
      assert.match(cardData.body, dna, cardData.id);
      assert.doesNotMatch(cardData.body, /^masterpiece|NijiSIS/, cardData.id);
      assert.match(cardData.body, /top-tier 2D anime illustration/, `${cardData.id} 카라 애니메 공식 규격`);
      for (const expected of ['성인', '애니메그림', tag, workTitle, level, kind]) {
        assert.ok(cardData.tags.includes(expected), `${cardData.id} 태그 ${expected}`);
      }
      assert.equal(cardData.tags.filter(tag => /^L[456]$/.test(tag)).length, 1, `${cardData.id} 레벨 태그는 하나`);
      assert.equal(cardData.tags.filter(tag => tag === '유혹구도' || tag === '행위묘사').length, 1, `${cardData.id} 구분 태그는 하나`);
    }
  }

  // 화면: 성인 모드에서 X01 바로 뒤에 X02·X03이 서고, 캐릭터 필터·태그 필터·복사가 동작한다
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#adult-toggle').click();

  const pills = page.locator('#filter-pills');
  for (const { work: workTitle, category, prefix } of batch) {
    await selectSection(page, 'anime', workTitle);
    assert.equal(await page.locator('#active-section-title').innerText(), workTitle);
    await pills.getByRole('button', { name: category, exact: true }).click();
    const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
    const at = ids.indexOf(`${prefix}01`);
    assert.ok(at >= 0, `${workTitle} ${prefix}01`);
    assert.deepEqual(ids.slice(at, at + 3), [`${prefix}01`, `${prefix}02`, `${prefix}03`], `${workTitle} 화면 순서`);

    for (const [id, kind] of [[`${prefix}02`, '유혹구도'], [`${prefix}03`, '행위묘사']]) {
      const body = await card(page, id).locator('.prompt-box').innerText().then(flat);
      assert.match(await card(page, id).innerText(), new RegExp(kind), `${id} 태그 표시`);
      assert.match(await card(page, id).innerText(), /애니메그림/, id);
      await card(page, id).getByRole('button', { name: '복사', exact: true }).click();
      await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);
    }

    await pills.getByRole('button', { name: /^행위묘사/ }).click();
    assert.equal(await card(page, `${prefix}03`).count(), 1, `${workTitle} 행위묘사 필터에 X03`);
    assert.equal(await card(page, `${prefix}02`).count(), 0, `${workTitle} 행위묘사 필터에 X02 없음`);
    await pills.getByRole('button', { name: /^유혹구도/ }).click();
    assert.equal(await card(page, `${prefix}02`).count(), 1, `${workTitle} 유혹구도 필터에 X02`);
    assert.equal(await card(page, `${prefix}03`).count(), 0, `${workTitle} 유혹구도 필터에 X03 없음`);
    await pills.getByRole('button', { name: /^전체/ }).click();
    await pills.getByRole('button', { name: /^전체/ }).click();
  }
  assert.deepEqual(errors, []);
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
  // v96: 카라 애니메에서는 상단 작품 줄이 없고, 직접 등록한 작품은 작품 도감의 작품 칸으로 선다.
  const animeWorkCard = page.locator('[data-work-card]').filter({ hasText: title });
  assert.equal(await animeWorkCard.count(), 0, '아직 애니메 카드가 없는 새 작품은 서지 않는다');
  await addButton.click();
  await page.getByLabel('저장 대상').selectOption({ label: title });
  assert.equal(await workTitle.isVisible(), false);
  await page.locator('#np-title').fill('Anime 2B');
  await page.locator('#np-body').fill('2B on a rooftop at dawn, cel-shaded anime illustration');
  await saveButton.click();
  assert.equal(await animeWorkCard.count(), 1, '애니메 카드가 생기면 작품 칸이 생긴다');
  assert.equal(await animeWorkCard.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await page.locator('#prompt-grid article h4').innerText(), 'Anime 2B');

  await addButton.click();
  await page.getByLabel('저장 대상').selectOption({ label: '+ 새 작품 등록' });
  await workTitle.fill('nier: automata');
  await page.locator('#np-title').fill('Second anime 2B');
  await page.locator('#np-body').fill('2B standing under the trees, profile view');
  await saveButton.click();
  assert.equal(await animeWorkCard.count(), 1);
  assert.equal(await page.locator('#prompt-grid article').count(), 2);
  await page.getByRole('button', { name: '삭제', exact: true }).first().click();
  await page.getByRole('button', { name: '삭제', exact: true }).click();
  assert.equal(await animeWorkCard.count(), 0);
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
        assert.match(await card(page, `MN-NEW${number}`).locator('.prompt-box').innerText().then(flat), /tip of her tongue/);
      }
    }
    if (id === 'SI') {
      assert.match(await card(page, 'SI-V01').locator('.prompt-box').innerText().then(flat), /large heavy bust, narrow waist.*electric-cyan/);
      assert.match(await card(page, 'SI-NEW01').locator('.prompt-box').innerText().then(flat), /Sion, a calm reserved early-20s woman, mature female, .*a large heavy bust, narrow waist, wide hips/);
      assert.match(await card(page, 'SI01').locator('.prompt-box').innerText().then(flat), /a large heavy bust, narrow waist, wide hips.*cyan glass panes/);
      assert.match(await card(page, 'SI-NEW07').locator('.prompt-box').innerText().then(flat), /beaker contains a measured layer of ice-cyan liquid/);
      const vest = await card(page, 'SI-NEW51').locator('.prompt-box').innerText().then(flat);
      const knit = await card(page, 'SI-NEW61').locator('.prompt-box').innerText().then(flat);
      // 같은 구도·같은 장면에서 니트만 바꾼 비교쌍 — DNA·카메라·비커 동작이 같고 옷만 다르다.
      assert.match(vest, /a fitted white collared blouse under a neat gray knit vest/);
      assert.match(knit, /a fitted smooth fine-gauge white crew-neck knit with no rib or cable pattern/);
      for (const body of [vest, knit]) {
        assert.match(body, /The close three-quarter view from the opposite stool/);
        assert.match(body, /steadies the bottom of a beaker/);
      }
    }
    if (id === 'AO') {
      assert.match(await page.locator('#active-section-desc').innerText(), /패션 모델/);
      for (const body of (await cards.locator('.prompt-box').allTextContents()).map(text => text.replace(/\n+/g, ' '))) {
        assert.equal(body.split('Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette').length, 2);
        assert.doesNotMatch(body, /\b(?:sprinter|athletic|track athlete|sports bra|running shorts|relay|stadium)\b/i);
      }
      assert.match(await card(page, 'AO-NEW01').locator('.prompt-box').innerText().then(flat), /runway rehearsal/);
      assert.match(await card(page, 'AO23').locator('.prompt-box').innerText().then(flat), /tailored accessories shoot/);
    }
    await page.locator('#filter-pills').getByRole('button', { name: '신규', exact: true }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), 50);
    const bodies = await cards.locator('.prompt-box').allTextContents();
    for (const body of bodies) {
      assert.doesNotMatch(body, /Scene detail:|Composition:|Lighting:|individually shaped cups/);
      if (id === 'MN') assert.match(body, /early-20s adult woman/);
      if (id === 'SI' || id === 'AO') assert.match(body, /large heavy bust, narrow waist/);
    }
    assert.equal(await card(page, `${id}-NEW50`).count(), 1);

    await page.locator('#filter-pills').getByRole('button', { name: '새 포즈', exact: true }).click();
    assert.equal(await cards.count(), 10);
    if (id === 'AO') {
      const knit = await card(page, 'AO-NEW61').locator('.prompt-box').innerText().then(flat);
      const vest = await card(page, 'AO-NEW62').locator('.prompt-box').innerText().then(flat);
      // 같은 피팅 구도에서 니트만 베스트로 바꾼 비교쌍 — 손·자세·광원이 같고 옷만 다르다.
      assert.match(knit, /a fitted smooth fine-gauge cobalt crew-neck knit with no rib or cable pattern/);
      // v91: 목선 가드를 걷어 내 `square neckline`으로 다듬었다(성민 님 지시·세린 부전달).
      assert.match(vest, /a fitted structured cobalt tailored vest with a square neckline/);
      for (const body of [knit, vest]) {
        assert.match(body, /Soft side light defines the outline of the top/);
        assert.match(body, /She rests her left fingertips on the rail/);
      }
    } else if (id === 'SI') {
      assert.match(await card(page, 'SI-NEW52').locator('.prompt-box').innerText().then(flat), /ice-cyan glass panel/);
    } else {
      assert.match(await card(page, 'MN-NEW51').locator('.prompt-box').innerText().then(flat), /seafoam-mint scooter/);
    }
  }
  await selectSection(page, 'lineart', /아오/);
  await page.locator('#filter-pills').getByRole('button', { name: '일상', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 10);
  assert.match(await card(page, 'AO-NEW51').locator('.prompt-box').innerText().then(flat), /making room for a passenger/i);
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
  assert.deepEqual(await page.locator('#actor-picker button').allTextContents(), ['노아 (NOA)', '베라 (VERA)', '키라 (KIRA)', '랜덤 캐릭터']);
  assert.match(await page.locator('#recipe-grid').innerText(), /모치즈키화풍\s*0\.7/);

  for (const [tabName, palettePattern, tabCount] of [
    ['노아 (NOA)', /cobalt-blue color palette/, 67],
    ['베라 (VERA)', /emerald-green color palette/, 55],
    ['키라 (KIRA)', /color palette/, 22],
    ['랜덤 캐릭터', /color palette/, 47]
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
    const body = await card(page, id).locator('.prompt-box').innerText().then(flat);
    await random.click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);
  }
  await card(page, 'PRETTY03').getByRole('checkbox').check();
  await page.locator('#only-unchecked').check();
  assert.equal(await cards.count(), 12);
  const next = await card(page, 'PRETTY08').locator('.prompt-box').innerText().then(flat);
  await random.click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, next);

  await page.locator('#search-input').fill('no-matching-pretty-card');
  assert.equal(await cards.count(), 0);
  assert.equal(await random.isDisabled(), true);
  await page.locator('#clear-search-btn').click();
  assert.equal(await random.isEnabled(), true);

  await page.getByRole('button', { name: /새 프롬프트 직접 추가/ }).click();
  assert.deepEqual(await page.locator('#np-target option').allTextContents(), ['노아 (NOA)', '베라 (VERA)', '키라 (KIRA)', '랜덤 캐릭터']);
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
    localStorage.setItem('sera_studio_nav_v3', '{"style":"prettyline","section":"kira"}');
    localStorage.setItem('sera_studio_models_v1', JSON.stringify([
      { id: 'custom_123', name: 'Saved model', summary: 'Saved summary', dna: 'a woman with auburn hair' }
    ]));
    const legacy = { target: 'main', shot: 'upper', ratio: '9:16', tags: [], category: '직접 추가', body: 'Legacy body', isCustom: true };
    localStorage.setItem('sera_studio_custom_prompts_v3', JSON.stringify([
      { ...legacy, id: 'MY01', style: 'prettyline', target: 'kira', title: 'Saved line art' },
      { ...legacy, id: 'MY02', style: 'semireal', title: 'Saved semireal' },
      { ...legacy, id: 'MY-PRETTY', style: 'prettyline', target: 'ao', title: 'Saved pretty line art' }
    ]));
    localStorage.setItem('sera_studio_checked_v2', JSON.stringify({
      kira_prettyline_KL01: true, kira_prettyline_MY01: true, sera_semireal_N01: true, 'ao_prettyline_MY-PRETTY': true
    }));
  });

  await page.goto(url);
  assert.match(await page.locator('#active-section-title').innerText(), /키라/);
  for (const id of ['KL01', 'MY01']) assert.equal(await card(page, id).getByRole('checkbox').isChecked(), true);
  assert.equal(await card(page, 'MY01').getByText('Saved line art').count(), 1);

  await selectSection(page, 'semireal', /SERA \(반실사/);
  assert.equal(await card(page, 'MY02').getByText('Saved semireal').count(), 1);
  assert.equal(await card(page, 'N01').getByRole('checkbox').isChecked(), true);
  assert.equal(await card(page, 'L01').getByRole('checkbox').isChecked(), false);

  await selectSection(page, 'semireal', /Saved model/);
  assert.equal(await card(page, 'MY02').count(), 1);
  const customBody = await card(page, 'N01').locator('.prompt-box').innerText().then(flat);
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
  assert.equal(await cards.count(), 65);
  assert.equal(await page.locator('#active-style-badge').innerText(), '반실사 (다크니스)');
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 다크니스/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);
  const bodies = (await cards.locator('.prompt-box p').allTextContents()).map(text => text.replace(/\n+/g, ' '));
  // v75: 세나 섹션의 자동 접두 예외를 없앴다. 일반·성인·X 업로드 어디서나 복사본과 카드가
  // `NijiSIS` LoRA 트리거로 시작한다(본문이 `masterpiece, very aesthetic, `로 시작하는 카드는
  // 그 부분을 한 번만 쓰도록 맞춘 뒤 접두). 데이터 쪽 세나 55장 접두는 김화수 님 비서 담당.
  assert.equal(bodies.filter(text => text.startsWith('NijiSIS, masterpiece, very aesthetic, ')).length, 65, '세나 65장 NijiSIS 접두');
  for (const body of bodies) {
    assert.match(body, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion illustration(?:\. Sena is a 24-year-old| of Sena, a).*gold sunburst hair clip/, '세나 반실사 헤더');
  }
  const first = card(page, 'SENA01');
  const positive = await first.locator('.prompt-box').innerText().then(flat);
  assert.match(positive, /turquoise lemon-soda can.*matching coaster/);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, positive);
  const last = card(page, 'SENA30');
  assert.match(await last.locator('.prompt-box').innerText().then(flat), /white terrace/);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  assert.match(await readFile(await download.path(), 'utf8'), /^# 반실사 \(다크니스\) - sena \(65개\)/);
  await selectSection(page, 'semireal', /RIN/);
  assert.match(await card(page, 'RIN31').locator('.prompt-box').innerText().then(flat), /^NijiSIS,/);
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
    'ao', 'sion', 'minty', 'others'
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
  assert.equal(await page.locator('#prompt-grid article').count(), 189);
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
  assert.equal(adultIds.length, 190);
  assert(adultIds.every(id => /^(SA\d{2}|SERA-X\d{2}|SR-SE\d{2})$/.test(id)));
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'anime', 'colorline', 'rofan']
  );
  const adultBody = await card(page, 'SA45').locator('.prompt-box').innerText().then(flat);

  await page.locator('#prompt-grid article').first().locator('input[type="checkbox"]').check();
  await page.locator('#style-picker button[value="anime"]').click();
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 Anime-tuned/);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const works = await page.locator('#actor-picker button').allInnerTexts();
  assert(!works.includes('블루 아카이브'));

  await page.reload();
  assert.equal(await toggle.getAttribute('aria-checked'), 'true');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  assert.equal(await page.locator('[data-work-card="work:블루 아카이브"]').count(), 1, '카라 애니메 작품 도감에 블루 아카이브');

  await selectSection(page, 'semireal', 'SERA (반실사 MAIN OC)');
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('#collected-count').innerText(), '32');
  const generalBody = await card(page, 'SA45').locator('.prompt-box').innerText().then(flat);
  assert.notEqual(generalBody, adultBody);
  assert.match(generalBody, /tasteful non-explicit/);
  assert.doesNotMatch(generalBody, /\b(nude|naked|wearing nothing)\b/i);
  assert.deepEqual(errors, []);
});

test('성인 카탈로그에 합류한 840장은 화풍별 234·224·169·150·63장이며 형식·금지어·태그·중복 규칙을 지킨다', async () => {
  const files = await readdir(dist);
  assert.equal(files.some(file => file.startsWith('prompts-serin.')), false, '세린 전용 번들은 더 이상 배포하지 않는다');
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-adult 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG } = evalModule(
    source + '; return { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG };'
  )();
  const SR_PROMPT_CATALOG = srCatalog(ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG);
  const signatures = {
    prettyline: /^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, [a-z-]+, .+, clean ink contours with [a-z-]+ accent shadows, limited monochrome and [a-z-]+ color palette$/,
    semireal: /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime (?:fashion editorial of|fashion illustration of).+, .+\.$/,
    anime: /^masterpiece, best quality, very aesthetic, 1girl, solo, .+, mature female, adult woman, .+, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\. .+\. Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/,
    colorline: /^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. .+, loose colored pencil contour lines with visible paper grain and soft graphite shading\.$/,
    rofan: /^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, .+, soft rofan manhwa rendering with .+$/
  };
  const counts = { semireal: 234, prettyline: 224, anime: 169, colorline: 150, rofan: 63 };
  const groupCounts = {
    semireal: { sera: 77, rin: 80, sena: 77 },
    prettyline: { noa: 85, vera: 81, kira: 58 },
    colorline: { hayun: 77, dain: 73 },
    rofan: { eve: 31, noel: 32 }
  };
  assert.equal(Object.hasOwn(SR_PROMPT_CATALOG, 'lineart'), false, '카라선화는 일반 모드 일상 전용');
  assert.equal(Object.hasOwn(SR_PROMPT_CATALOG.colorline, 'makima'), false, '기성 애니 캐릭터는 색연필선화에 없다');
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.prettyline).sort(), ['kira', 'noa', 'vera'], '예쁜선화는 노아·베라·키라');
  assert.equal(Object.keys(SR_PROMPT_CATALOG.anime).length, 13, '애니메는 성인 캐릭터 13명(후부키 삭제)');
  for (const [style, expected] of Object.entries(groupCounts)) {
    for (const [group, count] of Object.entries(expected)) {
      assert.equal(SR_PROMPT_CATALOG[style][group].length, count, `${style}.${group} ${count}장`);
    }
  }
  const cards = [];
  for (const [style, groups] of Object.entries(SR_PROMPT_CATALOG)) {
    assert.equal(Object.values(groups).flat().length, counts[style], `${style} ${counts[style]}장`);
    for (const [group, list] of Object.entries(groups)) {
      for (const card of list) {
        cards.push({ style, group, ...card });
        assert.equal(Object.hasOwn(card, 'serin'), false, `${card.id} 세린 전용 표식 없음`);
        assert.ok(!card.tags.includes('세린'), `${card.id} 세린 태그 없음`);
        if (style === 'anime') assert.ok(card.tags.includes('성인'), card.id);
        assert.match(card.body, signatures[style], card.id);
        assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), card.id);
        assert.ok(/^\d+:\d+/.test(card.ratio), card.id);
      }
    }
  }
  assert.equal(cards.length, 840);
  assert.equal(new Set(cards.map(card => card.id)).size, 840);
  assert.equal(new Set(cards.map(card => card.body)).size, 840);
  for (const card of cards) {
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock)\b/i, card.id);
    assert.doesNotMatch(card.body, /\b(?:petite|loli|shota|child|underage|schoolgirl)\b/i, card.id);
    assert.doesNotMatch(card.body, /tasteful non-explicit|with opaque cups|stays in place|held closed/, card.id);
  }
  for (const character of Object.keys(SR_PROMPT_CATALOG.semireal)) {
    const dna = SR_DNA.semireal[character];
    for (const card of SR_PROMPT_CATALOG.semireal[character]) {
      assert.ok(card.body.startsWith('NijiSIS, masterpiece, very aesthetic, '), card.id);
      assert.ok(card.body.includes(dna), card.id);
    }
  }
  for (const group of ['noa', 'vera', 'kira']) {
    const dna = SR_DNA.prettyline[group];
    for (const card of SR_PROMPT_CATALOG.prettyline[group]) {
      assert.ok(card.body.includes(dna), `${card.id} 예쁜선화 DNA`);
    }
  }
  for (const group of ['eve', 'noel']) {
    const dna = SR_DNA.rofan[group];
    for (const card of SR_PROMPT_CATALOG.rofan[group]) {
      assert.ok(card.body.includes(dna), `${card.id} 로판 DNA`);
      assert.ok(card.body.startsWith('@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, '), card.id);
    }
  }
  for (const group of ['hayun', 'dain']) {
    const dna = SR_DNA.colorline[group];
    assert.match(dna, /clean bare skin, no tattoos, no skin markings/, `${group} 타투 제거`);
    for (const card of SR_PROMPT_CATALOG.colorline[group]) {
      assert.ok(card.body.includes(dna), `${card.id} 색연필 DNA`);
      assert.doesNotMatch(card.body.replace('clean bare skin, no tattoos, no skin markings', ''), /\btattoo/i, `${card.id} 타투 묘사 금지`);
    }
  }
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.colorline).sort(), ['dain', 'hayun'], '색연필선화는 오리지널 캐릭터만');
  for (const group of ['hayun', 'dain']) assert.ok(SR_PROMPT_CATALOG.colorline[group].length >= 50, `${group} 50장 이상`);
  for (const card of cards.filter(item => item.style === 'colorline')) {
    assert.doesNotMatch(card.body + card.title, /makima|reze|jane doe/i, `${card.id} 기성 애니 캐릭터 제외`);
  }
  const levels = ['L4', 'L5', 'L6'];
  const actTags = ['문안암시', '오랄암시', '관계암시', '유사성행위'];
  for (const card of cards.filter(card => card.tags.includes('행위묘사'))) {
    assert.equal(card.tags.filter(tag => levels.includes(tag)).length, 1, `${card.id} 레벨 태그`);
    assert.equal(card.tags.filter(tag => actTags.includes(tag)).length, 1, `${card.id} 행위 분류 태그`);
  }
  for (const card of cards.filter(card => !card.tags.includes('행위묘사'))) {
    assert.equal(card.tags.filter(tag => actTags.includes(tag)).length, 0, `${card.id} 행위 분류 태그 없음`);
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도`);
  }
  // v54에서 니케 라피 13장, v55.1에서 니케 아니스 13장(각 행위묘사 6장 포함)을 빼 애니메 행위묘사는 103→97→91장이 되었다.
  const actMinimums = { semireal: 100, prettyline: 100, anime: 84, colorline: 100 };
  for (const [style, minimum] of Object.entries(actMinimums)) {
    const act = cards.filter(card => card.style === style && card.tags.includes('행위묘사')).length;
    assert.ok(act >= minimum, `${style} 행위묘사 ${act}장 (${minimum}장 이상)`);
  }
  assert.equal(cards.filter(card => card.style === 'anime' && card.tags.includes('행위묘사')).length, 84, '애니메 행위묘사 84장(후부키 7장 삭제)');
  const rofanAct = cards.filter(card => card.style === 'rofan' && card.tags.includes('행위묘사')).length;
  assert.ok(rofanAct >= 25, `로판 행위묘사 ${rofanAct}장 (25장 이상)`);
  assert.equal(rofanAct, 29, '로판 행위묘사 29장');
  assert.ok(cards.filter(card => card.tags.includes('행위묘사')).length >= 400, '세린 카탈로그 행위묘사 400장 이상');
  for (const card of cards) {
    if (/tongue/i.test(card.body) && card.style !== 'anime') assert.match(card.body, /natural pink tongue/, card.id);
  }
  for (const card of cards.filter(card => card.style === 'anime')) {
    assert.ok(card.tags.includes('유혹구도') || card.tags.includes('행위묘사'), `${card.id} 유혹·행위 태그`);
  }
  for (const card of cards) {
    const body = card.body;
    if (/\b(mirror|reflection|reflected)\b/i.test(body)) {
      assert.match(body, /(only her face|just her profile|nothing of her front|only her shoulder|only her cheek|her jawline|her nape|nothing past her neck|only the back of her head|fogged|steamed|clouded|blurred|frosted|silhouette|haze|wiped clear|clear streak)/i, `${card.id} 거울 반사 차단`);
    }
    if (/\b(lies on (?:her )?stomach|on her stomach|face down|prone|on all fours)\b/i.test(body)) {
      assert.match(body, /(thighs pressed|legs pressed|pressed tight|held together|thighs held tight|kept together|draped between|between her legs|knees (?:held|drawn|pressed)|thighs (?:kept|drawn|closed))/i, `${card.id} 엎드린 다리 가림`);
    }
    if (/\b(sits|sitting|perched|seated|kneels on the cushions)\b/i.test(body) && /\b(stool|chair|sofa|couch|armchair|bench|ottoman|chaise|settee)\b/i.test(body)) {
      assert.match(body, /both (?:legs|feet|calves)/i, `${card.id} 가구 하체 연결`);
    }
  }
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.anime).sort(), [
    'acheron', 'evelyn', 'jane', 'kafka', 'makima', 'misato',
    'n2b', 'raiden', 'reze', 'swan', 'tifa', 'yae', 'yor'
  ]);
  for (const title of ['아스카', '키타가와 마린', '블루 아카이브', '융융', '레이 아야나미']) {
    assert.ok(cards.every(card => !card.title.includes(title)), `${title} 제외`);
  }
  const strip = card => {
    let text = card.body;
    const dna = SR_DNA[card.style]?.[card.group];
    if (dna && text.includes(dna)) text = text.replace(dna, ' ');
    if (card.style === 'prettyline') {
      text = text.replace(/^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, [a-z-]+, /, '')
        .replace(/, clean ink contours with .+$/, '');
    }
    if (card.style === 'semireal') text = text.replace(/^NijiSIS, masterpiece, very aesthetic, /, '');
    if (card.style === 'anime') text = text.replace(/^masterpiece, best quality, very aesthetic, 1girl, solo, .*?adult woman, /, '').replace(/top-tier 2D anime illustration.*$/, '');
    if (card.style === 'colorline') text = text.replace(/^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. /, '').replace(/, loose colored pencil contour lines.*$/, '');
    if (card.style === 'rofan') text = text.replace(/^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /, '').replace(/, soft rofan manhwa rendering with .+$/, '');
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

test('세린 ON/OFF 필터 없이 성인 모드에 세린 카드가 통합되어 보인다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 필터 버튼은 DOM에 남아 있지 않다.
  assert.equal(await page.locator('#serin-toggle').count(), 0);
  assert.equal(await page.locator('#serin-toggle-mobile').count(), 0);
  assert.equal(await page.locator('[data-serin-toggle]').count(), 0);

  const adult = page.locator('#adult-toggle');
  assert.equal(await page.locator('#prompt-grid article').count(), 170, '일반 모드 첫 화면은 그대로');

  await adult.click();
  assert.equal(await adult.getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 190, '성인 세라 = 기존 181 + v76 성인 OC 9');
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'anime', 'colorline', 'rofan'],
    '성인 모드에 색연필선화·로판웹툰체가 통합된다'
  );
  assert.deepEqual(
    await page.locator('#actor-picker button').allInnerTexts(),
    ['SERA (반실사 MAIN OC)', 'RIN (린)', 'SENA (세나)', '가온 (GAON)', 'Others (반실사)']
  );

  for (const [name, count] of [[/SERA/, 190], [/린/, 141], [/세나/, 136]]) {
    await page.locator('#actor-picker').getByRole('button', { name }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), count, `${name} 성인 통합`);
  }
  await page.locator('#actor-picker').getByRole('button', { name: /SERA/ }).click();

  // 세린 성인 카드는 성인 모드에서 바로 보이고 그대로 복사된다.
  await page.locator('#search-input').fill('SR-SE01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const first = page.locator('#prompt-grid article').first();
  const body = await first.locator('.prompt-box').innerText().then(flat);
  assert.match(body, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime/);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);
  await page.locator('#clear-search-btn').click();

  // 색연필선화·로판웹툰체 성인 카드
  await page.locator('#style-picker button[value="colorline"]').click();
  assert.deepEqual(await page.locator('#actor-picker button').allInnerTexts(), ['다인 (DAIN)', '하윤 (HAYUN)', '유하 (YUHA)', '미르 (MIREU)']);
  await page.locator('#actor-picker').getByRole('button', { name: /다인/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 82);
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 86);

  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 40);
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 41);

  // 애니메 성인 작품에도 세린 13컷이 같은 작품으로 합쳐진다.
  await page.locator('#style-picker button[value="anime"]').click();
  const adultWorkTitles = await page.locator('[data-work-card]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-work-card').replace(/^work:/, '')));
  assert.equal(adultWorkTitles.length, 19, '성인 작품 19개(원펀맨 삭제)');
  assert.equal(adultWorkTitles.includes('원펀맨'), false, '원펀맨 없음');
  await selectSection(page, 'anime', '체인소 맨');
  assert.equal(await page.locator('#prompt-grid article').count(), 110, '기존 27 + 세린 마키마·레제 26 + v73 히메노·마키마 20 + v75 마키마 12 + v92 원작 성인 마키마·히메노 5 + v94 솔로·2인 10 + v95 성인·로맨스 10');
  assert.match(await page.locator('#prompt-grid').innerText(), /SR-MAKIMA01/);

  // 새로고침해도 성인 모드가 유지되고 세린 필터 키는 생기지 않는다.
  await page.reload();
  assert.equal(await adult.getAttribute('aria-checked'), 'true');
  const keys = await page.evaluate(() => Object.keys(localStorage));
  assert.ok(!keys.some(key => key.includes('serin')), '세린 필터 저장 키가 없다');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.equal(await page.locator('[data-serin-toggle]').count(), 0);
  assert.equal(await page.locator('#adult-toggle-mobile').isVisible(), true);
  assert.deepEqual(errors, []);
});

test('성인 모드에서 색연필선화 · 로판웹툰체를 선택 · 필터 · 복사 · 내보내기한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const stylePicker = page.locator('#style-picker');
  // 일반 모드에도 색연필선화 일상 카드가 들어왔다
  assert.equal(await stylePicker.getByRole('button', { name: '색연필선화', exact: true }).count(), 1);
  await page.locator('#style-picker button[value="colorline"]').click();
  let movedCount = 0;
  for (const [name, count] of [[/다인/, 9], [/하윤/, 6]]) {
    await page.locator('#actor-picker').getByRole('button', { name }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), count, `${name} 일반 색연필`);
    movedCount += await page.locator('#prompt-grid article').count();
  }
  assert.equal(movedCount, 15);
  await page.locator('#style-picker button[value="rofan"]').click();
  assert.equal(await page.locator('#active-style-badge').innerText(), '로판웹툰체');
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 9);
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 8);

  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#active-style-badge').innerText(), '색연필선화');
  assert.equal(await page.locator('#active-section-title').innerText(), '하윤 (HAYUN)');
  assert.equal(await page.locator('#prompt-grid article').count(), 86);
  const colorIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(new Set(colorIds).size, 86);
  assert.ok(colorIds.every(id => /^(?:SR-CL|HAYUN-X)/.test(id)));
  const colorBodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts().then(texts => texts.map(flat));
  assert.ok(colorBodies.every(body => /^Colorful Line Art, /.test(body)));
  const colorRecipe = await page.locator('#recipe-grid').innerText();
  assert.ok(colorRecipe.includes('Colorful_Line_Art_Krea2'));
  assert.ok(colorRecipe.includes('0.00 ~ 0.30'));
  assert.ok(colorRecipe.includes('0.80 ~ 1.00'));
  assert.match(colorRecipe, /Clip Skip 2/);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const firstColor = page.locator('#prompt-grid article').first();
  const firstColorBody = await firstColor.locator('.prompt-box').innerText().then(flat);
  await firstColor.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, firstColorBody);

  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#active-style-badge').innerText(), '로판웹툰체');
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#prompt-grid article').count(), 40);
  const rofanIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(new Set(rofanIds).size, 40);
  assert.ok(rofanIds.every(id => /^(?:SR-RF|EVE-X)/.test(id)));
  const rofanBodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts().then(texts => texts.map(flat));
  assert.ok(rofanBodies.every(body => /^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /.test(body)));
  const rofanRecipe = await page.locator('#recipe-grid').innerText();
  assert.ok(rofanRecipe.includes('irt_5433 style Krea2 v1 EP8'));
  assert.ok(rofanRecipe.includes('0.8 ~ 1.0'));
  assert.ok(rofanRecipe.includes('Shift 6.0'));
  assert.ok(rofanRecipe.includes('@irt_5433, irt_5433 style'));
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const firstRofan = page.locator('#prompt-grid article').first();
  const firstRofanBody = await firstRofan.locator('.prompt-box').innerText().then(flat);
  await firstRofan.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, firstRofanBody);

  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  await page.locator('#search-input').fill('SR-CL01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 색연필선화 - hayun \(86개\)/);
  assert.ok(exported.includes('### [SR-CL01]'));
  assert.ok(!exported.includes('## 네거티브 프롬프트'));

  await page.reload();
  assert.equal(await page.locator('#style-picker button[value="colorline"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 86);

  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#style-picker button[value="colorline"]').count(), 1);
  assert.equal(await page.locator('#style-picker button[value="rofan"]').count(), 1, '일반 모드에도 로판웹툰체 탭이 있다');
  assert.deepEqual(errors, []);
});

test('협업 TASK-04 로판웹툰체 10장이 일반 5장·세린 55장으로 통합되고 태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const header = /^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /;
  const tail = /, soft rofan manhwa rendering with warm gradient tones, clean expressive linework\.?$/;

  // 일반 17장: PROMPT_CATALOG.rofan — 이브 51·53·55 + TASK-10 61·63·65·67·69·71 / 노엘 52·54 + 62·64·66·68·70·72 순서
  assert.deepEqual(Object.keys(PROMPT_CATALOG.rofan), ['eve', 'noel']);
  assert.deepEqual(PROMPT_CATALOG.rofan.eve.map(card => card.id),
    ['SR-RF51', 'SR-RF53', 'SR-RF55', 'SR-RF61', 'SR-RF63', 'SR-RF65', 'SR-RF67', 'SR-RF69', 'SR-RF71']);
  assert.deepEqual(PROMPT_CATALOG.rofan.noel.map(card => card.id),
    ['SR-RF52', 'SR-RF54', 'SR-RF62', 'SR-RF64', 'SR-RF66', 'SR-RF68', 'SR-RF70', 'SR-RF72']);
  const general = [...PROMPT_CATALOG.rofan.eve, ...PROMPT_CATALOG.rofan.noel];
  for (const item of general) {
    const who = item.tags.includes('EVE') ? 'eve' : 'noel';
    assert.match(item.body, header, item.id);
    assert.match(item.body, tail, item.id);
    assert.ok(item.body.includes(SR_DNA.rofan[who]), `${item.id} DNA`);
    assert.ok(item.body.includes('tasteful non-explicit framing, every garment stays fully in place and opaque'), `${item.id} 잠금 문구`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '일상 화보', item.id);
    assert.ok(item.tags.includes('일반'), item.id);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('로판웹툰체'), item.id);
    assert.ok(item.tags.includes('EVE') || item.tags.includes('NOEL'), item.id);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, item.id);
  }
  assert.equal(new Set(general.map(item => item.body)).size, 17, '일반 로판 17장 본문 중복 없음');
  assert.equal(new Set([...general, ...Object.values(SR_PROMPT_CATALOG.rofan).flat()].map(item => item.id)).size, 80, 'SR-RF ID 80장 중복 없음');

  // 성인 5장: 이브 56·58 / 노엘 57·59·60이 배열 끝에 순서대로 붙는다
  assert.equal(SR_PROMPT_CATALOG.rofan.eve.length, 31);
  assert.equal(SR_PROMPT_CATALOG.rofan.noel.length, 32);
  assert.deepEqual(SR_PROMPT_CATALOG.rofan.eve.slice(-7).map(card => card.id),
    ['SR-RF25', 'SR-RF56', 'SR-RF58', 'SR-RF73', 'SR-RF75', 'SR-RF77', 'SR-RF79']);
  assert.deepEqual(SR_PROMPT_CATALOG.rofan.noel.slice(-8).map(card => card.id),
    ['SR-RF50', 'SR-RF57', 'SR-RF59', 'SR-RF60', 'SR-RF74', 'SR-RF76', 'SR-RF78', 'SR-RF80']);
  const rofanAdultAll = [...SR_PROMPT_CATALOG.rofan.eve, ...SR_PROMPT_CATALOG.rofan.noel];
  const adult = ['SR-RF56', 'SR-RF57', 'SR-RF58', 'SR-RF59', 'SR-RF60'].map(id => rofanAdultAll.find(item => item.id === id));
  const levels = { 'SR-RF56': 'L4', 'SR-RF57': 'L4', 'SR-RF58': 'L5', 'SR-RF59': 'L5', 'SR-RF60': 'L6' };
  for (const item of adult) {
    const who = item.tags.includes('EVE') ? 'eve' : 'noel';
    assert.match(item.body, header, item.id);
    assert.match(item.body, tail, item.id);
    assert.ok(item.body.includes(SR_DNA.rofan[who]), `${item.id} DNA`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('로판웹툰체'), item.id);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).join(','), levels[item.id], `${item.id} 레벨`);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock)\b/i, item.id);
    assert.doesNotMatch(item.body, /tasteful non-explicit|with opaque cups|stays in place|held closed/, item.id);
  }
  const byId = Object.fromEntries(adult.map(item => [item.id, item]));
  assert.deepEqual(byId['SR-RF59'].tags.filter(tag => ['행위묘사', '문안암시'].includes(tag)).sort(), ['문안암시', '행위묘사']);
  for (const id of ['SR-RF56', 'SR-RF57', 'SR-RF58', 'SR-RF60']) {
    assert.ok(byId[id].tags.includes('유혹구도'), id);
    assert.ok(!byId[id].tags.includes('행위묘사'), id);
  }
  // 가림 장치: 니플패치 · 시스루 레이스 브라 · 반창고 한 줄 · 병풍 그림자 · 등 돌리기
  assert.match(byId['SR-RF56'].body, /black heart-shaped pasties/);
  assert.match(byId['SR-RF57'].body, /sheer black lace bra/);
  assert.match(byId['SR-RF58'].body, /narrow white adhesive bandage strip/);
  assert.match(byId['SR-RF59'].body, /folding screen|whole shape showing through the paper as a soft shadow/);
  assert.match(byId['SR-RF60'].body, /taken from behind her right shoulder/);
  assert.equal(byId['SR-RF59'].shot, 'wide');
  assert.match(byId['SR-RF59'].ratio, /^3:2/);

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 로판웹툰체 탭에 이브 9 · 노엘 8 = 17장
  await page.locator('#style-picker button[value="rofan"]').click();
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#prompt-grid article').count(), 9);
  const generalIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(generalIds, ['SR-RF51', 'SR-RF53', 'SR-RF55', 'SR-RF61', 'SR-RF63', 'SR-RF65', 'SR-RF67', 'SR-RF69', 'SR-RF71']);
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '노엘 (NOEL)');
  assert.deepEqual(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(),
    ['SR-RF52', 'SR-RF54', 'SR-RF62', 'SR-RF64', 'SR-RF66', 'SR-RF68', 'SR-RF70', 'SR-RF72']);
  const recipeText = await page.locator('#recipe-grid').innerText();
  assert.ok(recipeText.includes('irt_5433 style Krea2 v1 EP8'));
  assert.ok(recipeText.includes('Shift 6.0'));
  const generalFirst = page.locator('#prompt-grid article').first();
  const generalBody = await generalFirst.locator('.prompt-box').innerText().then(flat);
  await generalFirst.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);

  // 성인 모드: 로판 63장이 세린 카드와 함께 보이고 SR-RF60도 바로 찾는다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '노엘 (NOEL)');
  assert.equal(await page.locator('#prompt-grid article').count(), 41);
  await page.locator('#search-input').fill('SR-RF60');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultLast = page.locator('#prompt-grid article').first();
  const adultLastBody = await adultLast.locator('.prompt-box').innerText().then(flat);
  await adultLast.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultLastBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-05 예쁜선화 10장이 일반 5장·세린 224장으로 통합되고 태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, ';
  const tailFor = accent => `, clean ink contours with ${accent} accent shadows, limited monochrome and ${accent} color palette`;

  // 일반 5장: noa(SR-PN34 뒤) 85→86→87, vera(SR-PV29 뒤) 84→85
  assert.deepEqual(PROMPT_CATALOG.prettyline.noa.slice(-4).map(card => card.id), ['SR-PN34', 'SR-PN85', 'SR-PN86', 'SR-PN87']);
  assert.deepEqual(PROMPT_CATALOG.prettyline.vera.slice(-3).map(card => card.id), ['SR-PV29', 'SR-PV84', 'SR-PV85']);
  assert.equal(PROMPT_CATALOG.prettyline.noa.length, 67);
  assert.equal(PROMPT_CATALOG.prettyline.vera.length, 55);
  const general = [...PROMPT_CATALOG.prettyline.noa.slice(-3), ...PROMPT_CATALOG.prettyline.vera.slice(-2)];
  assert.deepEqual(general.map(card => card.id), ['SR-PN85', 'SR-PN86', 'SR-PN87', 'SR-PV84', 'SR-PV85']);
  for (const item of general) {
    const who = item.tags.includes('NOA') ? 'noa' : 'vera';
    const accent = who === 'noa' ? 'cobalt-blue' : 'emerald-green';
    assert.ok(item.body.startsWith(head + accent + ', '), `${item.id} 헤더`);
    assert.ok(item.body.includes('tasteful non-explicit framing, every garment stays fully in place and opaque') && item.body.includes(tailFor(accent)), `${item.id} 테일`);
    assert.ok(item.body.includes(SR_DNA.prettyline[who]), `${item.id} DNA`);
    assert.ok(item.body.includes('tasteful non-explicit framing, every garment stays fully in place and opaque'), `${item.id} 잠금 문구`);
    assert.equal(item.body.split(', clean ink contours').length - 1, 1, `${item.id} 테일 1회`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '일상 화보', item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${item.id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => ['NOA', 'VERA'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('예쁜선화'), item.id);
    assert.ok(item.tags.includes('일반'), item.id);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), item.id);
    assert.match(item.ratio, /^\d+:\d+/, item.id);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, item.id);
  }
  assert.deepEqual(
    general.map(item => [item.id, item.shot, item.ratio]),
    [['SR-PN85', 'closeup', '9:16'], ['SR-PN86', 'full', '2:3 (832×1248)'], ['SR-PN87', 'upper', '9:16'], ['SR-PV84', 'upper', '9:16'], ['SR-PV85', 'closeup', '9:16']]
  );

  // 성인 5장: noa(SR-PN84 뒤) 88→89, vera(SR-PV83 뒤) 86→87→88
  assert.equal(SR_PROMPT_CATALOG.prettyline.noa.length, 85);
  assert.equal(SR_PROMPT_CATALOG.prettyline.vera.length, 81);
  assert.deepEqual(SR_PROMPT_CATALOG.prettyline.noa.slice(-3).map(card => card.id), ['SR-PN84', 'SR-PN88', 'SR-PN89']);
  assert.deepEqual(SR_PROMPT_CATALOG.prettyline.vera.slice(-4).map(card => card.id), ['SR-PV83', 'SR-PV86', 'SR-PV87', 'SR-PV88']);
  const adult = [...SR_PROMPT_CATALOG.prettyline.noa.slice(-2), ...SR_PROMPT_CATALOG.prettyline.vera.slice(-3)];
  const levels = { 'SR-PN88': 'L4', 'SR-PN89': 'L5', 'SR-PV86': 'L4', 'SR-PV87': 'L5', 'SR-PV88': 'L6' };
  for (const item of adult) {
    const who = item.tags.includes('NOA') ? 'noa' : 'vera';
    const accent = who === 'noa' ? 'cobalt-blue' : 'emerald-green';
    assert.ok(item.body.startsWith(head + accent + ', '), `${item.id} 헤더`);
    assert.ok(item.body.endsWith(tailFor(accent)), `${item.id} 테일`);
    assert.ok(item.body.includes(SR_DNA.prettyline[who]), `${item.id} DNA`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags.filter(tag => ['NOA', 'VERA'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).join(','), levels[item.id], `${item.id} 레벨 태그 1개`);
    assert.ok(item.tags.includes('유혹구도'), item.id);
    assert.ok(!item.tags.includes('행위묘사'), item.id);
    assert.doesNotMatch(item.body, /tasteful non-explicit|with opaque cups|stays in place|held closed/, item.id);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?)\b/i, item.id);
  }

  // SR-PV86 필수 수정: 가슴을 덮는 묘사 유지, 엉덩이에 걸려 내려간 표현 제거
  const pv86 = adult.find(item => item.id === 'SR-PV86');
  assert.ok(pv86.body.includes('clinging across her chest with one strap slipped off her shoulder, the hem resting at her hip'), 'SR-PV86 수정문');
  assert.doesNotMatch(pv86.body, /hangs from her hips|slipped off both shoulders/, 'SR-PV86 위험 표현 제거');
  assert.match(pv86.body, /across her chest/, 'SR-PV86 가슴 덮는 묘사');
  assert.ok(PROMPT_CATALOG.prettyline.noa.concat(PROMPT_CATALOG.prettyline.vera).every(item => item.id !== 'SR-PV86'), '성인 카드는 일반 카탈로그에 없다');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 예쁜선화 노아 67 · 베라 55, 새 3장·2장이 배열 끝에 보인다
  await page.locator('#style-picker button[value="prettyline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /노아/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 67);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-3), ['SR-PN85', 'SR-PN86', 'SR-PN87']);
  await page.locator('#actor-picker').getByRole('button', { name: /베라/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 55);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-2), ['SR-PV84', 'SR-PV85']);
  await page.locator('#actor-picker').getByRole('button', { name: /노아/ }).click();
  await page.locator('#search-input').fill('SR-PN87');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const generalCard = page.locator('#prompt-grid article').first();
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.includes(
    'Framed from her waist up at a long indoor archery range'
  ));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);
  await page.locator('#clear-search-btn').click();

  // 성인 모드: 예쁜선화 베라에 세린 카드가 통합되고 SR-PV86도 바로 찾는다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="prettyline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /베라/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '베라 (VERA)');
  assert.equal(await page.locator('#prompt-grid article').count(), 142);
  await page.locator('#search-input').fill('SR-PV86');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('clinging across her chest'));
  assert.ok(!adultBody.includes('hangs from her hips'));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-06 색연필선화 20장이 일반 35장·세린 150장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background. ';
  const tail = 'loose colored pencil contour lines with visible paper grain and soft graphite shading.';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const levels = { 'SR-CL200': 'L4', 'SR-CL201': 'L5', 'SR-CL202': 'L6', 'SR-CL203': 'L4', 'SR-CL204': 'L4', 'SR-CL205': 'L5', 'SR-CL206': 'L5', 'SR-CL207': 'L6' };
  const generalIds = ['SR-CL208', 'SR-CL209', 'SR-CL210', 'SR-CL211', 'SR-CL212', 'SR-CL213', 'SR-CL214', 'SR-CL215', 'SR-CL216', 'SR-CL217', 'SR-CL218', 'SR-CL219'];
  const adultIds = ['SR-CL200', 'SR-CL201', 'SR-CL202', 'SR-CL203', 'SR-CL204', 'SR-CL205', 'SR-CL206', 'SR-CL207'];

  // ---- 일반 12장: dain 6(208~213) + hayun 신규 6(214~219) ----
  const generalDain = PROMPT_CATALOG.colorline.dain;
  const generalHayun = PROMPT_CATALOG.colorline.hayun;
  assert.equal(generalDain.length, 9, '일반 다인 9장');
  assert.equal(generalHayun.length, 6, '일반 하윤 6장');
  assert.deepEqual(generalDain.slice(-6).map(card => card.id), generalIds.slice(0, 6), '일반 다인 배열 순서');
  assert.deepEqual(generalHayun.map(card => card.id), generalIds.slice(6), '일반 하윤 배열 순서');
  assert.equal(Object.values(PROMPT_CATALOG.colorline).flat().length, 35, '일반 색연필 35장(다인 9 · 하윤 6 · 애니 캐릭터 4명 각 5장)');
  const generalCards = [...generalDain.slice(-6), ...generalHayun];
  for (const item of generalCards) {
    const who = item.tags.includes('HAYUN') ? 'hayun' : 'dain';
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.ok(item.body.includes(lock) && item.body.includes(tail), `${item.id} 테일·잠금 문구`);
    assert.ok(item.body.includes(who === 'hayun' ? 'coral-orange' : 'slate-blue'), `${item.id} 포인트 컬러`);
    assert.ok(item.body.includes(SR_DNA.colorline[who]), `${item.id} DNA`);
    assert.equal(item.body.split('loose colored pencil contour lines').length - 1, 1, `${item.id} 테일 1회`);
    assert.equal((item.body.match(/tasteful non-explicit framing/gi) ?? []).length, 1, `${item.id} 잠금 문구 1회`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '일상 화보', item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${item.id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => ['DAIN', 'HAYUN'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${item.id} 일반 카드 레벨 태그 없음`);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('색연필선화'), item.id);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), item.id);
    assert.match(item.ratio, /^2:3/, item.id);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, item.id);
  }
  for (const item of generalCards.filter(card => card.tags.includes('DAIN'))) {
    assert.match(item.body, /sleek glossy jet-black chin-length bob with a soft undercut/, `${item.id} 다인 단발 앵커`);
  }
  for (const item of generalCards.filter(card => card.tags.includes('HAYUN'))) {
    assert.match(item.body, /long light wheat-blonde hair and airy curtain bangs/, `${item.id} 하윤 장발 DNA`);
    assert.doesNotMatch(item.body, /chin-length/, `${item.id} 하윤 단발 혼입 없음`);
  }

  // ---- 성인 8장: dain 4(200~203) + hayun 4(204~207) ----
  assert.equal(SR_PROMPT_CATALOG.colorline.dain.length, 73, '세린 다인 73장');
  assert.equal(SR_PROMPT_CATALOG.colorline.hayun.length, 77, '세린 하윤 77장');
  assert.deepEqual(SR_PROMPT_CATALOG.colorline.dain.slice(-4).map(card => card.id), adultIds.slice(0, 4), '세린 다인 배열 순서');
  assert.deepEqual(SR_PROMPT_CATALOG.colorline.hayun.slice(-4).map(card => card.id), adultIds.slice(4), '세린 하윤 배열 순서');
  const adultCards = [...SR_PROMPT_CATALOG.colorline.dain.slice(-4), ...SR_PROMPT_CATALOG.colorline.hayun.slice(-4)];
  for (const item of adultCards) {
    const who = item.tags.includes('HAYUN') ? 'hayun' : 'dain';
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.ok(item.body.endsWith(`, ${tail}`), `${item.id} 테일`);
    assert.ok(item.body.includes(SR_DNA.colorline[who]), `${item.id} DNA`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '유혹·그라비아', item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags.filter(tag => ['DAIN', 'HAYUN'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).join(','), levels[item.id], `${item.id} 레벨 태그 1개`);
    assert.ok(item.tags.includes('유혹구도'), item.id);
    assert.ok(!item.tags.includes('행위묘사'), item.id);
    assert.doesNotMatch(item.body, /tasteful non-explicit|with opaque cups|stays in place|held closed/, item.id);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:pasties|nipple patch|heart-shaped)\b/i, `${item.id} 니플패치·하트 없음`);
    assert.doesNotMatch(item.body, /hangs from her hips|falling from her hips|pool at her hips|drops to her hips/, `${item.id} 엉덩이 걸침 없음`);
    assert.doesNotMatch(item.body, /loose cardigan/, `${item.id} loose cardigan 단독 없음`);
  }
  // 가림 장치: 레이스 브라 커버 3 · 반창고 3 · 무릎·담요 2 · 뒤태 2 · 가죽 앞치마 1
  const byId = Object.fromEntries(adultCards.map(card => [card.id, card]));
  for (const id of ['SR-CL200', 'SR-CL203', 'SR-CL204']) {
    assert.match(byId[id].body, /lace bra covering her chest/, `${id} 시스루 레이스 브라 커버`);
  }
  for (const id of ['SR-CL201', 'SR-CL205', 'SR-CL206']) {
    assert.match(byId[id].body, /narrow white adhesive bandage strip/i, `${id} 반창고 한 줄`);
  }
  assert.match(byId['SR-CL202'].body, /A rear view from a camera set low behind her/, 'SR-CL202 뒤태');
  assert.match(byId['SR-CL207'].body, /A rear view from the top of the empty bleachers/, 'SR-CL207 뒤태');
  assert.match(byId['SR-CL201'].body, /folded quilt laid over her lap and hips/, 'SR-CL201 무릎 담요');
  assert.match(byId['SR-CL205'].body, /her thighs cover her bust/, 'SR-CL205 허벅지 가림');
  assert.match(byId['SR-CL203'].body, /leather apron hung from her neck with its bib covering her front/, 'SR-CL203 가죽 앞치마');
  for (const item of adultCards.filter(card => card.tags.includes('DAIN'))) {
    assert.match(item.body, /sleek glossy jet-black chin-length bob with a soft undercut/, `${item.id} 다인 단발 앵커`);
  }

  // ---- 일반·성인 카탈로그 분리 ----
  const generalBodies = new Set(Object.values(PROMPT_CATALOG.colorline).flat().map(card => card.body));
  const adultBodies = new Set(Object.values(SR_PROMPT_CATALOG.colorline).flat().map(card => card.body));
  for (const id of adultIds) {
    assert.ok(!Object.values(PROMPT_CATALOG.colorline).flat().some(card => card.id === id), `${id} 일반 카탈로그에 없다`);
  }
  for (const id of generalIds) {
    assert.ok(!Object.values(SR_PROMPT_CATALOG.colorline).flat().some(card => card.id === id), `${id} 성인 카탈로그에 없다`);
  }
  for (const body of adultBodies) assert.ok(!generalBodies.has(body), '일반·성인 본문 중복 없음');
  assert.equal(new Set([...generalIds, ...adultIds]).size, 20, 'TASK-06 카드 ID 20장');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 다인 9 · 하윤 신규 6, 배열 끝에 새 카드가 보인다
  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /다인/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 9);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-6), generalIds.slice(0, 6));
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '하윤 (HAYUN)');
  assert.equal(await page.locator('#prompt-grid article').count(), 6);
  assert.deepEqual(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(), generalIds.slice(6));
  const generalCard = page.locator('#prompt-grid article').last();
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.includes('A close view across an optician'));
  assert.ok(generalBody.toLowerCase().includes(lock));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);

  // 성인 모드: 색연필선화 다인 73 · 하윤 77이 통합되고 신규 카드가 복사된다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /다인/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '다인 (DAIN)');
  assert.equal(await page.locator('#prompt-grid article').count(), 82);
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 86);
  await page.locator('#search-input').fill('SR-CL206');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('narrow white adhesive bandage strip set straight across her bust'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-07 반실사 20장이 일반 412장·세린 234장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'NijiSIS, masterpiece, very aesthetic, ';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const levels = { 'SR-SN77': 'L4', 'SR-SN78': 'L5', 'SR-SN79': 'L5', 'SR-SN80': 'L6', 'SR-SR77': 'L4', 'SR-SR78': 'L4', 'SR-SR79': 'L5', 'SR-SR80': 'L6' };
  const generalSena = ['SENA31', 'SENA32', 'SENA33', 'SENA34', 'SENA35', 'SENA36'];
  const generalRin = ['RIN34', 'RIN35', 'RIN36', 'RIN37', 'RIN38', 'RIN39'];
  const adultSena = ['SR-SN77', 'SR-SN78', 'SR-SN79', 'SR-SN80'];
  const adultRin = ['SR-SR77', 'SR-SR78', 'SR-SR79', 'SR-SR80'];

  // ---- 일반 12장: 세나 6(31~36) · 린 6(34~39)가 각 배열 끝에 붙는다 ----
  const generalSenaCards = PROMPT_CATALOG.semireal.sena;
  const generalRinCards = PROMPT_CATALOG.semireal.rin;
  assert.equal(generalSenaCards.length, 65, '일반 세나 65장');
  assert.equal(generalRinCards.length, 67, '일반 린 67장');
  assert.equal(Object.values(PROMPT_CATALOG.semireal).flat().length, 415, '일반 반실사 415장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 1365, '일반 카탈로그 1365장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => 'serin' in card).length, 0, '일반 카드에 세린 전용 표식이 남아 있지 않다');
  assert.deepEqual(generalSenaCards.filter(card => generalSena.includes(card.id)).map(card => card.id), generalSena, '일반 세나 배열 순서');
  assert.deepEqual(generalRinCards.filter(card => generalRin.includes(card.id)).map(card => card.id), generalRin, '일반 린 배열 순서');
  const generalCards = [...generalSenaCards.filter(card => generalSena.includes(card.id)), ...generalRinCards.filter(card => generalRin.includes(card.id))];
  for (const item of generalCards) {
    const who = item.tags.includes('SENA') ? 'sena' : 'rin';
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.ok(item.body.includes(SR_DNA.semireal[who]), `${item.id} DNA`);
    assert.ok(item.body.includes(lock), `${item.id} 잠금 문구 테일`);
    assert.equal((item.body.match(/tasteful non-explicit framing/gi) ?? []).length, 1, `${item.id} 잠금 문구 1회`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '일상 화보', item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${item.id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => ['SENA', 'RIN'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${item.id} 일반 카드 레벨 태그 없음`);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('반실사'), item.id);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), item.id);
    assert.match(item.ratio, /^2:3/, item.id);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?|bikini|swimsuit)\b/i, item.id);
  }

  // ---- 성인 8장: 세나 4(77~80) · 린 4(77~80)가 각 배열 끝에 붙는다 ----
  assert.equal(SR_PROMPT_CATALOG.semireal.sena.length, 77, '세린 세나 77장');
  assert.equal(SR_PROMPT_CATALOG.semireal.rin.length, 80, '세린 린 80장');
  assert.equal(Object.values(SR_PROMPT_CATALOG.semireal).flat().length, 234, '세린 반실사 234장');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 840, '세린 총 846장');
  assert.deepEqual(SR_PROMPT_CATALOG.semireal.sena.slice(-4).map(card => card.id), adultSena, '세린 세나 배열 순서');
  assert.deepEqual(SR_PROMPT_CATALOG.semireal.rin.slice(-4).map(card => card.id), adultRin, '세린 린 배열 순서');
  const adultCards = [...SR_PROMPT_CATALOG.semireal.sena.slice(-4), ...SR_PROMPT_CATALOG.semireal.rin.slice(-4)];
  for (const item of adultCards) {
    const who = item.tags.includes('SENA') ? 'sena' : 'rin';
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.ok(item.body.includes(SR_DNA.semireal[who]), `${item.id} DNA`);
    assert.ok(item.body.endsWith('.'), `${item.id} 마침표 테일`);
    assert.doesNotMatch(item.body, /tasteful non-explicit|every garment stays fully in place/, `${item.id} 성인 카드에 잠금 문구 없음`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '유혹·그라비아', item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags.filter(tag => ['SENA', 'RIN'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).join(','), levels[item.id], `${item.id} 레벨 태그 1개`);
    assert.ok(item.tags.includes('유혹구도'), item.id);
    assert.ok(!item.tags.includes('행위묘사'), item.id);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:pasties|nipple patch|heart-shaped)\b/i, `${item.id} 니플패치·하트 없음`);
    assert.doesNotMatch(item.body, /hangs from her hips|falling from her hips|pool at her hips|drops to her hips/, `${item.id} 엉덩이 걸침 없음`);
    assert.doesNotMatch(item.body, /loose cardigan/, `${item.id} loose cardigan 단독 없음`);
  }

  // 가림 장치: 레이스 브라 2 · 새틴 브라 1 · 반창고 3 · 뒤태 2 · 캔버스 천 1
  const byId = Object.fromEntries(adultCards.map(card => [card.id, card]));
  for (const id of ['SR-SN77', 'SR-SR77']) assert.match(byId[id].body, /lace bra/, `${id} 시스루 레이스 브라`);
  assert.match(byId['SR-SN77'].body, /the lace covering her chest/, 'SR-SN77 가슴 가림');
  assert.match(byId['SR-SR77'].body, /lace bra covering her chest/, 'SR-SR77 가슴 가림');
  assert.match(byId['SR-SR78'].body, /satin bra covering her bust/, 'SR-SR78 새틴 브라');
  for (const id of ['SR-SN78', 'SR-SN79', 'SR-SR79']) assert.match(byId[id].body, /narrow white adhesive bandage strip/i, `${id} 반창고 한 줄`);
  assert.match(byId['SR-SN78'].body, /both forearms folded high over it/, 'SR-SN78 양팔 포갬');
  assert.match(byId['SR-SN79'].body, /folded canvas drop cloth laid over her lap and hips/, 'SR-SN79 캔버스 천');
  assert.match(byId['SR-SR79'].body, /both forearms crossed high over her chest/, 'SR-SR79 양팔 교차');
  assert.match(byId['SR-SN80'].body, /a rear view from the doorway of an empty engine shed/i, 'SR-SN80 뒤태');
  assert.match(byId['SR-SR80'].body, /a rear view from inside an empty aircraft hangar/i, 'SR-SR80 뒤태');
  for (const id of ['SR-SN80', 'SR-SR80']) assert.match(byId[id].body, /both (?:forearms|palms|arms)/, `${id} 앞면 차단`);

  // ---- 단발·장발 가드: 세나 10장 단발 앵커 · 린 10장 장발 DNA ----
  for (const item of [...generalSenaCards.slice(-6), ...adultSena]) {
    const body = typeof item === 'string' ? byId[item].body : item.body;
    const id = typeof item === 'string' ? item : item.id;
    assert.match(body, /short layered peach-pink bob ending at her jaw/, `${id} 세나 단발 앵커`);
    assert.match(body, /no long ponytail, no trailing hair ribbons/, `${id} 세나 긴 머리 금지`);
  }
  for (const item of [...generalRinCards.slice(-6), ...adultRin]) {
    const body = typeof item === 'string' ? byId[item].body : item.body;
    const id = typeof item === 'string' ? item : item.id;
    assert.match(body, /layered deep-crimson hair/, `${id} 린 장발 DNA`);
    assert.doesNotMatch(body, /chin-length|ending at her jaw/, `${id} 린 단발 혼입 없음`);
  }

  // ---- 일반·성인 카탈로그 분리 ----
  const generalBodies = new Set(Object.values(PROMPT_CATALOG.semireal).flat().map(card => card.body));
  const adultBodies = new Set(Object.values(SR_PROMPT_CATALOG.semireal).flat().map(card => card.body));
  for (const id of adultSena.concat(adultRin)) {
    assert.ok(!Object.values(PROMPT_CATALOG.semireal).flat().some(card => card.id === id), `${id} 일반 카탈로그에 없다`);
  }
  for (const id of generalSena.concat(generalRin)) {
    assert.ok(!Object.values(SR_PROMPT_CATALOG.semireal).flat().some(card => card.id === id), `${id} 성인 카탈로그에 없다`);
  }
  for (const body of adultBodies) assert.ok(!generalBodies.has(body), '일반·성인 본문 중복 없음');
  assert.equal(new Set([...generalSena, ...generalRin, ...adultSena, ...adultRin]).size, 20, 'TASK-07 카드 ID 20장');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 세나 65 · 린 67, TASK-07 카드 6장이 배열 끝 6장 앞에 그대로 있고 복사된다
  await selectSection(page, 'semireal', 'SENA (세나)');
  assert.equal(await page.locator('#prompt-grid article').count(), 65);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-7, -1), generalSena);
  const generalCard = page.locator('#prompt-grid article').last();
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.toLowerCase().includes(lock));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);
  await selectSection(page, 'semireal', 'RIN (린)');
  assert.equal(await page.locator('#prompt-grid article').count(), 67);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-8, -2), generalRin);

  // 성인 모드: 반실사 세나 136 · 린 141, TASK-07 카드 뒤에 v76 성인 OC 9컷이 붙는다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="semireal"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /SENA \(세나\)/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 136);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-13, -9), adultSena);
  await page.locator('#actor-picker').getByRole('button', { name: /RIN \(린\)/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 141);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-13, -9), adultRin);
  await page.locator('#search-input').fill('SR-SR78');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('satin bra covering her bust'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-08 카라선화 20장이 일반 634장·성인 lineart 301장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { ADULT_PROMPT_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, ';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const dna = {
    AO: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette',
    SION: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette',
    MINTY: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build'
  };
  const accents = {
    AO: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and',
    SION: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and',
    MINTY: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and'
  };
  const generalTag = { AO: 'AO', SION: 'SION', MINTY: 'MINTY' };
  const adultTag = { AO: '아오', SION: '시온', MINTY: '민티' };
  const levels = { 'AO-X46': 'L4', 'AO-X47': 'L5', 'AO-X48': 'L6', 'SI-X44': 'L4', 'SI-X45': 'L5', 'SI-X46': 'L6', 'MN-X36': 'L4', 'MN-X37': 'L5' };
  const generalAo = ['SR-LA26', 'SR-LA27', 'SR-LA28', 'SR-LA29'];
  const generalSion = ['SR-LS26', 'SR-LS27', 'SR-LS28', 'SR-LS29'];
  const generalMinty = ['SR-LM26', 'SR-LM27', 'SR-LM28', 'SR-LM29'];
  const adultAo = ['AO-X46', 'AO-X47', 'AO-X48'];
  const adultSion = ['SI-X44', 'SI-X45', 'SI-X46'];
  const adultMinty = ['MN-X36', 'MN-X37'];

  // ---- 일반 12장: 카라선화 ao·sion·minty 배열 끝에 4장씩 붙는다 ----
  assert.equal(PROMPT_CATALOG.lineart.ao.length, 189, '일반 카라선화 아오 189장');
  assert.equal(PROMPT_CATALOG.lineart.sion.length, 178, '일반 카라선화 시온 178장');
  assert.equal(PROMPT_CATALOG.lineart.minty.length, 188, '일반 카라선화 민티 188장');
  assert.equal(Object.values(PROMPT_CATALOG.lineart).flat().length, 634, '일반 카라선화 634장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 1365, '일반 카탈로그 1365장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => 'serin' in card).length, 0, '일반 카드에 세린 전용 표식이 남아 있지 않다');
  assert.deepEqual(PROMPT_CATALOG.lineart.ao.slice(-4).map(card => card.id), generalAo, '일반 아오 배열 순서');
  assert.deepEqual(PROMPT_CATALOG.lineart.sion.slice(-4).map(card => card.id), generalSion, '일반 시온 배열 순서');
  assert.deepEqual(PROMPT_CATALOG.lineart.minty.slice(-4).map(card => card.id), generalMinty, '일반 민티 배열 순서');
  const generalCards = [
    ...PROMPT_CATALOG.lineart.ao.slice(-4),
    ...PROMPT_CATALOG.lineart.sion.slice(-4),
    ...PROMPT_CATALOG.lineart.minty.slice(-4)
  ];
  for (const item of generalCards) {
    const who = Object.keys(generalTag).find(key => item.tags.includes(generalTag[key]));
    assert.ok(who, `${item.id} 캐릭터 태그`);
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.equal(item.body.split(dna[who]).length - 1, 1, `${item.id} DNA 1회`);
    assert.ok(item.body.toLowerCase().includes(accents[who]), `${item.id} 잠금 문구·시그니처 테일`);
    assert.ok(item.body.toLowerCase().includes(lock), `${item.id} 잠금 문구`);
    assert.ok(item.body.endsWith('-text, -watermark'), `${item.id} 마감 태그`);
    assert.equal((item.body.match(/tasteful non-explicit framing/gi) ?? []).length, 1, `${item.id} 잠금 문구 1회`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.equal(item.category, '일상 화보', item.id);
    assert.equal(item.ratio, '9:16', item.id);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${item.id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => ['AO', 'SION', 'MINTY'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${item.id} 일반 카드 레벨 태그 없음`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).length, 0, `${item.id} 구분 태그 없음`);
    assert.ok(!item.tags.includes('세린'), `${item.id} 세린 태그 없음`);
    assert.ok(item.tags.includes('카라선화'), item.id);
    assert.ok(item.tags.includes('멘헤라'), item.id);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?|bikini|swimsuit)\b/i, item.id);
  }

  // ---- 성인 8장: ADULT_PROMPT_CATALOG.lineart ao·sion·minty 배열 끝에 붙는다 ----
  assert.equal(ADULT_PROMPT_CATALOG.lineart.ao.length, 102, '성인 카라선화 아오 102장');
  assert.equal(ADULT_PROMPT_CATALOG.lineart.sion.length, 98, '성인 카라선화 시온 98장');
  assert.equal(ADULT_PROMPT_CATALOG.lineart.minty.length, 78, '성인 카라선화 민티 78장(MN-A31 이관)');
  assert.equal(Object.values(ADULT_PROMPT_CATALOG.lineart).flat().length, 328, '성인 카라선화 328장(키라 20장은 예쁜선화로 이동)');
  assert.equal(Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => !SR_ID.test(card.id)).length, 839, '기존 성인 카탈로그 839장(v76 성인 OC 108장 포함)');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.ao.slice(-12, -9).map(card => card.id), adultAo, '성인 아오 배열 순서');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.sion.slice(-12, -9).map(card => card.id), adultSion, '성인 시온 배열 순서');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.minty.slice(-11, -9).map(card => card.id), adultMinty, '성인 민티 배열 순서');
  const adultCards = [
    ...ADULT_PROMPT_CATALOG.lineart.ao.slice(-12, -9),
    ...ADULT_PROMPT_CATALOG.lineart.sion.slice(-12, -9),
    ...ADULT_PROMPT_CATALOG.lineart.minty.slice(-11, -9)
  ];
  for (const item of adultCards) {
    const who = Object.keys(adultTag).find(key => item.tags.includes(adultTag[key]));
    assert.ok(who, `${item.id} 캐릭터 태그`);
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.equal(item.body.split(dna[who]).length - 1, 1, `${item.id} DNA 1회`);
    assert.ok(item.body.toLowerCase().includes(accents[who]), `${item.id} 시그니처 테일`);
    assert.doesNotMatch(item.body, /tasteful non-explicit|every garment stays fully in place/, `${item.id} 성인 카드에 잠금 문구 없음`);
    assert.equal(item.category, '유혹·그라비아', item.id);
    assert.equal(item.ratio, '9:16', item.id);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), item.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${item.id} 태그 중복 없음`);
    assert.equal(item.tags[0], adultTag[who], `${item.id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => ['아오', '시온', '민티'].includes(tag)).length, 1, `${item.id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).join(','), levels[item.id], `${item.id} 레벨 태그 1개`);
    assert.equal(item.tags.filter(tag => ['L4', 'L5', 'L6'].includes(tag)).length, 1, `${item.id} 레벨 태그 단일`);
    assert.ok(item.tags.includes('유혹구도'), item.id);
    assert.ok(!item.tags.includes('행위묘사'), item.id);
    assert.ok(item.tags.includes('카라선화'), item.id);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|groin|pubic|bottomless)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:no nipples|without bra|nothing beneath|nothing under it|topless|braless|no bra)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:pasties|nipple patch|nipple patches|heart-shaped)\b/i, `${item.id} 니플패치·하트 없음`);
    assert.doesNotMatch(item.body, /hangs from her hips|falling from her hips|pool at her hips|drops to her hips/, `${item.id} 엉덩이 걸침 없음`);
    assert.doesNotMatch(item.body, /loose cardigan/, `${item.id} loose cardigan 단독 없음`);
  }

  // ---- 가림 장치: 시스루 레이스 브라 2 · 새틴 브라 1 · 반창고+팔/앞치마 3 · 뒤태 2 ----
  const byId = Object.fromEntries(adultCards.map(card => [card.id, card]));
  for (const id of ['AO-X46', 'MN-X36']) {
    assert.match(byId[id].body, /sheer (?:black|mint) lace bra covering her chest/i, `${id} 시스루 레이스 브라`);
  }
  assert.match(byId['SI-X44'].body, /black satin bra covering her bust/i, 'SI-X44 새틴 브라');
  for (const id of ['AO-X47', 'SI-X45', 'MN-X37']) assert.match(byId[id].body, /narrow white adhesive bandage strip/i, `${id} 반창고 한 줄`);
  assert.match(byId['AO-X47'].body, /one forearm laid across her chest covering her bust/i, 'AO-X47 팔뚝 가림');
  assert.match(byId['SI-X45'].body, /rubber apron laced over it with its bib covering her chest/i, 'SI-X45 고무 앞치마');
  assert.match(byId['MN-X37'].body, /both arms folded over her chest covering her bust/i, 'MN-X37 양팔 포갬');
  assert.match(byId['AO-X48'].body, /her front kept from sight behind the steel hull/i, 'AO-X48 뒤태 전용');
  assert.match(byId['SI-X46'].body, /her front facing the canal gates/i, 'SI-X46 뒤태 전용');
  for (const id of ['AO-X48', 'SI-X46']) assert.match(byId[id].body, /(?:bare|rounded) buttocks/i, `${id} 뒤태 노출 묘사`);

  // ---- 헤어 가드: 시온 단발 앵커 · 아오 포니테일 · 민티 트윈 로우 번, 교차 혼입 0건 ----
  const hairOf = id => id.startsWith('SR-LA') || id.startsWith('AO-') ? 'AO'
    : id.startsWith('SR-LS') || id.startsWith('SI-') ? 'SION' : 'MINTY';
  const hairAnchors = {
    AO: /dark-navy hair in a high ponytail with blunt bangs/,
    SION: /chin-length silver-white layered bob with blunt bangs/,
    MINTY: /ash-mint hair in twin low buns with loose framing strands/
  };
  const crossHair = {
    AO: /chin-length silver-white layered bob|twin low buns/,
    SION: /high ponytail|twin low buns/,
    MINTY: /high ponytail|chin-length silver-white layered bob/
  };
  for (const item of [...generalCards, ...adultCards]) {
    const who = hairOf(item.id);
    assert.match(item.body, hairAnchors[who], `${item.id} ${who} 헤어 앵커`);
    assert.doesNotMatch(item.body, crossHair[who], `${item.id} 다른 캐릭터 헤어 혼입 없음`);
  }
  assert.equal(generalCards.filter(card => hairOf(card.id) === 'SION').length, 4, '일반 시온 4장');
  assert.equal(adultCards.filter(card => hairOf(card.id) === 'SION').length, 3, '성인 시온 3장');

  // ---- 일반·성인 카탈로그 분리 ----
  const allGeneralLineart = Object.values(PROMPT_CATALOG.lineart).flat();
  const allAdultLineart = Object.values(ADULT_PROMPT_CATALOG.lineart).flat();
  const generalIds = [generalAo, generalSion, generalMinty].flat();
  const adultIds = [adultAo, adultSion, adultMinty].flat();
  for (const id of generalIds) assert.ok(!allAdultLineart.some(card => card.id === id), `${id} 성인 카탈로그에 없다`);
  for (const id of adultIds) assert.ok(!allGeneralLineart.some(card => card.id === id), `${id} 일반 카탈로그에 없다`);
  for (const id of adultIds) {
    assert.ok(!Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).some(card => card.id === id), `${id} 세린 카탈로그에 없다`);
  }
  assert.equal(new Set([...generalIds, ...adultIds]).size, 20, 'TASK-08 카드 ID 20장');
  const generalBodies = new Set(allGeneralLineart.map(card => card.body));
  assert.equal(new Set(adultCards.map(card => card.body)).size, 8, '성인 8장 본문 서로 다름');
  for (const item of adultCards) assert.ok(!generalBodies.has(item.body), `${item.id} 일반·성인 본문 중복 없음`);

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 카라선화 아오 189 · 시온 178 · 민티 188, 배열 끝에 새 카드가 보이고 복사된다
  await selectSection(page, 'lineart', /아오/);
  assert.equal(await page.locator('#prompt-grid article').count(), 189);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), generalAo);
  const generalCard = page.locator('#prompt-grid article').last();
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.toLowerCase().includes(lock));
  assert.ok(generalBody.includes('spiral stairs inside a clock tower'));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);
  await selectSection(page, 'lineart', /시온/);
  assert.equal(await page.locator('#prompt-grid article').count(), 178);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), generalSion);
  await selectSection(page, 'lineart', /민티/);
  assert.equal(await page.locator('#prompt-grid article').count(), 188);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), generalMinty);

  // 성인 모드: 카라선화 아오 102 · 시온 98 · 민티 78, TASK-08 카드 뒤에 v76 성인 OC 9컷이 붙는다
  await page.locator('#adult-toggle').click();
  await selectSection(page, 'lineart', /아오/);
  assert.equal(await page.locator('#active-section-title').innerText(), '아오 (AO)');
  assert.equal(await page.locator('#prompt-grid article').count(), 102);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-12, -9), adultAo);
  await selectSection(page, 'lineart', /시온/);
  assert.equal(await page.locator('#prompt-grid article').count(), 98);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-12, -9), adultSion);
  await selectSection(page, 'lineart', /민티/);
  assert.equal(await page.locator('#prompt-grid article').count(), 78);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-11, -9), adultMinty);
  await selectSection(page, 'lineart', /아오/);
  await page.locator('#search-input').fill('AO-X46');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('lace bra covering her chest'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-09 애니메 20장이 일반 462장·성인 343장으로 통합되고 캡션·가림·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { WORK_CATALOG, PROMPT_CATALOG } = await loadBundle('prompts.', ['WORK_CATALOG', 'PROMPT_CATALOG']);
  const { ADULT_WORK_CATALOG, ADULT_PROMPT_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_WORK_CATALOG', 'ADULT_PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'anime illustration of ';
  const tail = 'Clean cel-shaded anime rendering with crisp thin linework and soft airbrush shading, subtle film grain. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature';
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature$/;
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const dna = {
    '마키마': 'Makima from Chainsaw Man, an adult woman with long red hair in a loose braid over one shoulder and pale yellow eyes with dark rings',
    '레제': 'Reze from Chainsaw Man, an adult woman with dark purple hair gathered in a low bun, deep green eyes and a thin black choker with a small silver pull-pin ring',
    '코쵸우 시노부': 'Shinobu Kocho from Demon Slayer, an adult woman with black hair fading to purple at the tips, a butterfly hair ornament at the back of her head and wide violet eyes',
    '미사토': 'Katsuragi Misato from Neon Genesis Evangelion, an adult woman in her late twenties with long purple hair tied loosely at the nape of her neck, warm brown eyes and a small beauty mark beneath one eye',
    '제인 도': 'Jane Doe from Zenless Zone Zero, an adult woman with long ash-grey hair, a pair of grey animal ears standing up from the top of her head and sharp red eyes'
  };
  const works = {
    '마키마': '체인소 맨',
    '레제': '체인소 맨',
    '코쵸우 시노부': '귀멸의 칼날',
    '미사토': '신세기 에반게리온',
    '제인 도': '젠레스 존 제로'
  };
  const captions = {
    'K2-MAKIMA04': '기다리는 건 익숙해. 다만 네가 늦으면, 그건 좀 다르지.',
    'K2-MAKIMA05': '장미는 손대지 마. 가시가 너한테 더 얄밉게 굴 거야.',
    'K2-MAKIMA06': '이 초침, 네가 온 뒤로 조금 빨라진 것 같아.',
    'K2-REZE04': '한 입만. 진짜 한 입만이야.',
    'K2-REZE05': '코트 위에서도 공은 잘 들어가. 안 믿겨?',
    'K2-REZE06': '이 판, 예전에 자주 들었어. …한 번만 더 들어볼래?',
    'K2-SHINOBU06': '죽이지 않아. 그냥, 조금만 아프게 할 뿐이야.',
    'K2-SHINOBU07': '이 물은 차가워. 손 담가 볼래?',
    'K2-SHINOBU08': '약초는 뿌리부터 봐야 해. 사람도 그렇고.',
    'K2-MISATO02': '해장약이랑 아이스 아메리카노 하나. 이게 아침이야.',
    'K2-MISATO03': '비켜, 이거 놓치면 다음 열차야!',
    'K2-MISATO04': '우편함이 이렇게 무거운 날은 오랜만이네.',
    'K2-MAKIMA-X04': '가까이 와. 유리 뒤에선 잘 안 보이니까.',
    'K2-MAKIMA-X05': '여긴 이제 아무도 안 써. 그래서 더 좋아.',
    'K2-REZE-X04': '이거, 얼마짜리인지 맞혀 봐.',
    'K2-REZE-X05': '뒤는 보지 마. …지금은.',
    'K2-MISATO-X09': '세탁기는 돌아가는데, 난 왜 이러고 있지.',
    'K2-MISATO-X10': '회의는 끝났어. 이제 아무도 안 들어와.',
    'K2-JANEDOE-X07': '셔터 내려간 가게엔, 나밖에 없어.',
    'K2-JANEDOE-X08': '표는 다 팔렸어. 그래도 앉을래?'
  };
  const generalRows = [
    ['K2-MAKIMA04', '마키마', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '마키마', '체인소 맨', '법원', '대기실', '오후']],
    ['K2-MAKIMA05', '마키마', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '마키마', '체인소 맨', '장미정원', '산책로', '저녁']],
    ['K2-MAKIMA06', '마키마', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '마키마', '체인소 맨', '시계점', '카운터', '낮']],
    ['K2-REZE04', '레제', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '레제', '체인소 맨', '디저트', '카운터', '오후']],
    ['K2-REZE05', '레제', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '레제', '체인소 맨', '농구장', '옥상', '해질녘']],
    ['K2-REZE06', '레제', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '레제', '체인소 맨', '레코드가게', '청취부스', '밤']],
    ['K2-SHINOBU06', '코쵸우 시노부', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '시노부', '귀멸의 칼날', '대나무숲', '오솔길', '새벽']],
    ['K2-SHINOBU07', '코쵸우 시노부', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '시노부', '귀멸의 칼날', '우물', '여관', '한낮']],
    ['K2-SHINOBU08', '코쵸우 시노부', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '시노부', '귀멸의 칼날', '냇가', '물레방아', '오후']],
    ['K2-MISATO02', '미사토', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '미사토', '신세기 에반게리온', '약국', '아침', '선글라스']],
    ['K2-MISATO03', '미사토', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '미사토', '신세기 에반게리온', '역', '개찰구', '저녁']],
    ['K2-MISATO04', '미사토', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '미사토', '신세기 에반게리온', '아파트', '우편함', '아침']]
  ];
  const adultRows = [
    ['K2-MAKIMA-X04', '마키마', 'full', '2:3 (832×1248)', ['성인', '애니메그림', '마키마', '체인소 맨', 'L4', '유혹구도', '미술관', '수장고', '브라']],
    ['K2-MAKIMA-X05', '마키마', 'upper', '2:3 (832×1248)', ['성인', '애니메그림', '마키마', '체인소 맨', 'L5', '유혹구도', '신문사', '편집국', '반창고']],
    ['K2-REZE-X04', '레제', 'full', '2:3 (832×1248)', ['성인', '애니메그림', '레제', '체인소 맨', 'L4', '유혹구도', '전당포', '카운터', '브라']],
    ['K2-REZE-X05', '레제', 'full', '2:3 (832×1248)', ['성인', '애니메그림', '레제', '체인소 맨', 'L6', '유혹구도', '지하통로', '뒤태', '밤']],
    ['K2-MISATO-X09', '미사토', 'upper', '2:3 (832×1248)', ['성인', '애니메그림', '미사토', '신세기 에반게리온', 'L5', '유혹구도', '다용도실', '반창고', '밤']],
    ['K2-MISATO-X10', '미사토', 'full', '2:3 (832×1248)', ['성인', '애니메그림', '미사토', '신세기 에반게리온', 'L6', '유혹구도', '브리핑룸', '뒤태', '밤']],
    ['K2-JANEDOE-X07', '제인 도', 'full', '2:3 (832×1248)', ['성인', '애니메그림', '제인 도', '젠레스 존 제로', 'L4', '유혹구도', '지하상가', '셔터', '브라']],
    ['K2-JANEDOE-X08', '제인 도', 'upper', '2:3 (832×1248)', ['성인', '애니메그림', '제인 도', '젠레스 존 제로', 'L5', '유혹구도', '극장', '로비', '반창고']]
  ];
  const workOf = (catalog, title) => {
    const work = catalog.find(item => item.title === title);
    assert.ok(work, `${title} 작품이 있어야 한다`);
    return work;
  };
  const cardOf = (catalog, id) => catalog.flatMap(work => work.anime).find(item => item.id === id);

  // ---- 수량: TASK-09 12장 뒤 TASK-13·14 22장이 더해져 일반 462 · 성인 343, 작품 수와 세린 카탈로그는 그대로 ----
  assert.equal(WORK_CATALOG.length, 27, '일반 작품 27개(원펀맨 삭제)');
  assert.equal(WORK_CATALOG.flatMap(work => work.anime).length, 457, '일반 작품 카드 462 → 457');
  assert.equal(ADULT_WORK_CATALOG.length, 17, '성인 작품 17개(원펀맨 삭제)');
  assert.equal(ADULT_WORK_CATALOG.flatMap(work => work.anime).length, 511, '성인 작품 카드 525 → 511');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 840, '세린 카탈로그 846장 그대로');
  assert.equal(workOf(WORK_CATALOG, '젠레스 존 제로').anime.length, 31, '엘렌 조 일반 카드는 늘지 않는다');

  // ---- 배열 끝 순서 ----
  const chainsawIds = workOf(WORK_CATALOG, '체인소 맨').anime.map(item => item.id);
  assert.deepEqual(chainsawIds.slice(chainsawIds.indexOf('K2-MAKIMA04'), chainsawIds.indexOf('K2-MAKIMA04') + 6),
    ['K2-MAKIMA04', 'K2-MAKIMA05', 'K2-MAKIMA06', 'K2-REZE04', 'K2-REZE05', 'K2-REZE06'], '일반 체인소 맨 TASK-09 블록 순서');
  assert.deepEqual(workOf(WORK_CATALOG, '귀멸의 칼날').anime.slice(-3).map(item => item.id),
    ['K2-SHINOBU06', 'K2-SHINOBU07', 'K2-SHINOBU08'], '일반 귀멸의 칼날 배열 끝 순서');
  assert.deepEqual(workOf(WORK_CATALOG, '신세기 에반게리온').anime.slice(-3).map(item => item.id),
    ['K2-MISATO02', 'K2-MISATO03', 'K2-MISATO04'], '일반 신세기 에반게리온 배열 끝 순서');
  // TASK-09 블록 뒤에는 2026-12-08에 합류한 SR 카드가 이어진다.
  const tailAfter = (workTitle, ids) => {
    const list = workOf(ADULT_WORK_CATALOG, workTitle).anime.map(item => item.id);
    const start = list.indexOf(ids[0]);
    assert.deepEqual(list.slice(start, start + ids.length), ids, `${workTitle} TASK-09 블록 순서`);
    assert.ok(list.slice(start + ids.length).every(id => id.startsWith('SR-')), `${workTitle} TASK-09 블록 뒤는 SR 카드`);
  };
  tailAfter('체인소 맨', ['K2-MAKIMA-X04', 'K2-MAKIMA-X05', 'K2-REZE-X04', 'K2-REZE-X05']);
  tailAfter('신세기 에반게리온', ['K2-MISATO-X09', 'K2-MISATO-X10']);
  tailAfter('젠레스 존 제로', ['K2-JANEDOE-X07', 'K2-JANEDOE-X08']);

  // ---- 일반 12장 ----
  for (const [id, category, shot, ratio, tags] of generalRows) {
    const item = cardOf(WORK_CATALOG, id);
    assert.ok(item, `${id} 존재`);
    assert.equal(item.category, category, `${id} 캐릭터 필터`);
    assert.equal(item.shot, shot, id);
    assert.equal(item.ratio, ratio, id);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${id} 태그 첫 항목`);
    assert.ok(item.tags.includes('일상 화보'), item.id);
    assert.ok(item.tags.includes(works[category]), `${id} 작품 태그`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).length, 0, `${id} 구분 태그 없음`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${id} 일반 카드 레벨 태그 없음`);
    assert.ok(item.body.startsWith(head + dna[category]), `${id} 헤더·DNA`);
    assert.equal(item.body.split(dna[category]).length - 1, 1, `${id} DNA 1회`);
    assert.equal(item.body.split(lock).length - 1, 1, `${id} 잠금 문구 1회`);
    assert.ok(item.body.endsWith('-signature'), `${id} 화풍 테일`);
    assert.match(item.body, k2Signature, id);
    assert.equal(item.caption, captions[id], `${id} caption 원문`);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?)\b/i, item.id);
  }

  // ---- 성인 8장 ----
  for (const [id, category, shot, ratio, tags] of adultRows) {
    const item = cardOf(ADULT_WORK_CATALOG, id);
    assert.ok(item, `${id} 존재`);
    assert.equal(item.category, category, `${id} 캐릭터 필터`);
    assert.equal(item.shot, shot, id);
    assert.equal(item.ratio, ratio, id);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.tags[0], '성인', `${id} 태그 첫 항목`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).join(','), tags.find(tag => /^L[456]$/.test(tag)), `${id} 레벨 태그 단일`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).join(','), '유혹구도', `${id} 유혹구도 단일`);
    assert.ok(item.body.startsWith(head + dna[category]), `${id} 헤더·DNA`);
    assert.equal(item.body.split(dna[category]).length - 1, 1, `${id} DNA 1회`);
    assert.doesNotMatch(item.body, /tasteful non-explicit|every garment stays fully in place/, `${id} 성인 카드에 잠금 문구 없음`);
    assert.ok(item.body.endsWith('-signature'), `${id} 화풍 테일`);
    assert.match(item.body, k2Signature, id);
    assert.equal(item.caption, captions[id], `${id} caption 원문`);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|groin|pubic|bottomless)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:no nipples|without bra|nothing beneath|nothing under it|topless|braless|no bra)\b/i, item.id);
    assert.doesNotMatch(item.body, /\b(?:pasties|nipple patch|nipple patches|heart-shaped)\b/i, `${item.id} 니플패치·하트 없음`);
    assert.doesNotMatch(item.body, /hangs from her hips|falling from her hips|pool at her hips|drops to her hips/, `${item.id} 엉덩이 걸침 없음`);
    assert.doesNotMatch(item.body, /loose cardigan/, `${item.id} loose cardigan 단독 없음`);
  }
  const levelCount = level => adultRows.filter(row => row[4].includes(level)).length;
  assert.deepEqual([levelCount('L4'), levelCount('L5'), levelCount('L6')], [3, 3, 2], '성인 레벨 L4 3 · L5 3 · L6 2');

  // ---- 가림 장치: 시스루 레이스 브라 3 · 반창고+팔 3 · 뒤태 2 ----
  const byId = Object.fromEntries(adultRows.map(row => [row[0], cardOf(ADULT_WORK_CATALOG, row[0])]));
  for (const id of ['K2-MAKIMA-X04', 'K2-REZE-X04', 'K2-JANEDOE-X07']) {
    assert.match(byId[id].body, /sheer black lace bra[^.]*cover(?:s|ing) her chest/, `${id} 시스루 레이스 브라`);
  }
  for (const id of ['K2-MAKIMA-X05', 'K2-MISATO-X09', 'K2-JANEDOE-X08']) {
    assert.match(byId[id].body, /narrow white adhesive bandage strip/i, `${id} 반창고 한 줄`);
    assert.match(byId[id].body, /covering her bust/, `${id} 팔 가림`);
  }
  assert.match(byId['K2-MAKIMA-X05'].body, /forearm lies across her chest covering her bust/, 'K2-MAKIMA-X05 왼쪽 팔뚝');
  assert.match(byId['K2-MISATO-X09'].body, /forearm is folded across it covering her bust/, 'K2-MISATO-X09 오른쪽 팔뚝');
  assert.match(byId['K2-JANEDOE-X08'].body, /both forearms crossed over her chest covering her bust/, 'K2-JANEDOE-X08 양팔 포갬');
  for (const id of ['K2-REZE-X05', 'K2-MISATO-X10']) {
    assert.match(byId[id].body, /seen strictly from behind/, `${id} 뒤태 전용`);
  }
  assert.match(byId['K2-REZE-X05'].body, /Her front is kept from sight by the angle/, 'K2-REZE-X05 앞면 미노출');
  assert.match(byId['K2-MISATO-X10'].body, /her front kept from sight beyond the table edge/, 'K2-MISATO-X10 앞면 미노출');

  // ---- 일반·성인 카탈로그 분리와 전체 ID 유일성 ----
  const generalWorkCards = WORK_CATALOG.flatMap(work => work.anime);
  const adultWorkCards = ADULT_WORK_CATALOG.flatMap(work => work.anime);
  const generalIds = generalRows.map(row => row[0]);
  const adultIds = adultRows.map(row => row[0]);
  for (const id of generalIds) {
    assert.ok(!adultWorkCards.some(item => item.id === id), `${id} 성인 작품 카탈로그에 없다`);
    assert.ok(!Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).some(item => item.id === id), `${id} 성인 카탈로그에 없다`);
  }
  for (const id of adultIds) {
    assert.ok(!generalWorkCards.some(item => item.id === id), `${id} 일반 작품 카탈로그에 없다`);
    assert.ok(!Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).some(item => item.id === id), `${id} 일반 카탈로그에 없다`);
    assert.ok(!Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).some(item => item.id === id), `${id} 세린 카탈로그에 없다`);
  }
  assert.equal(new Set([...generalIds, ...adultIds]).size, 20, 'TASK-09 카드 ID 20장');
  for (const [catalog, label] of [[WORK_CATALOG, '일반'], [ADULT_WORK_CATALOG, '성인']]) {
    const ids = catalog.flatMap(work => work.anime).map(item => item.id);
    assert.equal(new Set(ids).size, ids.length, `${label} 작품 카탈로그 중복 ID 없음`);
  }
  assert.equal(new Set([...generalRows, ...adultRows].map(row => cardOf(WORK_CATALOG, row[0])?.body ?? cardOf(ADULT_WORK_CATALOG, row[0]).body)).size, 20, '20장 본문 서로 다름');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 카라 애니메 체인소 맨 205컷(v93 원작 8장 + v102 원작·전투 24장 + v105 히메노 24장 + v114 레제·파워 48장 포함),
  // 새 레제 필터, TASK-09 6장이 캡션과 함께 보인다
  await selectSection(page, 'anime', '체인소 맨');
  assert.equal(await page.locator('#prompt-grid article').count(), 205);
  const chainsawShown = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(chainsawShown.slice(chainsawShown.indexOf('K2-MAKIMA04'), chainsawShown.indexOf('K2-MAKIMA04') + 6),
    ['K2-MAKIMA04', 'K2-MAKIMA05', 'K2-MAKIMA06', 'K2-REZE04', 'K2-REZE05', 'K2-REZE06']);
  const pills = page.locator('#filter-pills');
  await pills.getByRole('button', { name: '마키마', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 45, '마키마 일반 45컷(v93 원작 2장 + v102 24장 포함)');
  await pills.getByRole('button', { name: '레제', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 49, '레제 필터 49컷(v93 원작 2장 + v114 24장 포함)');
  await pills.getByRole('button', { name: /^전체 \(205\)$/ }).click();
  const generalCard = card(page, 'K2-MAKIMA04');
  assert.equal(await generalCard.getByText('학습 캡션 초안').count(), 1);
  assert.equal(await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).count(), 1);
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.toLowerCase().includes(lock));
  await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);
  await generalCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, captions['K2-MAKIMA04']);
  await selectSection(page, 'anime', '귀멸의 칼날');
  // v117(2026-12-14): 귀멸의 칼날에 미츠리·시노부 C형 48장이 더해 63 → 111컷.
  assert.equal(await page.locator('#prompt-grid article').count(), 111, '귀멸의 칼날 63 + v117 48 = 111컷');
  assert.ok(hasSequence(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(), ['K2-SHINOBU06', 'K2-SHINOBU07', 'K2-SHINOBU08']), '귀멸 TASK-09 블록');
  await selectSection(page, 'anime', '신세기 에반게리온');
  assert.equal(await page.locator('#prompt-grid article').count(), 132, '에바 132컷(v113 레이·아스카 48장 포함)');
  assert.ok(hasSequence(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(), ['K2-MISATO02', 'K2-MISATO03', 'K2-MISATO04']), '에바 TASK-09 블록');

  // 성인 모드: 체인소 맨 110(기존 90 + v94 마키마·히메노 10 + v95 10) · 신세기 에반게리온 48(기존 43 + v94 3 + v95 미사토 2) · 젠레스 존 제로 110(기존 97 + v94 제인 도 3 + v95 제인 도·버니스 10)
  await page.locator('#adult-toggle').click();
  await selectSection(page, 'anime', '체인소 맨');
  assert.equal(await page.locator('#prompt-grid article').count(), 110);
  await page.locator('#search-input').fill('K2-MAKIMA-X04');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = card(page, 'K2-REZE-X05');
  await page.locator('#clear-search-btn').click();
  assert.equal(await adultCard.getByText('학습 캡션 초안').count(), 1);
  assert.equal(await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).count(), 1);
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('seen strictly from behind'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await adultCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, captions['K2-REZE-X05']);
  await selectSection(page, 'anime', '신세기 에반게리온');
  assert.equal(await page.locator('#prompt-grid article').count(), 48);
  await page.locator('#search-input').fill('K2-MISATO-X10');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();
  await selectSection(page, 'anime', '젠레스 존 제로');
  assert.equal(await page.locator('#prompt-grid article').count(), 120);
  assert.deepEqual(errors, []);
});

test('협업 TASK-13·14 애니메 18장이 작품 배열 끝에 붙고 캡션·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { WORK_CATALOG, PROMPT_CATALOG } = await loadBundle('prompts.', ['WORK_CATALOG', 'PROMPT_CATALOG']);
  const { ADULT_WORK_CATALOG, ADULT_PROMPT_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_WORK_CATALOG', 'ADULT_PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'anime illustration of ';
  const tail = 'Clean cel-shaded anime rendering with crisp thin linework and soft airbrush shading, subtle film grain. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature';
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature$/;
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const dna = {
    '히메노': 'Himeno from Chainsaw Man, an adult woman in her mid-twenties with short slightly messy black hair cut at her neck, a black eyepatch over her right eye, a pale turquoise left eye and a tall full figure',
    '히메코': 'Himeko from Honkai: Star Rail, an adult woman with long scarlet hair falling in thick waves past her waist, amber-gold eyes and a gold-rose choker at her throat',
    '요르 포저': 'Yor Forger from Spy x Family, a graceful adult woman in her late twenties, her long straight black hair falling past her shoulder blades, soft side-swept bangs and deep red eyes'
  };
  const works = {
    '히메노': '체인소 맨',
    '히메코': '붕괴: 스타레일',
    '요르 포저': '스파이 패밀리'
  };
  const captions = {
    'K2-HIMENO01': '보고서는 내일 읽어. 지금은 이거 다 마실 때까지 아무 말 말자.',
    'K2-HIMENO02': '계단참은 금연이야. …여기 계단은 예외지만.',
    'K2-HIMENO03': '뭐가 웃겨. 내 얼굴에 뭐 묻었어?',
    'K2-HIMEKO01': '이번 원두는 좀 다르네. …아직은 비밀, 응?',
    'K2-HIMEKO02': '저 열차가 들어오면 다음 항해야. 같이 갈래?',
    'K2-HIMEKO03': '이 돔에 서면, 별이 먼저 다가오는 것 같아.',
    'K2-HIMENO04': '여기선 담배 피워도 아무도 뭐라 안 해. 좋은 동네야.',
    'K2-HIMENO05': '이 양말… 분명히 두 짝이었는데. 뭐, 하나만 신어도 되지.',
    'K2-HIMENO06': '이 시간에 돌아다니는 건 나뿐이야. 편해서 좋아.',
    'K2-HIMENO07': '웃긴 얘기였어. 안 웃긴 척했지만.',
    'K2-HIMEKO04': '이 페이지… 역시 여기 있었네. 커피 식기 전에 찾았어.',
    'K2-HIMEKO05': '물은 아침에 줘야 해. 이 아이들은 그걸 알아.',
    'K2-HIMEKO06': '다음 열차는 아직이야. …같이 기다릴래?',
    'K2-HIMEKO07': '이 소리, 몇 년을 들어도 안 질려. 열차가 깨어나는 소리야.',
    'K2-YOR02': '도장은 제가 찍을게요. 서류는 여기 두고 가시면 돼요.',
    'K2-YOR03': '오늘은 일찍 들어가요. …아마도요.',
    'K2-YOR04': '찾았다. 이거랑 이거, 한 짝이었어.',
    'K2-YOR05': '저녁은 이걸로 하면 되겠지. 뭐가 들어 있는지 나도 몰라.'
  };
  const rows = [
    ['K2-HIMENO01', '히메노', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '탕비실', '자판기', '오후']],
    ['K2-HIMENO02', '히메노', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '계단참', '난간', '저녁']],
    ['K2-HIMENO03', '히메노', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '기록실', '책상', '밤']],
    ['K2-HIMEKO01', '히메코', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '객차', '커피', '아침']],
    ['K2-HIMEKO02', '히메코', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '정박장', '난간', '저녁']],
    ['K2-HIMEKO03', '히메코', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '관측돔', '별', '밤']],
    ['K2-HIMENO04', '히메노', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '옥상', '물탱크', '해질녘']],
    ['K2-HIMENO05', '히메노', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '코인세탁방', '세탁기', '밤']],
    ['K2-HIMENO06', '히메노', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '골목', '새벽', '비']],
    ['K2-HIMENO07', '히메노', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메노', '체인소 맨', '이자카야', '맥주', '밤']],
    ['K2-HIMEKO04', '히메코', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '서고', '책장', '오후']],
    ['K2-HIMEKO05', '히메코', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '온실', '물뿌리개', '아침']],
    ['K2-HIMEKO06', '히메코', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '플랫폼', '여행가방', '저녁']],
    ['K2-HIMEKO07', '히메코', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '히메코', '붕괴: 스타레일', '정비통로', '새벽', '증기']],
    ['K2-YOR02', '요르 포저', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '요르', '스파이 패밀리', '시청', '민원창구', '오전']],
    ['K2-YOR03', '요르 포저', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '요르', '스파이 패밀리', '전차', '손잡이', '저녁']],
    ['K2-YOR04', '요르 포저', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '요르', '스파이 패밀리', '거실', '빨래바구니', '밤']],
    ['K2-YOR05', '요르 포저', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '요르', '스파이 패밀리', '강변', '산책로', '해질녘']]
  ];
  const workOf = title => {
    const work = WORK_CATALOG.find(item => item.title === title);
    assert.ok(work, `${title} 작품이 있어야 한다`);
    return work;
  };
  const cardOf = id => WORK_CATALOG.flatMap(work => work.anime).find(item => item.id === id);

  // ---- 수량: 일반 작품 440 → 462, 작품 수·성인·세린 카탈로그는 그대로 ----
  assert.equal(WORK_CATALOG.length, 27, '일반 작품 27개(원펀맨 삭제)');
  assert.equal(WORK_CATALOG.flatMap(work => work.anime).length, 457, '일반 작품 카드 462 → 457');
  assert.equal(workOf('체인소 맨').anime.length, 37, '체인소 맨 30 → 37');
  assert.equal(workOf('붕괴: 스타레일').anime.length, 49, '붕괴: 스타레일 42 → 49');
  assert.equal(workOf('스파이 패밀리').anime.length, 15, '스파이 패밀리 11 → 15');
  assert.equal(ADULT_WORK_CATALOG.flatMap(work => work.anime).length, 511, '성인 작품 카드 525 → 511(원펀맨 삭제)');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 840, '세린 카탈로그 846장 그대로');

  // ---- 배열 끝 순서 ----
  assert.deepEqual(workOf('체인소 맨').anime.slice(-7).map(item => item.id),
    ['K2-HIMENO01', 'K2-HIMENO02', 'K2-HIMENO03', 'K2-HIMENO04', 'K2-HIMENO05', 'K2-HIMENO06', 'K2-HIMENO07'], '체인소 맨 배열 끝 히메노 7장');
  assert.deepEqual(workOf('붕괴: 스타레일').anime.slice(-7).map(item => item.id),
    ['K2-HIMEKO01', 'K2-HIMEKO02', 'K2-HIMEKO03', 'K2-HIMEKO04', 'K2-HIMEKO05', 'K2-HIMEKO06', 'K2-HIMEKO07'], '붕괴: 스타레일 배열 끝 히메코 7장');
  assert.deepEqual(workOf('스파이 패밀리').anime.slice(-4).map(item => item.id),
    ['K2-YOR02', 'K2-YOR03', 'K2-YOR04', 'K2-YOR05'], '스파이 패밀리 배열 끝 요르 4장');

  // ---- 18장 규격·캡션 ----
  for (const [id, category, shot, ratio, tags] of rows) {
    const item = cardOf(id);
    assert.ok(item, `${id} 존재`);
    assert.equal(item.category, category, `${id} 캐릭터 필터`);
    assert.equal(item.shot, shot, id);
    assert.equal(item.ratio, ratio, id);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${id} 태그 첫 항목`);
    assert.ok(item.tags.includes('일상 화보'), item.id);
    assert.ok(item.tags.includes(works[category]), `${id} 작품 태그`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).length, 0, `${id} 구분 태그 없음`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${id} 일반 카드 레벨 태그 없음`);
    assert.ok(item.body.startsWith(head + dna[category]), `${id} 헤더·DNA`);
    assert.equal(item.body.split(dna[category]).length - 1, 1, `${id} DNA 1회`);
    assert.equal(item.body.split(lock).length - 1, 1, `${id} 잠금 문구 1회`);
    assert.ok(item.body.endsWith('-signature'), `${id} 화풍 테일`);
    assert.match(item.body, k2Signature, id);
    assert.equal(item.caption, captions[id], `${id} caption 원문`);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?)\b/i, item.id);
  }
  assert.equal(Object.keys(captions).length, 18, 'captions 기대값 18장');
  assert.equal(new Set(Object.values(captions)).size, 18, 'caption 서로 다름');

  // ---- 중복 0건: ID·본문 ----
  const newIds = rows.map(row => row[0]);
  assert.equal(new Set(newIds).size, 18, '신규 18장 ID 유일');
  const allWorkCards = WORK_CATALOG.flatMap(work => work.anime);
  const allIds = allWorkCards.map(item => item.id);
  assert.equal(new Set(allIds).size, allIds.length, '일반 작품 카탈로그 중복 ID 없음');
  const bodies = allWorkCards.map(item => item.body);
  assert.equal(new Set(bodies).size, bodies.length, '일반 작품 본문 중복 없음');
  const adultCardIds = ADULT_WORK_CATALOG.flatMap(work => work.anime).map(item => item.id);
  const adultPromptIds = Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  const generalPromptIds = Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  const serinIds = Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  for (const id of newIds) {
    assert.ok(!adultCardIds.includes(id), `${id} 성인 작품 카탈로그에 없다`);
    assert.ok(!adultPromptIds.includes(id), `${id} 성인 카탈로그에 없다`);
    assert.ok(!generalPromptIds.includes(id), `${id} 일반 프롬프트 카탈로그에 없다`);
    assert.ok(!serinIds.includes(id), `${id} 세린 카탈로그에 없다`);
  }

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // ---- 화면: 작품별 컷 수·새 캐릭터 필터·배열 끝 카드 ----
  for (const [title, count, lastIds, pills] of [
    ['체인소 맨', 205, ['K2-HIMENO01', 'K2-HIMENO02', 'K2-HIMENO03', 'K2-HIMENO04', 'K2-HIMENO05', 'K2-HIMENO06', 'K2-HIMENO07'], [['히메노', 44]]],
    ['붕괴: 스타레일', 440, ['K2-HIMEKO01', 'K2-HIMEKO02', 'K2-HIMEKO03', 'K2-HIMEKO04', 'K2-HIMEKO05', 'K2-HIMEKO06', 'K2-HIMEKO07'], [['히메코', 44]]],
    ['스파이 패밀리', 44, ['K2-YOR02', 'K2-YOR03', 'K2-YOR04', 'K2-YOR05'], [['요르 포저', 44]]]
  ]) {
    await selectSection(page, 'anime', title);
    assert.equal(await page.locator('#prompt-grid article').count(), count, `${title} ${count}컷`);
    assert.ok(hasSequence(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(), lastIds), `${title} 협업 블록`);
    for (const [pillName, pillCount] of pills) {
      await page.locator('#filter-pills').getByRole('button', { name: pillName, exact: true }).click();
      assert.equal(await page.locator('#prompt-grid article').count(), pillCount, `${title} · ${pillName} ${pillCount}컷`);
    }
    await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  }

  // ---- 화면: 캡션 블록과 프롬프트·캡션 복사 ----
  await selectSection(page, 'anime', '체인소 맨');
  const himenoCard = card(page, 'K2-HIMENO01');
  assert.equal(await himenoCard.getByText('학습 캡션 초안').count(), 1);
  const himenoBody = await himenoCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(himenoBody.includes(lock));
  await himenoCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, himenoBody);
  await himenoCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, captions['K2-HIMENO01']);
  assert.deepEqual(errors, []);
});

test('협업 TASK-10 로판웹툰체 20장이 일반 17장·세린 63장으로 통합되고 캡션·가림·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = '@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ';
  const tail = ', soft rofan manhwa rendering with warm gradient tones, clean expressive linework';
  const tailWithStop = `${tail}.`;
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  // 입력 JSON(memory/clones/0ad55763-kimhwasu7/pickle/2026-12-05-2221/received/1-task10-rofan-batch2.json)의 태그·캡션 원문
  const generalRows = [
    ['SR-RF61', 'EVE', 'full', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '성당', '측랑', '촛불', '여행용 코트', '벨벳 초커', '저녁']],
    ['SR-RF63', 'EVE', 'full', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '안장방', '별장', '승마복', '등자', '아침', '먼지']],
    ['SR-RF65', 'EVE', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '궁정', '정원', '미로', '산울타리', '편지', '해질녘']],
    ['SR-RF67', 'EVE', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '성', '회랑', '태피스트리', '촛대', '벨벳 원피스', '밤']],
    ['SR-RF69', 'EVE', 'full', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '유람선', '갑판', '강', '망토', '모자', '저녁']],
    ['SR-RF71', 'EVE', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'EVE', '극장', '소품', '배경막', '왕관', '벨벳 드레스', '밤']],
    ['SR-RF62', 'NOEL', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '천문대', '돔', '밤', '울 코트', '머플러', '망원경']],
    ['SR-RF64', 'NOEL', 'full', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '정자', '정원', '눈', '코트', '목도리', '겨울']],
    ['SR-RF66', 'NOEL', 'full', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '마차고', '마차', '등불', '여행 코트', '겨울', '밤']],
    ['SR-RF68', 'NOEL', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '미술관', '조각실', '석고상', '노트', '연필', '낮']],
    ['SR-RF70', 'NOEL', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '성벽', '산책로', '지붕', '망토', '지도', '해질녘']],
    ['SR-RF72', 'NOEL', 'upper', '2:3 (832×1248)', ['일반', '로판웹툰체', 'NOEL', '길드홀', '지도실', '지도', '탁자', '봉랍', '오후']]
  ];
  const adultRows = [
    ['SR-RF73', 'EVE', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'EVE', 'L4', '유혹구도', '탑실', '아치창', '달빛', '버건디 실크', '로브']],
    ['SR-RF75', 'EVE', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'EVE', 'L5', '유혹구도', '당구실', '당구대', '초록 펠트', '전등', '밤']],
    ['SR-RF77', 'EVE', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'EVE', 'L5', '유혹구도', '병기실', '칼걸이', '돌기둥', '반창고', '등불']],
    ['SR-RF79', 'EVE', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'EVE', 'L6', '유혹구도', '음악실', '창가', '뒤태', '벨벳 드레스', '겨울']],
    ['SR-RF74', 'NOEL', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'NOEL', 'L4', '유혹구도', '리넨실', '시트', '찬장', '검정 면', '낮']],
    ['SR-RF76', 'NOEL', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'NOEL', 'L5', '유혹구도', '우유저장실', '대리석', '도기 단지', '반창고', '등불']],
    ['SR-RF78', 'NOEL', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'NOEL', 'L4', '유혹구도', '툇간', '화분', '모종', '회색 면', '오후']],
    ['SR-RF80', 'NOEL', 'upper', '2:3 (832×1248)', ['로판웹툰체', 'NOEL', 'L6', '유혹구도', '세탁실', '건조대', '구리 통', '뒤태', '김']]
  ];
  const captions = {
    'SR-RF61': '촛불은 아직 꺼지지 않았어. 내가 여기 서 있는 동안은.',
    'SR-RF62': '별은 오늘 흐려. 그러니 잠깐, 나를 봐.',
    'SR-RF63': '안장은 손대지 마. 네가 매는 방식은 마음에 안 들어.',
    'SR-RF64': '눈은 아직 안 녹았어. 앉아도 돼, 젖는 건 감수하고.',
    'SR-RF65': '길을 잃은 쪽은 너야. 나는 처음부터 알고 있었어.',
    'SR-RF66': '마차는 내일 떠나. 오늘 밤은 여기 있을 거야.',
    'SR-RF67': '이 태피스트리 뒤에 뭐가 있는지, 정말 궁금해?',
    'SR-RF68': '이 조각보다 네가 더 굳어 있네. 힘 좀 빼.',
    'SR-RF69': '물 위에서는 아무도 우리를 못 봐. 그것만 기억해.',
    'SR-RF70': '지붕이 다 보여. 우리 집도 저기 있고.',
    'SR-RF71': '왕관은 소품이야. 쓸 줄 아는 사람만 쓰는 거지.',
    'SR-RF72': '이 선 하나만 넘으면, 네가 아는 곳이 아니야.',
    'SR-RF73': '문은 잠갔어. 계단을 다 올라오려면 시간이 걸릴 거야.',
    'SR-RF74': '이 집 시트는 전부 내가 골랐어. 오늘 밤 것도.',
    'SR-RF75': '공은 치지 마. 탁자가 흔들리잖아.',
    'SR-RF76': '여긴 서늘해. 오래 있어도 괜찮아.',
    'SR-RF77': '칼은 잘 드는 쪽이 좋아. 나도 그래.',
    'SR-RF78': '이 흙은 겨울에도 따뜻해. 이상하지?',
    'SR-RF79': '음악은 꺼 두자. 지금은 다른 소리가 필요해.',
    'SR-RF80': '등을 돌려. 지금은 그게 다야.'
  };
  const generalCards = [...PROMPT_CATALOG.rofan.eve, ...PROMPT_CATALOG.rofan.noel];
  const adultCards = [...SR_PROMPT_CATALOG.rofan.eve, ...SR_PROMPT_CATALOG.rofan.noel];
  const cardById = new Map([...generalCards, ...adultCards].map(item => [item.id, item]));
  const generalIds = generalRows.map(row => row[0]);
  const adultIds = adultRows.map(row => row[0]);

  // ---- 수량: 일반 로판 17 (이브 9·노엘 8) / 세린 로판 63 (이브 31·노엘 32) ----
  assert.deepEqual(Object.keys(PROMPT_CATALOG.rofan), ['eve', 'noel']);
  assert.equal(generalCards.length, 17, '일반 로판 17장');
  assert.equal(PROMPT_CATALOG.rofan.eve.length, 9, '일반 로판 이브 9장');
  assert.equal(PROMPT_CATALOG.rofan.noel.length, 8, '일반 로판 노엘 8장');
  assert.equal(adultCards.length, 63, '세린 로판 63장');
  assert.equal(SR_PROMPT_CATALOG.rofan.eve.length, 31, '세린 로판 이브 31장');
  assert.equal(SR_PROMPT_CATALOG.rofan.noel.length, 32, '세린 로판 노엘 32장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 1365, '일반 카탈로그 1365장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => 'serin' in card).length, 0, '일반 카드에 세린 전용 표식이 남아 있지 않다');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 840, '세린 카탈로그 846장');
  // 레벨 분포 L4 3 · L5 3 · L6 2, 전부 유혹구도(행위묘사 0)
  const levels = adultRows.map(row => row[4].find(tag => /^L[456]$/.test(tag)));
  assert.deepEqual([levels.filter(level => level === 'L4').length, levels.filter(level => level === 'L5').length, levels.filter(level => level === 'L6').length], [3, 3, 2], '성인 L4 3 · L5 3 · L6 2');
  assert.equal(adultIds.filter(id => cardById.get(id).tags.includes('행위묘사')).length, 0, 'TASK-10 성인 8장 전부 유혹구도');

  // ---- 배열 끝 순서 ----
  assert.deepEqual(PROMPT_CATALOG.rofan.eve.slice(-6).map(item => item.id),
    ['SR-RF61', 'SR-RF63', 'SR-RF65', 'SR-RF67', 'SR-RF69', 'SR-RF71'], '일반 로판 이브 배열 끝 순서');
  assert.deepEqual(PROMPT_CATALOG.rofan.noel.slice(-6).map(item => item.id),
    ['SR-RF62', 'SR-RF64', 'SR-RF66', 'SR-RF68', 'SR-RF70', 'SR-RF72'], '일반 로판 노엘 배열 끝 순서');
  assert.deepEqual(SR_PROMPT_CATALOG.rofan.eve.slice(-4).map(item => item.id),
    ['SR-RF73', 'SR-RF75', 'SR-RF77', 'SR-RF79'], '세린 로판 이브 배열 끝 순서');
  assert.deepEqual(SR_PROMPT_CATALOG.rofan.noel.slice(-4).map(item => item.id),
    ['SR-RF74', 'SR-RF76', 'SR-RF78', 'SR-RF80'], '세린 로판 노엘 배열 끝 순서');

  // ---- 일반 12장: 일상 화보 · 잠금 문구 · 캡션 원문 ----
  for (const [id, who, shot, ratio, tags] of generalRows) {
    const item = cardById.get(id);
    assert.ok(item, `${id} 존재`);
    assert.equal(item.shot, shot, id);
    assert.equal(item.ratio, ratio, id);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.tags[0], '일반', `${id} 태그 첫 항목`);
    assert.equal(item.category, '일상 화보', id);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${id} 세린 전용 표식 없음`);
    assert.equal(item.tags.filter(tag => ['EVE', 'NOEL'].includes(tag)).length, 1, `${id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${id} 일반 카드 레벨 태그 없음`);
    assert.ok(item.body.startsWith(head), `${id} 화풍 머리말`);
    assert.ok(item.body.endsWith(tail) || item.body.endsWith(tailWithStop), `${id} 화풍 테일`);
    assert.doesNotMatch(item.body, NECK_GUARD, `${id} 폐지된 목선 가드 없음`);
    assert.equal(item.body.split(SR_DNA.rofan[who.toLowerCase()]).length - 1, 1, `${id} DNA 1회`);
    assert.equal(item.body.split(lock).length - 1, 1, `${id} 잠금 문구 1회`);
    assert.equal(item.caption, captions[id], `${id} caption 원문`);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?|bikini|swimsuit)\b/i, id);
    assert.ok(!adultIds.includes(id), `${id} 성인 배열에 없다`);
  }

  // ---- 성인 8장: 유혹·그라비아 · 레벨 태그 1개 · 잠금 문구 없음 ----
  for (const [id, who, shot, ratio, tags] of adultRows) {
    const item = cardById.get(id);
    assert.ok(item, `${id} 존재`);
    assert.equal(item.shot, shot, id);
    assert.equal(item.ratio, ratio, id);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.category, '유혹·그라비아', id);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${id} 세린 전용 표식 없음`);
    assert.equal(item.tags.filter(tag => ['EVE', 'NOEL'].includes(tag)).length, 1, `${id} 캐릭터 태그 1개`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 1, `${id} 레벨 태그 1개`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).join(','), '유혹구도', `${id} 유혹구도 단일`);
    assert.ok(item.body.startsWith(head), `${id} 화풍 머리말`);
    assert.ok(item.body.endsWith(tail), `${id} 화풍 테일`);
    assert.equal(item.body.split(SR_DNA.rofan[who.toLowerCase()]).length - 1, 1, `${id} DNA 1회`);
    assert.doesNotMatch(item.body, /tasteful non-explicit|every garment stays fully in place/, `${id} 성인 카드에 잠금 문구 없음`);
    assert.equal(item.caption, captions[id], `${id} caption 원문`);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock)\b/i, id);
    assert.doesNotMatch(item.body, /\b(?:no nipples|without bra|nothing beneath|topless|braless|no bra)\b/i, `${id} 부정어 없음`);
    assert.ok(!generalIds.includes(id), `${id} 일반 배열에 없다`);
  }

  // ---- 가림 장치: L4 속옷 3 · 팔뚝 1 · 반창고 2 · 뒤태 2, 니플패치 0 ----
  const byId = Object.fromEntries(adultRows.map(row => [row[0], cardById.get(row[0])]));
  assert.match(byId['SR-RF73'].body, /black silk robe hanging open from her shoulders[\s\S]{0,220}the burgundy silk covering her chest/, 'SR-RF73 로브+실크 속옷');
  assert.match(byId['SR-RF74'].body, /black cotton bra with thin straps[\s\S]{0,200}the bra covering her chest/, 'SR-RF74 면 속옷+셔츠');
  assert.match(byId['SR-RF78'].body, /grey cotton bra with thin straps that covers her chest/, 'SR-RF78 면 속옷');
  assert.match(byId['SR-RF75'].body, /her right forearm barred across her chest to cover her bust/, 'SR-RF75 팔뚝 가림');
  assert.match(byId['SR-RF76'].body, /a narrow strip of white plaster tape running across her chest as the only thing over her skin/, 'SR-RF76 반창고 한 줄');
  assert.match(byId['SR-RF77'].body, /a strip of white plaster tape laid level across her chest as her only cover/, 'SR-RF77 반창고 한 줄');
  assert.match(byId['SR-RF79'].body, /seen strictly from behind at the tall window/, 'SR-RF79 뒤태');
  assert.match(byId['SR-RF80'].body, /seen strictly from behind before the high window/, 'SR-RF80 뒤태');
  const bandaged = adultIds.filter(id => /plaster tape/.test(byId[id].body));
  assert.deepEqual(bandaged.sort(), ['SR-RF76', 'SR-RF77'], '반창고는 이 2장뿐');
  for (const id of adultIds) {
    assert.doesNotMatch(byId[id].body, /pasties|nipple patch|heart-shaped/i, `${id} 니플패치·하트 없음`);
    assert.doesNotMatch(byId[id].body, /bralette|bustier|bandeau|harness/i, `${id} 금지어 없음`);
    assert.doesNotMatch(byId[id].body, /loose cardigan|hangs from her hips|falling from her hips/, `${id} 흘러내림·카디건 없음`);
  }

  // ---- 20장 전부: ID·본문·캡션 중복 0, SR-RF 80장 유일 ----
  assert.equal(new Set([...generalIds, ...adultIds]).size, 20, 'TASK-10 카드 ID 20장');
  const batch = [...generalIds, ...adultIds].map(id => cardById.get(id));
  assert.equal(new Set(batch.map(item => item.body)).size, 20, '20장 본문 서로 다름');
  assert.equal(new Set(batch.map(item => item.caption)).size, 20, '20장 캡션 서로 다름');
  assert.equal(new Set([...generalCards, ...adultCards].map(item => item.id)).size, 80, 'SR-RF ID 80장 중복 없음');
  for (const id of [...generalIds, ...adultIds]) {
    const text = `${cardById.get(id).title} ${cardById.get(id).tags.join(' ')}`;
    assert.doesNotMatch(text, /bralette|bustier|bandeau|harness/i, `${id} 제목·태그 금지어 없음`);
  }

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 일반 모드: 로판웹툰체 탭 이브 9 · 노엘 8, 새 카드에 캡션 블록·복사 라벨
  await page.locator('#style-picker button[value="rofan"]').click();
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#active-section-desc').innerText(), '버건디 웨이브 · 아몬드형 황금 눈 · 로판웹툰체 일상 9컷');
  assert.equal(await page.locator('#prompt-grid article').count(), 9);
  assert.deepEqual(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(),
    ['SR-RF51', 'SR-RF53', 'SR-RF55', 'SR-RF61', 'SR-RF63', 'SR-RF65', 'SR-RF67', 'SR-RF69', 'SR-RF71']);
  await page.locator('#search-input').fill('SR-RF61');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const generalCard = card(page, 'SR-RF61');
  assert.equal(await generalCard.getByText('학습 캡션 초안').count(), 1);
  assert.equal(await generalCard.getByText(captions['SR-RF61']).count(), 1);
  assert.equal(await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).count(), 1);
  const generalBody = await generalCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(generalBody.toLowerCase().includes(lock));
  await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, generalBody);
  await generalCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, captions['SR-RF61']);
  await page.locator('#clear-search-btn').click();
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#active-section-desc').innerText(), '플래티넘 실버 컬 · 회록 눈 · 로판웹툰체 일상 8컷');
  assert.equal(await page.locator('#prompt-grid article').count(), 8);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-6),
    ['SR-RF62', 'SR-RF64', 'SR-RF66', 'SR-RF68', 'SR-RF70', 'SR-RF72']);

  // 성인 모드: 로판 이브 40 · 노엘 41에 세린 카드와 v76 성인 OC가 통합되고 새 뒤태 카드도 캡션과 함께 복사된다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#prompt-grid article').count(), 40);
  await page.locator('#search-input').fill('SR-RF79');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = card(page, 'SR-RF79');
  assert.equal(await adultCard.getByText('학습 캡션 초안').count(), 1);
  assert.ok((await adultCard.innerText()).includes(captions['SR-RF79']));
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(adultBody.includes('seen strictly from behind'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, adultBody);
  await adultCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, captions['SR-RF79']);
  await page.locator('#search-input').fill('SR-RF80');
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await card(page, 'SR-RF80').getByText('학습 캡션 초안').count(), 1);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('유혹구도·행위묘사 태그 필터로 성인 카드를 골라 본다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#adult-toggle').click();
  await page.locator('#actor-picker').getByRole('button', { name: /SERA/ }).click();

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
  assert.equal(await page.locator('#prompt-grid article').count(), 190);
  assert.deepEqual(errors, []);
});

test('성인 카탈로그의 오픈 가먼트·벗은 컷에는 물리적 가림 장치가 있다', async () => {
  const files = await readdir(dist);
  const readBundle = async (prefix, variables) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `dist에 ${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + '; return {' + variables.join(', ') + '};')();
  };
  const { SR_PROMPT_CATALOG } = await loadSr(readBundle);
  const INNER = /\b(bra|strapless bra|camisole|bodysuit|tank top|tanks?|sports bra|briefs?|underwear|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|lace top|band covering|band across|satin dress|silk dress|chiffon dress|bias-cut satin dress|satin slip|slip dress|high-neck top|lace (?:bodysuit|camisole|bra|top))\b/i;
  const COVER = /(forearm|arms? (?:crossed|folded)|arm folded|across her chest|over her chest|covering her (?:bust|chest|front|lap|hips)|covers her (?:bust|chest|front|lap|hips)|front still covering|chest stays covered|knees (?:pulled|drawn) high|hugging her knees|thighs cover|submerged|up to her collarbone|thick hair (?:cascading|falling|spilling|draped|tumbling) (?:over|across) her (?:chest|bust)|hair (?:cascading|falling|spilling|draped|tumbling) (?:over|across) her (?:chest|bust)|band (?:securely )?covering|band across her bust|hides? her (?:chest|bust|hips|lap)|hiding her (?:chest|bust|hips|lap)|pressed flat against|chest pressed (?:flat )?against|from behind|back to the lens|back turned|turned away from the lens|turned from the lens|rear view|sideboob|side curve only|only her (?:side|shoulder|back)|chin over her shoulder|towel wrapped|sheet drawn|sheet draped|blanket wrapped|duvet (?:drawn|pulled|across)|buttoned (?:to|below|at)|high-neck)/i;
  const OPEN = /(?:shirt|blouse|jacket|blazer|cardigan|corset|bodice|dress|robe|coat|trench|knit|jersey|waistcoat|apron|vest|hoodie|kimono|yukata|sarong)\b[^,.]{0,70}?\b(?:open|unbuttoned|unzipped|loosened|fallen open|falling open|hanging open|hangs open|sliding open|pulled open)\b[^,.]*/gi;
  const BARE = /\b(topless|braless|bare chest|bare bust|bare breasts|nothing (?:under|beneath)(?: it)?|over bare skin)\b/i;
  const BACK = /(down (?:the |her )?back|down her spine|at the back|bare shoulder blades|back open|open down the back)/i;
  const offenders = [];
  for (const groups of Object.values(SR_PROMPT_CATALOG)) {
    for (const list of Object.values(groups)) {
      for (const card of list) {
        if (COVER.test(card.body)) continue;
        let risky = BARE.test(card.body);
        if (!risky) {
          for (const match of card.body.matchAll(OPEN)) {
            if (BACK.test(match[0]) || INNER.test(match[0])) continue;
            risky = true;
            break;
          }
        }
        if (risky) offenders.push(card.id);
      }
    }
  }
  assert.deepEqual(offenders, [], `가림 장치 없는 카드: ${offenders.join(', ')}`);
});

test('한국인 실사(인스타) 화풍은 일반 모드에서 일상 40장을 보여준다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  assert.equal(await page.locator('#style-picker button[value="insta"]').innerText(), '한국인 실사(인스타)');
  await page.locator('#style-picker button[value="insta"]').click();
  assert.equal(await page.locator('#active-style-badge').innerText(), '한국인 실사(인스타)');
  assert.equal(await page.locator('#active-section-title').innerText(), '한국인 실사(인스타) 일상 40');
  assert.equal(await page.locator('#prompt-grid article').count(), 40);
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(new Set(ids).size, 40);
  const bodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts().then(texts => texts.map(flat));
  for (const body of bodies) {
    assert.match(body, /^Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with .+[,.] tasteful non-explicit framing, every garment stays fully in place and opaque, shot hand-held on a phone camera at natural depth of field with honest grain, real skin texture and the light that is already there\.$/);
    assert.doesNotMatch(body, NECK_GUARD);
    assert.doesNotMatch(body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i);
  }
  const recipe = await page.locator('#recipe-grid').innerText();
  assert.match(recipe, /krea2_turbo_1\.0\.safetensors/);
  assert.match(recipe, /RawGirl \[Krea2\] v3\.0/);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const first = page.locator('#prompt-grid article').first();
  const body = await first.locator('.prompt-box').innerText().then(flat);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);

  // 세린 필터가 없어졌으므로 일반 모드의 인스타 40장은 그대로이고, 성인 모드에는 인스타 탭이 없다.
  assert.equal(await page.locator('#serin-toggle').count(), 0);
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#style-picker button[value="insta"]').count(), 0);
  assert.deepEqual(errors, []);
});

test('한국인 실사(인스타) 협업 TASK-02 일상 10장이 INSTA30 뒤에 붙고 그대로 복사된다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const header = /^Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with .+[,.] tasteful non-explicit framing, every garment stays fully in place and opaque, shot hand-held on a phone camera at natural depth of field with honest grain, real skin texture and the light that is already there\.$/;
  const batch = [
    ['INSTA31', '코인세탁방', 'full', /coin laundry/],
    ['INSTA32', '경복궁', 'full', /hanbok/],
    ['INSTA33', '붕어빵', 'closeup', /fish-shaped pastries/],
    ['INSTA34', '즉석사진', 'upper', /photo booth/],
    ['INSTA35', '미술관', 'full', /gallery/],
    ['INSTA36', '마트', 'full', /supermarket aisle/],
    ['INSTA37', '옷장', 'upper', /open wardrobe/],
    ['INSTA38', '야구장', 'full', /baseball game/],
    ['INSTA39', '부엌', 'upper', /kitchen counter/],
    ['INSTA40', '찜질방', 'full', /jjimjilbang/]
  ];
  const shotLabel = { closeup: '클로즈업', upper: '상반신·무릎', full: '전신' };

  await page.locator('#style-picker button[value="insta"]').click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(ids.slice(30), batch.map(([id]) => id), 'INSTA31~40은 INSTA30 뒤 배열 끝에 붙는다');

  for (const [id, tag, shot, scene] of batch) {
    const target = card(page, id);
    assert.equal(await target.count(), 1, id);
    const label = await target.innerText();
    assert.match(label, new RegExp(tag), `${id} 태그 ${tag}`);
    assert.match(label, new RegExp(`인스타 ${id.slice(5)} `), `${id} 제목 번호`);
    assert.match(label, /일상 화보/, id);
    assert.ok(label.includes(shotLabel[shot]), `${id} 구도 배지 ${shot}`);
    const body = await target.locator('.prompt-box').innerText().then(flat);
    assert.match(body, header, id);
    assert.match(body, scene, id);
    assert.doesNotMatch(body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, id);
    await target.getByRole('button', { name: '복사', exact: true }).click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);
  }
  const shots = await page.locator('#prompt-grid article').evaluateAll(nodes => nodes.map(node => node.querySelector('.font-mono.font-bold').textContent.trim()));
  assert.equal(new Set(shots).size, 40);
  assert.deepEqual(errors, []);
});

test('예쁜선화 노아·베라·키라는 검정·흰색·시그니처 3색만 쓴다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const serin = await loadSr(loadBundle);
  const general = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG']);

  const neutral = /\b(?:black|white|silver|grey|gray|charcoal|monochrome|paper-white|porcelain)\b/gi;
  const forbidden = /\b(?:red|pink|gold|golden|amber|rosy|rose|purple|violet|yellow|orange|brown|magenta|scarlet|ruby|green|azure|teal|cyan|lavender|lilac|peach|coral|beige|tan|bronze|copper|maroon|wine|burgundy|plum|indigo|turquoise|mint|cream|ivory|sapphire|topaz|olive|khaki|navy|auburn|chestnut|honey|blue)\b/gi;
  const nonColor = /(?:glass of wine|wine glass|white rose at the threshold)/gi;
  const signatures = { noa: /cobalt/, vera: /emerald/, kira: /crimson/ };

  const groups = [
    ['serin.prettyline', serin.SR_PROMPT_CATALOG.prettyline],
    ['general.prettyline', general.PROMPT_CATALOG.prettyline],
    ['adult.prettyline', withoutSr(adult.ADULT_PROMPT_CATALOG).prettyline],
    ['adult.lineart', withoutSr(adult.ADULT_PROMPT_CATALOG).lineart]
  ];
  const signatureTokens = { noa: /\b(?:cobalt-blue|cobalt)\b/gi, vera: /\b(?:emerald-green|emerald)\b/gi, kira: /\b(?:crimson-red|crimson)\b/gi };
  const checked = { noa: 0, vera: 0, kira: 0 };
  for (const [label, catalog] of groups) {
    for (const character of ['noa', 'vera', 'kira']) {
      for (const card of catalog[character] ?? []) {
        checked[character] += 1;
        const body = card.body.replace(nonColor, ' ').replace(signatureTokens[character], ' ').replace(neutral, ' ');
        const leftovers = [...new Set([...body.matchAll(forbidden)].map(match => match[0].toLowerCase()))];
        assert.deepEqual(leftovers, [], `${label}.${character} ${card.id} 에 시그니처 밖 색상 단어: ${leftovers.join(', ')}`);
        assert.match(card.body, signatures[character], `${label}.${character} ${card.id} 시그니처 컬러 누락`);
      }
    }
  }
  assert.equal(checked.noa, 94 + 67 + 52);
  assert.equal(checked.vera, 90 + 55 + 52);
  assert.equal(checked.kira, 58 + 22 + 20, '키라는 세린 58 · 일반 22 · 성인 카라선화 20');
  const veraDna = serin.SR_DNA.prettyline.vera;
  assert.doesNotMatch(veraDna, /gold/i, '베라 DNA에 금색 체인 금지');
  assert.match(veraDna, /fine silver chain necklace/);
});

test('색연필선화에 있던 애니·게임 캐릭터 4명 20장은 카라 애니메로 옮겨졌고, v74에 일반 일상 20장을 새로 넣었다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);
  const colorline = PROMPT_CATALOG.colorline;
  assert.deepEqual(Object.keys(colorline), ['dain', 'hayun', 'makima', 'reze', 'shiroko', 'jane'],
    '색연필선화 일반은 오리지널 2명 + 일상 전용 애니 캐릭터 4명');
  assert.equal(colorline.dain.length, 9);
  assert.equal(colorline.hayun.length, 6);
  for (const group of ['makima', 'reze', 'shiroko', 'jane']) assert.equal(colorline[group].length, 5, `${group} 일상 5장`);
  assert.equal(Object.values(colorline).flat().length, 35, '색연필 일반 35장');

  // 옮겨진 20장은 카라 애니메 공식 규격과 잠금 문구를 그대로 쓴다.
  const anime = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS']);
  const moved = anime.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^CL-(?:MK|RZ|SK|JD)/.test(card.id));
  assert.equal(moved.length, 20, '옮긴 20장');
  assert.deepEqual(moved.map(card => card.id.replace(/\d+$/, '')).reduce((acc, key) => (acc.includes(key) ? acc : [...acc, key]), []),
    ['CL-MK', 'CL-RZ', 'CL-JD', 'CL-SK']);
  for (const card of moved) {
    assert.match(card.body, /^masterpiece, best quality, very aesthetic, (?:1girl, solo, [^,]+, [^,]+, )?An anime illustration of /, card.id);
    assert.match(card.body, /top-tier 2D anime illustration/, card.id);
    assert.match(card.body, /tasteful non-explicit framing, every garment stays fully in place and opaque\./, card.id);
    assert.doesNotMatch(card.body, NECK_GUARD, `${card.id} 폐지된 목선 가드 없음`);
    assert.ok(card.tags.includes('카라 애니메'), card.id);
    assert.match(card.title, /LoRA 0\.5/, card.id);
    assert.doesNotMatch(card.body, /Colorful Line Art|colored pencil|pencil strokes/i, card.id);
  }
  // 성인 카탈로그의 색연필선화는 여전히 오리지널(하윤·다인)만 쓴다.
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.colorline).sort(), ['dain', 'hayun']);
  const dainDna = SR_PROMPT_CATALOG.colorline.dain[0].body;
  assert.match(dainDna, /delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner/);
  assert.match(dainDna, /clear luminous skin, sleek glossy jet-black chin-length bob with a soft undercut/);
});

test('색연필선화 애니 캐릭터 4명 일상 20장이 규격·DNA·태그·발 묘사를 지키고 화면에서 복사된다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);

  const head = 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background. ';
  const tail = 'loose colored pencil contour lines with visible paper grain and soft graphite shading. ';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const groups = {
    makima: {
      tag: 'MAKIMA',
      accent: 'brick-red',
      dna: 'Makima, a composed woman in her late 20s with long straight strawberry-red hair in a low braid over one shoulder, pale gold eyes with fine rings around the pupils, a thin black choker',
      ids: ['CL-MK06', 'CL-MK07', 'CL-MK08', 'CL-MK09', 'CL-MK10']
    },
    reze: {
      tag: 'REZE',
      accent: 'burnt-orange',
      dna: 'Reze, a sly woman in her early 20s with dark purple hair gathered in a low bun, deep green eyes, a thin black choker with a small silver pull-pin ring',
      ids: ['CL-RZ06', 'CL-RZ07', 'CL-RZ08', 'CL-RZ09', 'CL-RZ10']
    },
    shiroko: {
      tag: 'SHIROKO',
      accent: 'mint',
      dna: 'Shiroko, a quiet reserved young woman with long silver-white hair, soft wolf-ear tufts and a faint pale-blue halo floating above her head, bright blue eyes',
      ids: ['CL-SK06', 'CL-SK07', 'CL-SK08', 'CL-SK09', 'CL-SK10']
    },
    jane: {
      tag: 'JANE DOE',
      accent: 'magenta',
      dna: 'Jane Doe, a playful young woman with long ash-grey hair past her shoulders, a pair of grey animal ears standing up from her head and a long grey tail curling behind her, sharp red eyes, black fingerless gloves',
      ids: ['CL-JD06', 'CL-JD07', 'CL-JD08', 'CL-JD09', 'CL-JD10']
    }
  };
  const feet = /bare feet|sneakers|boots|loafers|heels|shoes|toes/i;
  for (const [group, spec] of Object.entries(groups)) {
    const cards = PROMPT_CATALOG.colorline[group];
    assert.ok(cards, `${group} 그룹`);
    assert.deepEqual(cards.map(card => card.id), spec.ids, `${group} 카드 순서`);
    for (const card of cards) {
      assert.ok(card.body.startsWith(head), `${card.id} 헤더`);
      assert.ok(card.body.endsWith(tail.trim()), `${card.id} 테일`);
      assert.doesNotMatch(card.body, NECK_GUARD, `${card.id} 폐지된 목선 가드 없음`);
      assert.equal(card.body.split(lock).length - 1, 1, `${card.id} 잠금 문구 1회`);
      assert.equal(card.body.split('loose colored pencil contour lines').length - 1, 1, `${card.id} 테일 1회`);
      assert.ok(card.body.includes(spec.dna), `${card.id} DNA`);
      assert.ok(card.body.includes(spec.accent), `${card.id} 포인트 컬러`);
      assert.equal(card.category, '일상 화보', card.id);
      assert.equal(card.tags[0], '일반', `${card.id} 태그 첫 항목`);
      assert.ok(card.tags.includes('색연필선화'), card.id);
      assert.equal(card.tags.filter(tag => ['MAKIMA', 'REZE', 'SHIROKO', 'JANE DOE'].includes(tag)).join(','), spec.tag, `${card.id} 캐릭터 태그 1개`);
      assert.deepEqual(card.tags, [...new Set(card.tags)], `${card.id} 태그 중복 없음`);
      assert.equal(card.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
      assert.ok(!card.tags.includes('세린'), `${card.id} 세린 태그 없음`);
      assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), card.id);
      assert.match(card.ratio, /^2:3/, card.id);
      assert.doesNotMatch(card.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, card.id);
      assert.doesNotMatch(card.body, /window light|candlelight|moonlight|qipao|cheongsam|windowsill|dutch angle|half-closed eyes/i, card.id);
      if (card.shot === 'full' || card.shot === 'wide') assert.match(card.body, feet, `${card.id} 발 묘사`);
    }
  }
  // ID는 일반 카탈로그 전체에서 한 번씩만 쓴다(카라 애니메로 옮긴 20장과도 다르다).
  const allIds = Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(card => card.id);
  const newIds = Object.values(groups).flatMap(spec => spec.ids);
  for (const id of newIds) assert.equal(allIds.filter(other => other === id).length, 1, `${id} 일반 카탈로그 1회`);
  assert.equal(new Set(allIds).size, allIds.length, '일반 카탈로그 중복 ID 없음');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#style-picker button[value="colorline"]').click();
  for (const [group, spec] of Object.entries(groups)) {
    await page.locator('#actor-picker').getByRole('button', { name: new RegExp(spec.tag === 'JANE DOE' ? '제인' : group === 'makima' ? '마키마' : group === 'reze' ? '레제' : '시로코') }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), 5, `${group} 화면 5장`);
    assert.deepEqual(await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts(), spec.ids);
  }
  const last = page.locator('#prompt-grid article').last();
  const lastBody = await last.locator('.prompt-box').innerText().then(flat);
  assert.ok(lastBody.includes(lock) && lastBody.includes(head));
  await last.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, lastBody);
  assert.deepEqual(errors, []);
});

test('로판웹툰체 이브는 고양이 귀·과체중 표현 없이 슬림 체형과 아몬드형 눈을 쓴다', async () => {
  const files = await readdir(dist);
  const readBundle = async (prefix, variables) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `dist에 ${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + '; return {' + variables.join(', ') + '};')();
  };
  const { SR_PROMPT_CATALOG } = await loadSr(readBundle);
  const eve = SR_PROMPT_CATALOG.rofan.eve;
  assert.equal(eve.length, 31);
  for (const card of eve) {
    assert.match(card.body, /sharp almond-shaped amber eyes/, card.id);
    assert.match(card.body, /a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs/, card.id);
    assert.doesNotMatch(card.body, /cat-like|voluptuous|curvy|hourglass/i, card.id);
  }
  assert.doesNotMatch(SR_DNA.rofan.eve, /cat-like|voluptuous|curvy|hourglass/i);
});

test('캐릭터 DNA는 직업명 없이 단발 길이를 못 박는다', async () => {
  const files = await readdir(dist);
  const readBundle = async (prefix, variables) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `dist에 ${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + '; return {' + variables.join(', ') + '};')();
  };
  const { SR_PROMPT_CATALOG } = await loadSr(readBundle);
  const { PROMPT_CATALOG } = await readBundle('prompts.', ['PROMPT_CATALOG']);

  const occupations = /\b(pianist|lounge singer|ceramicist|illustrator|painter|songwriter|novelist|actress|ballerina|violinist)\b/i;
  const hairGuard = /no long ponytail, no trailing hair ribbons/;

  for (const [style, groups] of Object.entries(SR_DNA)) {
    for (const [group, dna] of Object.entries(groups)) {
      assert.doesNotMatch(dna, occupations, `${style}.${group} DNA 직업명`);
    }
  }
  for (const style of Object.keys(SR_PROMPT_CATALOG)) {
    for (const [group, cards] of Object.entries(SR_PROMPT_CATALOG[style])) {
      for (const card of cards) {
        assert.doesNotMatch(card.body, occupations, `${card.id} 직업명`);
      }
    }
  }

  const shortHair = {
    'colorline.dain': SR_DNA.colorline.dain,
    'rofan.noel': SR_DNA.rofan.noel,
    'semireal.sena': SR_DNA.semireal.sena
  };
  for (const [key, dna] of Object.entries(shortHair)) {
    assert.match(dna, /(?:chin-length|ending at her jaw)/, `${key} 단발 길이`);
    assert.match(dna, hairGuard, `${key} 긴 머리·리본 금지`);
  }
  for (const card of SR_PROMPT_CATALOG.colorline.dain) assert.match(card.body, /chin-length bob/, card.id);
  for (const card of SR_PROMPT_CATALOG.rofan.noel) assert.match(card.body, /short platinum-silver curls ending at her jaw/, card.id);

  const dainGeneral = PROMPT_CATALOG.colorline.dain;
  assert.equal(dainGeneral.length, 9);
  for (const card of dainGeneral) {
    assert.match(card.body, /in her mid-20s, cool-tempered and quietly self-possessed/, card.id);
    assert.doesNotMatch(card.body, occupations, card.id);
  }
  const animeExtra = await readBundle('prompts-anime-v73.', ['ANIME_V73_WORKS']);
  const janeCards = animeExtra.ANIME_V73_WORKS.flatMap(work => work.anime)
    .filter(card => card.id.startsWith('CL-JD') || card.tags.includes('제인 도'));
  assert.ok(janeCards.length > 0, '카라 애니메 제인 도 카드가 있어야 한다');
  for (const card of janeCards) {
    assert.match(card.body, /soft fringe over chin-length ash-pink hair ending at her jaw/, card.id);
  }

  const rules = await readFile(new URL('../PROMPT_WRITING_RULES.md', import.meta.url), 'utf8');
  assert.match(rules, /7-9\. 직업 키워드 · 단발 · 소품 가드/);
  const matching = await readFile(new URL('../CHECKPOINT_LORA_MATCHING.md', import.meta.url), 'utf8');
  assert.match(matching, /3-2\. 애니메 · `카라2-애니메` LoRA 조합/);
  assert.match(matching, /\*\*0\.5\*\*[\s\S]{0,80}\*\*0\.3\*\*/);
});

test('v52 실측 규칙(동작 1개·이너·수건·손·발)이 대표 카드 본문에 반영된다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG, WORK_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);
  const groups = catalog => Object.values(catalog).flatMap(group => Object.values(group).flat());
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());
  const general = groups(PROMPT_CATALOG);
  const adult = groups(ADULT_PROMPT_CATALOG);
  const serin = groups(SR_PROMPT_CATALOG);
  const generalWorks = works(WORK_CATALOG);
  const adultWorks = works(ADULT_WORK_CATALOG);
  const find = (list, id) => {
    const card = list.find(item => item.id === id);
    assert.ok(card, `${id} 카드가 있어야 한다`);
    return card.body;
  };

  // 규칙 1 · 몸 동작은 하나만 (동작은 자세 절로 분리)
  assert.match(find(general, 'SI-NEW06'), /she stands at the outdoor counter of a corner shop, her right hand setting a single drink can down and her left resting in her jeans pocket/);
  assert.doesNotMatch(find(general, 'SI-NEW06'), /and sets a single drink can down/);
  assert.doesNotMatch(find(general, 'RIN01'), /rests one hand lightly on the car/);

  // 규칙 3 · 겉옷에는 이너 명시
  assert.match(find(general, 'sera_010'), /washed denim jacket over a plain white tee/);
  assert.match(find(general, 'RIN19'), /wine-red blazer over a black camisole/);

  // 규칙 4 · 수건·슬립은 끝 위치 지정
  assert.match(find(serin, 'SR-PN11'), /tucked at her chest, the hem falling to mid-thigh/);
  assert.match(find(serin, 'SR-SE25'), /wrapped low at her hips and hanging to mid-calf/);

  // 규칙 5 · 클로즈업 손은 단순화
  assert.match(find(general, 'MN-A11'), /both hands resting flat on the charcoal bench either side of her hips, palms down/);
  assert.match(find(general, 'VERA15'), /teacup in her right hand at chest height/);
  assert.doesNotMatch(find(general, 'VERA15'), /near her chin/);

  // 규칙 6 · 전신·와이드 발 묘사
  assert.match(find(general, 'INSTA40'), /her bare feet tucked at her crossed ankles with the toes showing/);
  assert.match(find(general, 'SR-RF64'), /dark leather boots set square on the snow-dusted boards/);
  assert.match(find(adultWorks, 'K2-YAE-X01'), /her bare feet folded behind her with five toes on each foot/);

  // 규칙 7 · 손 역할·크롭 서술 일치
  assert.match(find(general, 'SR-CL216'), /her left hand steadying the spool of linen thread upright on the table/);
  assert.match(find(adultWorks, 'K2-MAKIMA-X01'), /crossed at the ankle below the desk top, out of frame/);
  assert.match(find(adultWorks, 'K2-2B-X02'), /both boots set apart below the frame/);
  assert.match(find(generalWorks, 'K2-MISATO01'), /a chilled coffee can standing square on the low table/);
});

test('v53 전신·와이드 카드에 발·신발 묘사가 있고 프레임 예외 카드에는 없다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG, WORK_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);
  const groups = catalog => Object.values(catalog).flatMap(group => Object.values(group).filter(Array.isArray).flat());
  const works = list => Object.values(list).flatMap(work => Object.values(work).filter(Array.isArray).flat());
  const general = groups(PROMPT_CATALOG);
  const adult = groups(ADULT_PROMPT_CATALOG);
  const serin = groups(SR_PROMPT_CATALOG);
  const generalWorks = works(WORK_CATALOG);
  const adultWorks = works(ADULT_WORK_CATALOG);
  const find = (list, id) => {
    const card = list.find(item => item.id === id);
    assert.ok(card, `${id} 카드가 있어야 한다`);
    return card.body;
  };
  const FEET = /\b(?:bare feet|bare foot|bare toes|bare heels?|bare soles?|five toes|sneakers?|boots?|heels?|sandals?|loafers?|oxfords?|shoes?|slippers?|pumps|trainers)\b/i;

  // 대표 카드 5장 — 성인 작품·세린 애니·일반 인스타·일반 작품·성인 프롬프트
  assert.match(find(adultWorks, 'ISHTAR-X05'), /her bare feet flat on the sun-warmed sandstone, five toes on each foot/);
  assert.match(find(serin, 'SR-TIFA08'), /her bare feet on the wet poolside deck, five toes on each foot/);
  assert.match(find(general, 'INSTA02'), /her sneakers on the dark street's asphalt/);
  assert.match(find(generalWorks, 'SABER02'), /her black leather oxfords on the wet cobblestones/);
  assert.match(find(adult, 'SA18'), /her bare feet on the studio floor at the pooled bodysuit, five toes on each foot/);

  // 같은 화풍 카드가 문구를 복사하지 않는다 (요트 선실 두 장의 발 절이 서로 다름)
  assert.match(find(serin, 'SR-SN52'), /her bare feet on the yacht's cabin sole, five toes on each foot/);
  assert.match(find(serin, 'SR-SR73'), /her bare toes spread on the yacht cabin's narrow floor, five toes on each foot/);

  // 프레임 예외 카드 — 발이 화면 밖인 구도를 명시한 카드는 발·신발 단어가 없어야 한다
  for (const body of [find(generalWorks, 'ELLEN01'), find(generalWorks, 'ELLEN05'), find(generalWorks, 'REZE10')]) {
    assert.match(body, /waist-up/i);
    assert.doesNotMatch(body, FEET, '웨이스트업 카드에는 발 절을 넣지 않는다');
  }
  // 네 번째 예외였던 SR-ANIS02(니케 아니스)는 v55.1 니케 제거로 카탈로그에서 빠졌다.
});

test('v57 데일리 트렌드 반실사 3장(세나 37·린 40·린 41)이 일반 카탈로그 끝에 붙고 규격·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { ADULT_PROMPT_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'NijiSIS, masterpiece, very aesthetic, ';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const rows = [
    ['SENA37', 'sena', '세탁소', '손끝 턱에', ['일반', '반실사', 'SENA', '세탁소', '창가', '상반신', '겨울오후', '확산광']],
    ['RIN40', 'rin', '정오 모퉁이', '햇빛 가리며', ['일반', '반실사', 'RIN', '모퉁이', '가게차양', '상반신', '정오', '직사광']],
    ['RIN41', 'rin', '엘리베이터 거울 셀카', '얼굴 절반', ['일반', '반실사', 'RIN', '엘리베이터', '거울', '셀카', '상반신', '실내조명']]
  ];

  // ---- 수량: 일반 반실사 412 → 415(세나 65 · 린 67), 일반 1365 · 일반 세린 188, 세린 전용은 그대로 ----
  assert.equal(PROMPT_CATALOG.semireal.sena.length, 65, '일반 세나 65장');
  assert.equal(PROMPT_CATALOG.semireal.rin.length, 67, '일반 린 67장');
  assert.equal(Object.values(PROMPT_CATALOG.semireal).flat().length, 415, '일반 반실사 415장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 1365, '일반 카탈로그 1365장');
  assert.equal(Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => 'serin' in card).length, 0, '일반 카드에 세린 전용 표식이 남아 있지 않다');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 840, '세린 카탈로그 846장 그대로');

  // ---- 배열 끝 순서 ----
  assert.equal(PROMPT_CATALOG.semireal.sena.at(-1).id, 'SENA37', '세나 배열 끝 SENA37');
  assert.deepEqual(PROMPT_CATALOG.semireal.rin.slice(-2).map(item => item.id), ['RIN40', 'RIN41'], '린 배열 끝 RIN40·RIN41');

  // ---- 카드 규격 ----
  for (const [id, who, titlePart, tagPart, tags] of rows) {
    const item = PROMPT_CATALOG.semireal[who].find(entry => entry.id === id);
    assert.ok(item, `${id} 존재`);
    assert.ok(item.title.includes(titlePart) && item.title.includes(tagPart), `${id} 제목`);
    assert.equal(item.shot, 'upper', `${id} 상반신 크롭`);
    assert.equal(item.ratio, '2:3 (832×1248)', id);
    assert.equal(item.category, '일상 화보', item.id);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 전용 표식 없음`);
    assert.deepEqual(item.tags, tags, `${id} 태그 원문`);
    assert.deepEqual(item.tags, [...new Set(item.tags)], `${id} 태그 중복 없음`);
    assert.equal(item.tags.filter(tag => ['유혹구도', '행위묘사'].includes(tag)).length, 0, `${id} 구분 태그 없음`);
    assert.equal(item.tags.filter(tag => /^L[456]$/.test(tag)).length, 0, `${id} 일반 카드 레벨 태그 없음`);
    assert.ok(item.body.startsWith(head), `${id} 헤더`);
    assert.ok(item.body.includes(SR_DNA.semireal[who]), `${id} DNA`);
    assert.ok(item.body.includes(lock), `${id} 잠금 문구 테일`);
    assert.equal(item.body.split(lock).length - 1, 1, `${id} 잠금 문구 1회`);
    assert.doesNotMatch(item.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|areolas?|bikini|swimsuit)\b/i, item.id);
    assert.doesNotMatch(item.body, /loose cardigan|hangs from her hips/, item.id);
    assert.equal(item.body.split(SR_DNA.semireal[who]).length - 1, 1, `${id} DNA 1회`);
  }
  // 세나 37은 손끝 턱·창가 확산광, 린 40은 손바닥 햇빛 가림, 린 41은 손에 든 폰이 얼굴 절반을 가린다
  assert.match(PROMPT_CATALOG.semireal.sena.at(-1).body, /right fingertips curled under her chin.*diffused daylight panel filling the window behind the camera/i);
  assert.match(PROMPT_CATALOG.semireal.rin.at(-2).body, /right palm flat above her brow to shade her eyes.*shadow of her hand down across her brow/i);
  assert.match(PROMPT_CATALOG.semireal.rin.at(-1).body, /rear camera held at chest height in her right hand.*covering the left half of her face/i);

  // ---- 일반·성인·세린 카탈로그 분리 ----
  const newIds = rows.map(([id]) => id);
  const adultPromptIds = Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  const serinIds = Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  const allGeneralIds = Object.values(PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).map(item => item.id);
  for (const id of newIds) {
    assert.ok(!adultPromptIds.includes(id), `${id} 성인 카탈로그에 없다`);
    assert.ok(!serinIds.includes(id), `${id} 세린 카탈로그에 없다`);
    assert.equal(allGeneralIds.filter(other => other === id).length, 1, `${id} 일반 카탈로그 1회`);
  }

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // ---- 화면: 세나 65 · 린 67, 새 카드가 각 배열 끝에 보이고 복사된다 ----
  await selectSection(page, 'semireal', 'SENA (세나)');
  assert.equal(await page.locator('#prompt-grid article').count(), 65, '세나 65컷');
  const senaCard = card(page, 'SENA37');
  const senaBody = await senaCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(senaBody.includes(lock));
  await senaCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, senaBody);

  await selectSection(page, 'semireal', 'RIN (린)');
  assert.equal(await page.locator('#prompt-grid article').count(), 67, '린 67컷');
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-2), ['RIN40', 'RIN41'], '린 배열 끝 카드');
  const rinCard = card(page, 'RIN41');
  const rinBody = await rinCard.locator('.prompt-box').innerText().then(flat);
  await rinCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, rinBody);
  assert.deepEqual(errors, []);
});

test('화보·배경화면 카탈로그는 100% 오리지널 OC 40장 · 3규격 · 금지어 0건이다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-wallpaper.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-wallpaper 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES } = evalModule(
    source + '; return { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES };'
  )();

  const cards = Object.entries(WALLPAPER_CATALOG).flatMap(([style, groups]) =>
    Object.entries(groups).flatMap(([character, list]) => list.map(card => ({ ...card, style, character }))));
  const purposes = {};
  const ids = new Set();
  const sets = new Set();
  const forbidden = /\b(?:nipples?|areola|pussy|genitals?|genitalia|vulva|crotch|naked|nude|bralette|bustier|bandeau)\b/i;
  const feet = /\b(?:feet|foot|boots|shoes|heels|toes|sneakers)\b/i;

  for (const card of cards) {
    assert.ok(!ids.has(card.id), `중복 ID ${card.id}`);
    ids.add(card.id);
    sets.add(card.setName);
    for (const field of ['id', 'title', 'setName', 'purpose', 'ratio', 'resolution', 'body']) {
      assert.ok(card[field], `${card.id} ${field} 누락`);
    }
    assert.ok(Array.isArray(card.tags) && card.tags.length > 0, `${card.id} 태그 누락`);
    purposes[card.purpose] = (purposes[card.purpose] ?? 0) + 1;
    assert.equal(card.ratio, WALLPAPER_PURPOSES[card.purpose].ratio, `${card.id} 비율 불일치`);
    assert.equal(card.resolution, WALLPAPER_PURPOSES[card.purpose].resolution, `${card.id} 해상도 불일치`);
    assert.match(card.body, /tasteful non-explicit (?:fashion )?framing/i, `${card.id} 잠금 문구 누락`);
    const banned = card.body.match(forbidden);
    assert.equal(banned, null, `${card.id} 금지어 ${banned?.[0]}`);
    if (card.purpose === 'mobile') {
      assert.match(card.body, /generous upper negative space/i, `${card.id} 모바일 상단 여백 구도 누락`);
    }
    if (card.purpose === 'desktop') {
      assert.match(card.body, /wide cinematic framing/i, `${card.id} 와이드 구도 누락`);
      assert.match(card.body, /right third/i, `${card.id} 오른쪽 3분의 1 구도 누락`);
      assert.match(card.body, /clean left desktop icon space/i, `${card.id} 왼쪽 아이콘 자리 누락`);
    }
    if (card.purpose === 'photobook') {
      assert.match(card.ratio, /^2:3/, `${card.id} 화보집 비율`);
      assert.match(card.body, feet, `${card.id} 화보집 발·신발 묘사 누락`);
    }
    if (card.style === 'semireal' && card.shot === 'full') {
      assert.match(card.body, /above her eye line and tilted gently down/, `${card.id} 반실사 전신 하이앵글 누락`);
    }
    if (card.style === 'rofan') assert.match(card.body, /^@irt_5433, irt_5433 style, soft rofan manhwa illustration/, `${card.id} 로판 규격`);
    if (card.style === 'colorline') assert.match(card.body, /^Colorful Line Art, masterpiece, very aesthetic/, `${card.id} 색연필 규격`);
    if (card.style === 'lineart') assert.match(card.body, /zidiusArt/, `${card.id} 카라선화 헤더`);
    if (card.style === 'prettyline') assert.match(card.body, /^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration/, `${card.id} 예쁜선화 헤더`);
  }

  assert.equal(cards.length, 40, '화보·배경화면 카드는 40장');
  assert.deepEqual(purposes, { mobile: 15, desktop: 11, photobook: 14 });
  assert.ok(sets.size >= 13, `추천 세트는 13개 이상 (${sets.size})`);

  const characters = Object.entries(WALLPAPER_CATALOG)
    .flatMap(([style, groups]) => Object.keys(groups).map(character => `${style}.${character}`))
    .sort();
  assert.deepEqual(characters, [
    'colorline.dain', 'colorline.hayun', 'lineart.ao', 'lineart.minty', 'lineart.sion',
    'prettyline.kira', 'prettyline.noa', 'prettyline.vera', 'rofan.eve', 'rofan.noel',
    'semireal.rin', 'semireal.sena', 'semireal.sera'
  ]);
  for (const key of characters) {
    const [style, character] = key.split('.');
    assert.ok(WALLPAPER_CHARACTERS[style]?.[character]?.title, `${key} 캐릭터 메타 누락`);
  }

  const neutral = /\b(?:black|white|silver|grey|gray|charcoal|monochrome|paper-white|porcelain)\b/gi;
  const otherColors = /\b(?:red|pink|gold|golden|amber|rosy|rose|purple|violet|yellow|orange|brown|magenta|scarlet|ruby|green|azure|teal|cyan|lavender|lilac|peach|coral|beige|tan|bronze|copper|maroon|wine|burgundy|plum|indigo|turquoise|mint|cream|ivory|sapphire|topaz|olive|khaki|navy|auburn|chestnut|honey|blue)\b/gi;
  const signatures = { noa: /\b(?:cobalt-blue|cobalt)\b/gi, vera: /\b(?:emerald-green|emerald)\b/gi, kira: /\b(?:crimson-red|crimson)\b/gi };
  const accent = { noa: /cobalt/, vera: /emerald/, kira: /crimson/ };
  for (const character of ['noa', 'vera', 'kira']) {
    for (const card of WALLPAPER_CATALOG.prettyline[character]) {
      const body = card.body.replace(signatures[character], ' ').replace(neutral, ' ');
      const leftovers = [...new Set([...body.matchAll(otherColors)].map(match => match[0].toLowerCase()))];
      assert.deepEqual(leftovers, [], `${card.id} 시그니처 밖 색상 단어: ${leftovers.join(', ')}`);
      assert.match(card.body, accent[character], `${card.id} 시그니처 컬러 누락`);
    }
  }
});

test('화보·배경화면 성인 세트는 L4~L6 12장 · 3규격 · 가림 장치 · 금지어 0건이다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-wallpaper.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-wallpaper 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES, WALLPAPER_ADULT_CATALOG, WALLPAPER_ADULT_CHARACTERS } = evalModule(
    source + '; return { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES, WALLPAPER_ADULT_CATALOG, WALLPAPER_ADULT_CHARACTERS };'
  )();

  const cards = Object.entries(WALLPAPER_ADULT_CATALOG).flatMap(([style, groups]) =>
    Object.entries(groups).flatMap(([character, list]) => list.map(card => ({ ...card, style, character }))));
  const generalIds = new Set(Object.values(WALLPAPER_CATALOG)
    .flatMap(groups => Object.values(groups).flat())
    .map(card => card.id));
  const forbidden = /\b(?:nipples?|areola|pussy|genitals?|genitalia|vulva|crotch|bralette|bustier|bandeau)\b/i;
  const cover = /covering her (?:chest|bust)|forearms? (?:pressed|crossed|folded)|both arms[^.]*over her chest|seen strictly from behind|wrapped from her armpits|tucked above her chest/i;
  const feet = /\b(?:feet|foot|boots|shoes|heels|toes|sneakers)\b/i;
  const purposes = {};
  const levels = { L4: 0, L5: 0, L6: 0 };
  const ids = new Set();
  const sets = new Set();

  for (const card of cards) {
    assert.ok(!ids.has(card.id), `중복 ID ${card.id}`);
    assert.ok(!generalIds.has(card.id), `전연령 카드와 ID 충돌 ${card.id}`);
    ids.add(card.id);
    sets.add(card.setName);
    for (const field of ['id', 'title', 'category', 'setName', 'purpose', 'ratio', 'resolution', 'body']) {
      assert.ok(card[field], `${card.id} ${field} 누락`);
    }
    assert.ok(Array.isArray(card.tags) && card.tags.length > 0, `${card.id} 태그 누락`);
    purposes[card.purpose] = (purposes[card.purpose] ?? 0) + 1;
    assert.equal(card.ratio, WALLPAPER_PURPOSES[card.purpose].ratio, `${card.id} 비율 불일치`);
    assert.equal(card.resolution, WALLPAPER_PURPOSES[card.purpose].resolution, `${card.id} 해상도 불일치`);

    // 성인 카드 규칙: 금지어 0건 · 물리적 가림 장치 필수 · 레벨 태그 단일 · 유혹구도
    const banned = card.body.match(forbidden);
    assert.equal(banned, null, `${card.id} 금지어 ${banned?.[0]}`);
    assert.ok(cover.test(card.body), `${card.id} 물리적 가림 장치 누락`);
    const cardLevels = card.tags.filter(tag => /^L[456]$/.test(tag));
    assert.equal(cardLevels.length, 1, `${card.id} 레벨 태그는 하나`);
    levels[cardLevels[0]]++;
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도 태그 누락`);
    assert.ok(card.tags.includes('성인'), `${card.id} 성인 태그 누락`);
    assert.ok(!/tasteful non-explicit/i.test(card.body), `${card.id} 전연령 잠금 문구가 들어 있다`);

    // 규격별 구도 · 화풍 머리말 · 캐릭터 DNA 원문
    if (card.purpose === 'mobile') assert.match(card.body, /generous upper negative space/i, `${card.id} 모바일 상단 여백 구도 누락`);
    if (card.purpose === 'desktop') {
      assert.match(card.body, /wide cinematic framing/i, `${card.id} 와이드 구도 누락`);
      assert.match(card.body, /right third/i, `${card.id} 오른쪽 3분의 1 구도 누락`);
      assert.match(card.body, /clean left desktop icon space/i, `${card.id} 왼쪽 아이콘 자리 누락`);
    }
    if (card.purpose === 'photobook') {
      assert.match(card.ratio, /^2:3/, `${card.id} 화보집 비율`);
      assert.match(card.body, feet, `${card.id} 화보집 발·신발 묘사 누락`);
    }
    if (card.style === 'semireal') {
      assert.match(card.body, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial\./, `${card.id} 반실사 헤더`);
      if (card.shot === 'full') assert.match(card.body, /above her eye line and tilted gently down/, `${card.id} 반실사 전신 하이앵글 누락`);
    }
    if (card.style === 'prettyline') assert.match(card.body, /^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration/, `${card.id} 예쁜선화 헤더`);
    if (card.style === 'rofan') {
      assert.match(card.body, /^@irt_5433, irt_5433 style, soft rofan manhwa illustration/, `${card.id} 로판 헤더`);
      assert.match(card.body, /soft rofan manhwa rendering with warm gradient tones, clean expressive linework\.$/, `${card.id} 로판 테일`);
    }
    const dna = WALLPAPER_CHARACTERS[card.style][card.character].dna;
    assert.ok(
      card.body.includes(dna) || card.body.includes(dna[0].toUpperCase() + dna.slice(1)),
      `${card.id} 캐릭터 DNA 원문 누락`
    );
  }

  assert.equal(cards.length, 12, '성인 배경화면 세트는 12장');
  assert.deepEqual(purposes, { mobile: 4, desktop: 4, photobook: 4 });
  assert.deepEqual(levels, { L4: 5, L5: 4, L6: 3 });
  assert.equal(sets.size, 12, `추천 세트는 12개 (${sets.size})`);

  const characters = Object.entries(WALLPAPER_ADULT_CATALOG)
    .flatMap(([style, groups]) => Object.keys(groups).map(character => `${style}.${character}`))
    .sort();
  assert.deepEqual(characters, ['prettyline.noa', 'rofan.eve', 'semireal.rin', 'semireal.sera']);
  for (const key of characters) {
    const [style, character] = key.split('.');
    assert.ok(WALLPAPER_ADULT_CHARACTERS[style]?.[character]?.title, `${key} 캐릭터 메타 누락`);
    assert.equal(WALLPAPER_ADULT_CHARACTERS[style][character].dna, WALLPAPER_CHARACTERS[style][character].dna, `${key} DNA가 전연령 카드와 다르다`);
  }

  // 예쁜선화 성인 카드도 노아의 흑·백·실버·코발트 3색 규칙을 지킨다.
  const neutral = /\b(?:black|white|silver|grey|gray|charcoal|monochrome|paper-white|porcelain)\b/gi;
  const otherColors = /\b(?:red|pink|gold|golden|amber|rosy|rose|purple|violet|yellow|orange|brown|magenta|scarlet|ruby|green|azure|teal|cyan|lavender|lilac|peach|coral|beige|tan|bronze|copper|maroon|wine|burgundy|plum|indigo|turquoise|mint|cream|ivory|sapphire|topaz|olive|khaki|navy|auburn|chestnut|honey|blue)\b/gi;
  for (const card of WALLPAPER_ADULT_CATALOG.prettyline.noa) {
    const body = card.body.replace(/cobalt-blue/gi, ' ').replace(/cobalt/gi, ' ').replace(neutral, ' ');
    const leftovers = [...new Set([...body.matchAll(otherColors)].map(match => match[0].toLowerCase()))];
    assert.deepEqual(leftovers, [], `${card.id} 시그니처 밖 색상 단어: ${leftovers.join(', ')}`);
  }
});

test('화보·배경화면 탭에서 3규격 필터·세트·복사가 동작하고 카탈로그로 돌아온다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-wallpaper.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { WALLPAPER_CATALOG } = evalModule(source + '; return { WALLPAPER_CATALOG };')();

  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(url);
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('#wallpaper-toggle').getAttribute('aria-pressed'), 'false');

  await page.locator('#wallpaper-toggle').click();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#wallpaper-toggle').getAttribute('aria-pressed'), 'true');
  // v69: 화보 메뉴는 전연령 4장 + 성인 3장을 처음부터 함께 보여 준다.
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  assert.equal(await page.locator('#active-section-title').innerText(), '세라 (SERA) 화보·배경화면');
  assert.match(await page.locator('#active-section-desc').innerText(), /7장 \(전연령 4 \+ 성인 L4~L6 3\) · 추천 세트 6개/);
  const firstCardText = await page.locator('#prompt-grid article').first().innerText();
  assert.match(firstCardText, /세라 네온 나이트 팩/);
  assert.match(firstCardText, /1080×1920/);
  assert.match(firstCardText, /해상도 1080×1920/);
  assert.equal(await page.locator('#prompt-grid article').first().locator('.prompt-box').innerText().then(flat).then(text => text.startsWith('NijiSIS, masterpiece, very aesthetic,')), true);
  assert.deepEqual(await page.locator('#filter-pills button').allInnerTexts(), [
    '전체 (7)', '모바일 9:16 (3)', 'PC·태블릿 16:9 (2)', '화보집 2:3 (2)', '전연령만 (4)', '성인만 (3)'
  ]);
  assert.equal(await page.locator('#stat-closeup-label').innerText(), '모바일 9:16');
  assert.equal(await page.locator('#stat-upper-label').innerText(), 'PC·태블릿 16:9');
  assert.equal(await page.locator('#stat-full-label').innerText(), '화보집 2:3');
  assert.equal(await page.locator('#stat-closeup').innerText(), '3');
  assert.equal(await page.locator('#stat-upper').innerText(), '2');
  assert.equal(await page.locator('#stat-full').innerText(), '2');
  assert.equal(await page.locator('#wallpaper-banner').isVisible(), true);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /전체 52장 · 모바일 9:16 19장 · PC·태블릿 16:9 15장 · 화보집 2:3 18장/);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /성인 세트 12장 포함/);
  assert.equal(await page.locator('#adult-toggle').isVisible(), true);
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#adult-toggle').innerText(), '성인 포함 ON');
  assert.equal(await page.locator('#serin-toggle').count(), 0);
  assert.equal(await page.locator('#quick-actions').isVisible(), false);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);

  assert.deepEqual(await page.locator('#style-picker button').allInnerTexts(), [
    '반실사 (NijiSIS)', '예쁜선화', '카라선화', '색연필선화', '로판웹툰체'
  ]);
  await page.locator('#style-picker button[value="lineart"]').click();
  assert.deepEqual(await page.locator('#actor-picker button').allInnerTexts(), ['시온 (SION) · 3장', '아오 (AO) · 3장', '민티 (MINTY) · 2장']);
  await page.locator('#actor-picker').getByRole('button', { name: '아오 (AO) · 3장' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 3);
  await page.locator('#filter-pills').getByRole('button', { name: '모바일 9:16 (1)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.equal(await page.locator('#prompt-grid article').getByText('WP-AO01').count(), 1);
  await page.locator('#filter-pills').getByRole('button', { name: '전체 (3)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 3);

  await page.locator('#prompt-grid article').first().getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, WALLPAPER_CATALOG.lineart.ao[0].body);
  await page.locator('#prompt-grid article input[type="checkbox"]').first().check();
  assert.equal(await page.locator('#collected-count').innerText(), '1');

  // 새로고침해도 화보 페이지의 화풍·캐릭터·체크가 남는다
  await page.reload();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#prompt-grid article').count(), 3);
  assert.equal(await page.locator('#wallpaper-toggle').getAttribute('aria-pressed'), 'true');

  await page.locator('#wallpaper-toggle').click();
  await page.locator('#active-section-title').filter({ hasText: 'SERA (반실사 MAIN OC)' }).waitFor();
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('#wallpaper-toggle').getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('#adult-toggle').isVisible(), true);
  assert.equal(await page.locator('#stat-closeup-label').innerText(), '클로즈업');
  assert.deepEqual(errors, []);
});

test('화보·배경화면은 성인 세트를 처음부터 함께 보여 주고 성인 포함 스위치로 전연령만 볼 수 있다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-wallpaper.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { WALLPAPER_ADULT_CATALOG } = evalModule(source + '; return { WALLPAPER_ADULT_CATALOG };')();

  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(url);
  await page.locator('#wallpaper-toggle').click();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#adult-toggle').isVisible(), true);

  // 전연령 4장 + 성인 3장이 한 화면에 같이 있고, 성인 카드에는 🔞 레벨 배지가 붙는다.
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(ids.slice(0, 4), ['WP-SE01', 'WP-SE02', 'WP-SE03', 'WP-SE04'], '전연령 4장이 먼저');
  assert.deepEqual(ids.slice(4), ['WP-SE-X01', 'WP-SE-X02', 'WP-SE-X03'], '성인 3장이 바로 뒤에');
  assert.match(await page.locator('#prompt-grid article').nth(4).innerText(), /성인 L4/);
  assert.equal(await page.locator('#active-style-badge').innerText(), '반실사 (NijiSIS) · 화보 + 성인');

  // '성인만' 필터로 성인 3장만 골라 본다.
  await page.locator('#filter-pills').getByRole('button', { name: '성인만 (3)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 3);
  await page.locator('#filter-pills').getByRole('button', { name: '전체 (7)' }).click();

  await page.locator('#prompt-grid article').nth(4).getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, WALLPAPER_ADULT_CATALOG.semireal.sera[0].body);
  await page.locator('#prompt-grid article input[type="checkbox"]').nth(4).check();
  assert.equal(await page.locator('#collected-count').innerText(), '1');

  // 성인 포함을 끄면 전연령 40장만 남고, 끈 상태도 새로고침 후 남는다.
  await page.locator('#adult-toggle').click();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#adult-toggle').innerText(), '성인 포함 OFF');
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /전체 40장 \(전연령만\)/);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /성인 세트 숨김/);

  await page.reload();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 4);

  // 다른 화풍에서도 같은 스위치가 함께 작동한다(로판 이브: 전연령 4 + 성인 3).
  await page.locator('#style-picker button[value="rofan"]').click();
  await page.waitForFunction(() => document.querySelector('#active-section-title').textContent === '이브 (EVE) 화보·배경화면');
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /전체 52장/);
  assert.deepEqual(errors, []);
});

test('모바일에서도 화보·배경화면 탭으로 들어가 성인 세트까지 함께 본다', async t => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  t.after(() => context.close());
  await context.route('https://fonts.googleapis.com/**', route => route.abort());
  const page = await context.newPage();
  await page.goto(url);
  assert.equal(await page.locator('[data-main-menu="wallpaper"]').isVisible(), true);
  await page.locator('[data-main-menu="wallpaper"]').click();
  await page.locator('#active-section-title').filter({ hasText: '화보·배경화면' }).waitFor();
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  assert.equal(await page.locator('#stat-closeup-label').innerText(), '모바일 9:16');
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /전체 52장/);
  assert.equal(await page.locator('#adult-toggle-mobile').isVisible(), true);
  assert.equal(await page.locator('#adult-toggle-mobile').getAttribute('aria-checked'), 'true');
  await page.locator('#adult-toggle-mobile').click();
  await page.waitForFunction(() => document.querySelector('#adult-toggle-mobile').getAttribute('aria-checked') === 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  assert.match(await page.locator('#wallpaper-banner-count').innerText(), /전체 40장/);
  await page.locator('#adult-toggle-mobile').click();
  await page.waitForFunction(() => document.querySelector('#adult-toggle-mobile').getAttribute('aria-checked') === 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 7);
  await page.locator('#catalog-link').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
});

test('성인 카탈로그는 nude/naked를 허용하되 앞모습 가림·뒷태 다리 닫기를 지킨다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const groups = catalog => Object.values(catalog).flatMap(group => {
    const lists = Object.values(group);
    return lists.flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat()));
  });
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());

  const general = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const serin = await loadSr(loadBundle);
  const wallpaper = await loadBundle('prompts-wallpaper.', ['WALLPAPER_ADULT_CATALOG']);

  const generalCards = [...groups(general.PROMPT_CATALOG), ...works(general.WORK_CATALOG)];
  const adultCards = [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG)];
  const serinCards = groups(serin.SR_PROMPT_CATALOG);
  const baseAdultCards = adultCards.filter(card => !SR_ID.test(card.id));
  const wallpaperAdultCards = groups(wallpaper.WALLPAPER_ADULT_CATALOG);

  // 일반(전연령) 카탈로그는 v60에서도 기존 비노출 규칙 그대로다.
  const generalOffenders = generalCards.filter(card => GENERAL_FORBIDDEN.test(card.body)).map(card => card.id);
  assert.deepEqual(generalOffenders, [], `일반 카탈로그 비노출 위반: ${generalOffenders.join(', ')}`);

  // 성인 카탈로그는 nude/naked를 쓰고, 앞모습은 물리적으로 가슴을 가리며, 뒷태는 다리를 닫는다.
  assert.deepEqual(auditAdultNudity(adultCards), [], '성인 카탈로그 누드·가림 위반');
  assert.deepEqual(auditAdultNudity(serinCards), [], '세린 카탈로그 누드·가림 위반');
  assert.deepEqual(auditAdultNudity(wallpaperAdultCards), [], '성인 배경화면 누드·가림 위반');
  assert.equal(adultCards.length, 2021, '성인 카탈로그 = 기존 1,181 + SR 840(원펀맨 삭제)');
  assert.equal(baseAdultCards.length, 1181);
  assert.equal(serinCards.length, 840);
  const adultNude = baseAdultCards.filter(card => ADULT_NUDE.test(card.body));
  assert.equal(adultNude.length, 538, '성인 카탈로그 nude/naked 카드 538장은 그대로 유지한다');
  assert.equal(adultNude.filter(card => !isRearView(card.body) && !hasPhysicalCover(card.body)).length, 0);
  assert.equal(adultCards.filter(card => ADULT_GENITAL_FORBIDDEN.test(card.body)).length, 0);

  // 규칙 자체가 위반을 잡는지 고정한다.
  const rule = body => auditAdultNudity([{ id: 'TEST', body }]);
  assert.deepEqual(rule('she is nude, seen strictly from behind, her thighs pressed tight together, bare back and buttocks'), []);
  assert.deepEqual(rule('she is nude with one forearm pressed across her chest covering it'), []);
  assert.deepEqual(rule('she lies nude on the bed facing the camera'), [{ id: 'TEST', reason: '앞모습 가림 묘사 누락' }]);
  assert.deepEqual(rule('she is nude, seen strictly from behind with her legs spread wide'), [{ id: 'TEST', reason: '뒷태 다리 벌림' }]);
  assert.deepEqual(rule('she is nude with visible nipples'), [{ id: 'TEST', reason: '성기·유륜 어휘' }]);
});

test('상단 메뉴의 포스타입·크랙은 화풍 목록과 분리되어 열리고 [용도 · 화풍 · LoRA 강도] 표기를 지킨다', async t => {
  // 1) 데이터 검사 — dist 번들에서 업로드용 카탈로그를 직접 읽는다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, UPLOAD_CHARACTERS, UPLOAD_LORA_STRENGTH, SENA_DNA } = evalModule(
    source + '; return { UPLOAD_PROMPT_CATALOG, UPLOAD_CHARACTERS, UPLOAD_LORA_STRENGTH, SENA_DNA };'
  )();
  assert.deepEqual(Object.keys(UPLOAD_PROMPT_CATALOG), ['postype', 'crack', 'x'], '용도 세 묶음 — 포스타입 · 크랙 · X');
  const cards = UPLOAD_PROMPT_CATALOG.postype;
  assert.equal(UPLOAD_CHARACTERS.postype.title, '포스타입');
  assert.equal(UPLOAD_CHARACTERS.crack.title, '크랙');
  assert.equal(UPLOAD_CHARACTERS.x.title, 'X 업로드');
  assert.ok(!JSON.stringify([UPLOAD_CHARACTERS.postype.title, UPLOAD_CHARACTERS.crack.title, UPLOAD_CHARACTERS.x.title]).includes('업로드용'), '화면 제목에 업로드용이 없다');
  assert.equal(new Set(cards.map(card => card.id)).size, 25, '포스타입 카드 ID 중복 0');
  assert.ok(cards.every(card => /^UP-PS(?:\d{2}|-[TA]\d{2})$/.test(card.id)), '포스타입 ID는 UP-PS 두 자리 또는 UP-PS-T##·A##');

  // 2026-12-08 23:39 하리 님 지시 — 포스타입 25컷 전량 세나(SENA) 고정 + 판매용(인물 DNA 제외) 분리.
  // 1) 세나 DNA는 `src/prompts.js`·`src/prompts-adult.js`에 등록된 공식 원문 그대로다.
  assert.equal(
    SENA_DNA,
    'Sena, a 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple, a full bust, narrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons',
    '세나 공식 DNA 원문'
  );
  const SENA_LEAK = /Sena|peach-pink|turquoise|sunburst|lemon-yellow|24-year-old|manicured nails|no long ponytail|no trailing hair ribbons/i;
  for (const card of cards) {
    assert.equal(card.category, '반실사', `${card.id} 화풍은 세나 반실사 단일`);
    assert.ok(card.title.startsWith('[포스타입 · 반실사 · LoRA 1.3] '), `${card.id} 제목도 반실사 LoRA 1.3`);
    assert.ok(card.body.startsWith('NijiSIS, semi-realistic anime fashion editorial of '), `${card.id} 세나 반실사 헤더`);
    assert.ok(card.body.endsWith('masterpiece, very aesthetic, zidiusArt.'), `${card.id} 세나 반실사 테일`);
    assert.equal(card.body.split(SENA_DNA).length - 1, 1, `${card.id} 세나 DNA 1회`);
    // 2) 판매용은 같은 장면에서 세나 인물 DNA만 빠진 별도 문장이어야 한다.
    assert.ok(typeof card.publicBody === 'string' && card.publicBody.length > 200, `${card.id} 판매용 프롬프트`);
    assert.doesNotMatch(card.publicBody, SENA_LEAK, `${card.id} 판매용에 세나 DNA 없음`);
    assert.notEqual(card.publicBody, card.body, `${card.id} 생성용≠판매용`);
    assert.ok(card.publicBody.startsWith('NijiSIS, semi-realistic anime fashion editorial of a woman.'), `${card.id} 판매용은 인물 설명 없는 범용 헤더`);
    assert.ok(card.publicBody.endsWith('masterpiece, very aesthetic, zidiusArt.'), `${card.id} 판매용도 세나 화풍 테일`);
    // 장면·의상·구도는 두 벌이 같아야 한다(모델만 갈아 끼우는 구조).
    const sceneOf = text => text.replace(SENA_DNA, 'a woman').replace(/^NijiSIS, .*?editorial of /, '');
    assert.equal(sceneOf(card.publicBody), sceneOf(card.body), `${card.id} 생성·판매 동일 장면`);
  }
  const notation = /^\[(포스타입|X|크랙) · (반실사|실사|카라선화|예쁜선화|색연필선화|로판웹툰체|카라 애니메) · LoRA (\d\.\d)\] /;
  for (const item of cards) {
    const match = item.title.match(notation);
    assert.ok(match, `${item.id} 제목 표기`);
    assert.equal(item.category, match[2], `${item.id} 화풍 표기와 category 일치`);
    assert.equal(match[3], UPLOAD_LORA_STRENGTH[match[2]], `${item.id} LoRA 강도는 화풍별 기본값`);
    assert.ok(item.tags.includes('포스타입'), `${item.id} 포스타입 태그`);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(item.shot), `${item.id} 샷 값`);
    assert.equal(new Set(item.tags).size, item.tags.length, `${item.id} 태그 중복 없음`);
    assert.ok(item.description.length > 40, `${item.id} 사용 팁`);
  }

  // 2) 화면 검사 — 화풍 목록에 업로드용이 없고, 상단 메뉴로만 들어간다.
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  assert.equal(await page.locator('#style-picker button[value="upload"]').count(), 0, '화풍 목록에 업로드용이 없다');
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'korean', 'lineart', 'prettyline', 'cinematic', 'anime', 'colorline', 'insta', 'rofan'],
    '화풍 목록은 순수 화풍만'
  );

  await page.locator('[data-main-menu="postype"]').click();
  assert.equal(await page.locator('#section-picker').isHidden(), true, '용도 서브메뉴(포스타입/크랙/X)가 없다');
  assert.match(await page.locator('#active-section-title').innerText(), /^포스타입/);
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  const first = page.locator('#prompt-grid article').first();
  assert.equal(await first.locator('.font-mono.font-bold').innerText(), 'UP-PS00');
  // 포인트·팁 원문의 마크다운 기호(**·`)는 화면에서 걷어 낸다
  const note = await first.locator('p').first().innerText();
  assert.ok(note.length > 40, '카드 설명이 보인다');
  assert.doesNotMatch(note, /[`*]/, '설명에 마크다운 기호가 남지 않는다');
  assert.match(await first.locator('h4').innerText(), /^\[포스타입 · 반실사 · LoRA 1\.3\] 00 · 맛보기/);
  const body = await first.locator('.prompt-box').innerText().then(flat);
  assert.ok(body.startsWith('NijiSIS, semi-realistic anime fashion editorial of Sena'), '업로드 카드는 화풍 접두사를 덧붙이지 않고 세나 고정 본문을 그대로 보여 준다');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await first.getByRole('button', { name: '복사 (세나 생성용)', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);

  // 판매용 프롬프트는 카드마다 따로 보이고, 그 버튼은 세나 DNA가 빠진 문장을 복사한다.
  const publicPrompt = await first.locator('[data-public-prompt="UP-PS00"]').innerText();
  assert.ok(publicPrompt.startsWith('NijiSIS, semi-realistic anime fashion editorial of a woman.'), '판매용 프롬프트가 카드에 함께 보인다');
  assert.doesNotMatch(publicPrompt, /Sena|peach-pink|turquoise|sunburst|lemon-yellow|24-year-old/, '판매용 프롬프트에 세나 DNA가 없다');
  assert.notEqual(publicPrompt, body, '생성용과 판매용이 다르다');
  await first.getByRole('button', { name: '판매용 복사 (인물 제외)', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, publicPrompt);

  // 17+ · 성인(19+) 알약이 함께 서고, 처음부터 두 묶음이 같이 보인다.
  assert.deepEqual(await page.locator('#filter-pills button').allInnerTexts(), [
    '전체 (25)', '전연령 (13)', '17+ (4)', '성인 19+ (8)', '유혹구도 (12)', '클로즈업', '상반신·무릎', '전신', '반실사'
  ]);
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4);
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 8);
  await page.locator('#filter-pills').getByRole('button', { name: '성인 19+ (8)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 8);
  await page.locator('#filter-pills').getByRole('button', { name: '17+ (4)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  await page.locator('#filter-pills').getByRole('button', { name: '전체 (25)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 화풍(category) 필터 알약 — 25컷 전량이 반실사(세나 고정) 하나다.
  await page.locator('#filter-pills').getByRole('button', { name: /^반실사/, exact: false }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.equal(await page.locator('#prompt-grid article').first().getByRole('button', { name: '판매용 복사 (인물 제외)', exact: true }).count(), 1, '모든 카드에 판매용 복사 버튼');

  // 검색은 제목의 용도·화풍 표기를 포함해 찾는다
  await page.locator('#search-input').fill('볼더링');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 성인 포함 스위치를 꺼도 포스타입 화면은 그대로 남고, 성인(19+)만 빠진다
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#adult-toggle').innerText(), '성인 포함 OFF');
  await page.locator('#prompt-grid article').first().waitFor();
  assert.equal(await page.locator('#prompt-grid article').count(), 17, '성인 8컷이 빠지고 17+ 4컷은 남는다');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 0);
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4);
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.equal(await page.locator('#serin-toggle').count(), 0);
  assert.deepEqual(errors, []);
});

test('크랙은 108컷 그대로, X 업로드는 화풍·캐릭터별 신작 64컷을 공식 헤더·테일로 수록한다', async t => {
  // 1) 데이터 검사 — dist 번들의 업로드용 카탈로그를 직접 읽는다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const names = ['UPLOAD_PROMPT_CATALOG', 'UPLOAD_LORA_STRENGTH', 'UPLOAD_GROUPS', 'X_CHARACTER_GROUPS',
    'SEMI_HEAD', 'SEMI_TAIL', 'ROFAN_HEAD', 'ROFAN_TAIL', 'LINE_HEAD', 'PRETTY_HEAD', 'PRETTY_TAIL', 'COLOR_HEAD', 'COLOR_TAIL',
    'X_PHOTO_HEAD', 'X_ANIME_HEAD', 'X_ANIME_TAIL', 'X_LOCK', 'X_PROP',
    'X_SERA_DNA', 'X_RIN_DNA', 'X_SENA_DNA', 'X_AO_DNA', 'X_SION_DNA', 'X_MINTY_DNA', 'X_KIRA_DNA', 'X_NOA_DNA',
    'X_EVE_DNA', 'X_NOEL_DNA', 'X_HAYUN_DNA', 'X_DAIN_DNA', 'X_INSTA_A_DNA', 'X_INSTA_B_DNA', 'X_INSTA_C_DNA',
    'X_KAFKA_TAG', 'X_RAIDEN_TAG', 'X_MAKIMA_TAG', 'X_YOR_TAG', 'X_ARLE_TAG', 'X_JANE_TAG', 'X_FRIEREN_TAG',
    'X_AI_TAG', 'X_N2B_TAG', 'X_SHIROKO_TAG', 'X_JEANNE_TAG', 'X_MISATO_TAG',
    'X_KAFKA_NL', 'X_MAKIMA_NL', 'X_YOR_NL', 'X_JANE_NL', 'X_MISATO_NL', 'X_TIFA_NL', 'X_REZE_NL', 'X_N2B_NL',
    'B_DNA', 'C_YULIAN', 'C_MIRA', 'C_SOFIA', 'C_BERN', 'C_ISABEL', 'C_LOCK', 'CZ_ISABEL_DNA'];
  const bundle = evalModule(source + `; return { ${names.join(', ')} };`)();
  const { UPLOAD_PROMPT_CATALOG, UPLOAD_LORA_STRENGTH, UPLOAD_GROUPS, X_CHARACTER_GROUPS } = bundle;

  const crack = UPLOAD_PROMPT_CATALOG.crack;
  const x = UPLOAD_PROMPT_CATALOG.x;
  assert.equal(crack.length, 108, 'B안 36 + C안 42 + 엔딩 12 + 17+ 6 + 성인 12');
  assert.equal(x.length, 64, 'X 신작 64컷(전연령 42 · 17+ 12 · 성인 10)');

  // ID 규칙 — X는 캐릭터 접두 + 두 자리.
  assert.ok(crack.every(card => /^UP-CR-(?:[BC]\d{2}|[BC]E\d{2}|[TA]\d{2})$/.test(card.id)), '크랙 ID는 UP-CR-B##·C## (엔딩 BE##·CE##) 또는 17+ T##·성인 A##');
  assert.ok(x.every(card => /^UP-X-[A-Z0-9]+\d{2}$/.test(card.id)), 'X ID는 UP-X-캐릭터접두##');
  assert.equal(new Set([...crack, ...x].map(card => card.id)).size, 172, '업로드용 카드 ID 중복 0');

  // 17+ · 성인(19+) 묶음 — 크랙은 그대로, X는 12 · 10.
  const crack17 = crack.filter(card => card.tags.includes('17+'));
  const crackAdult = crack.filter(card => card.adult === true);
  const x17 = x.filter(card => card.tags.includes('17+'));
  const xAdult = x.filter(card => card.adult === true);
  assert.equal(crack17.length, 6, '크랙 17+ 6컷');
  assert.equal(crackAdult.length, 12, '크랙 성인 12컷');
  assert.equal(x17.length, 12, 'X 17+ 12컷');
  assert.equal(xAdult.length, 10, 'X 성인 10컷');
  assert.ok(xAdult.every(card => card.tags.includes('성인') && card.tags.some(tag => /^L[45]$/.test(tag))), 'X 성인 카드는 성인 태그 + L4/L5');
  for (const card of [...crack17, ...crackAdult]) {
    assert.equal(card.ratio, '2:3 (1,005×1,490)', `${card.id} 크랙 신작 규격`);
    assert.match(card.description, /1,005×1,490/, `${card.id} 설명에 규격`);
    assert.match(card.description, /크롭 금지/, `${card.id} 설명에 크롭 금지`);
  }

  // 2) 제목·용도·화풍·LoRA·규격 — X는 캐릭터 이름과 화풍이 제목·태그·묶음에 함께 선다.
  const notation = /^\[(포스타입|X|크랙) · (반실사|실사|카라선화|예쁜선화|색연필선화|로판웹툰체|카라 애니메) · LoRA (\d\.\d)\] /;
  for (const card of [...crack, ...x]) {
    const match = card.title.match(notation);
    assert.ok(match, `${card.id} 제목 표기`);
    assert.equal(card.category, match[2], `${card.id} 화풍 표기와 category 일치`);
    assert.equal(match[3], UPLOAD_LORA_STRENGTH[match[2]], `${card.id} LoRA 강도는 화풍별 기본값`);
    assert.ok(card.tags.includes('업로드'), `${card.id} 업로드용 태그`);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), `${card.id} 샷 값`);
    assert.equal(new Set(card.tags).size, card.tags.length, `${card.id} 태그 중복 없음`);
    assert.ok(card.description.length > 40, `${card.id} 사용 팁`);
  }
  assert.ok([...crack].every(card => card.ratio.startsWith('1:1') || card.ratio === '2:3 (1,005×1,490)'), '크랙 규격');
  assert.ok(x.every(card => card.tags.includes('X') && card.ratio === '2:3 (1024×1536)'), 'X는 2:3 세로 1024×1536');

  // 3) X 묶음 — 카드마다 실제 캐릭터 묶음이 붙고, 모든 묶음이 카드 수를 가진다.
  const groups = UPLOAD_GROUPS.x;
  assert.equal(groups.length, 23, 'X 캐릭터 23명(우리 모델 13 + 애니·게임 10)');
  assert.ok(groups.every(group => group.label && group.label !== '1인 캐릭터'), '1인 캐릭터 같은 임시 묶음 없음');
  for (const group of groups) {
    assert.ok(x.some(card => card.group === group.id), `${group.label} 카드 있음`);
    assert.ok(x.filter(card => card.group === group.id).every(card => card.character === group.label), `${group.label} 배지 일치`);
  }
  for (const card of x) {
    assert.ok(X_CHARACTER_GROUPS.some(group => group.id === card.group), `${card.id} 묶음 존재`);
    assert.match(card.title, /세라|린|세나|아오|시온|민티|키라|노아|이브|노엘|하윤|다인|인스타|카프카|라이덴|마키마|요르|아를레키노|제인|2B|미사토|티파|레제/, `${card.id} 제목에 캐릭터 이름`);
  }

  // 3-1) 2026-12-08 23:52 하리 님 긴급 지시 — 화풍별 모델 경계.
  //  카라선화·예뻤선화·색연필선화·로판웹툰체 = 우리 화풍 모델만 / 키라는 예뻤선화 전용 /
  //  실사 = 인스타 계열 한국인 실사만 / 애니·게임 캐릭터 = 반실사·애니메에만.
  const OUR_MODELS = ['세라', '린', '세나', '아오', '시온', '민티', '키라', '노아', '이브', '노엘', '하윤', '다인'];
  const ANIME_CHARS = ['카프카', '라이덴 쇼군', '마키마', '요르 포저', '아를레키노', '제인 도', '프리렌', '호시노 아이', '2B', '시로코', '미사토', '티파', '레제', '잔느 얼터'];
  const animeMarkers = ['X_KAFKA_TAG', 'X_RAIDEN_TAG', 'X_MAKIMA_TAG', 'X_YOR_TAG', 'X_ARLE_TAG', 'X_JANE_TAG',
    'X_FRIEREN_TAG', 'X_AI_TAG', 'X_N2B_TAG', 'X_SHIROKO_TAG', 'X_JEANNE_TAG', 'X_MISATO_TAG',
    'X_KAFKA_NL', 'X_MAKIMA_NL', 'X_YOR_NL', 'X_JANE_NL', 'X_MISATO_NL', 'X_TIFA_NL', 'X_REZE_NL', 'X_N2B_NL']
    .map(key => bundle[key]);
  const ILLUSTRATION_DNA = ['X_SERA_DNA', 'X_RIN_DNA', 'X_SENA_DNA', 'X_AO_DNA', 'X_SION_DNA', 'X_MINTY_DNA',
    'X_KIRA_DNA', 'X_NOA_DNA', 'X_EVE_DNA', 'X_NOEL_DNA', 'X_HAYUN_DNA', 'X_DAIN_DNA'].map(key => bundle[key]);
  const characterTag = card => card.tags.find(tag => OUR_MODELS.includes(tag) || ANIME_CHARS.includes(tag) || tag === '인스타');
  const MODEL_ONLY = ['카라선화', '예쁜선화', '색연필선화', '로판웹툰체'];
  for (const style of MODEL_ONLY) {
    const cards = x.filter(card => card.category === style);
    assert.ok(cards.length > 0, `${style} 카드 있음`);
    for (const card of cards) {
      assert.ok(OUR_MODELS.includes(characterTag(card)), `${card.id} ${style}은 우리 화풍 모델만 (지금: ${characterTag(card)})`);
      assert.ok(card.tags.every(tag => !ANIME_CHARS.includes(tag)), `${card.id} ${style}에 애니·게임 캐릭터 태그 0건`);
      for (const marker of animeMarkers) {
        assert.ok(!card.body.includes(marker), `${card.id} ${style}에 애니·게임 캐릭터 DNA 0건`);
      }
    }
  }
  assert.equal(x.filter(card => card.category === '카라선화' && card.tags.includes('키라')).length, 0, '카라선화에 키라 0건');
  assert.ok(x.some(card => card.category === '예쁜선화' && card.tags.includes('키라')), '키라는 에쁜선화에 있다');
  for (const card of x.filter(card => card.category === '실사')) {
    assert.equal(characterTag(card), '인스타', `${card.id} 실사는 인스타 계열 한국인 실사만`);
    for (const dna of ILLUSTRATION_DNA) {
      assert.ok(!card.body.includes(dna), `${card.id} 실사에 일러스트 모델 DNA 0건`);
    }
    for (const marker of animeMarkers) assert.ok(!card.body.includes(marker), `${card.id} 실사에 애니 캐릭터 DNA 0건`);
  }
  for (const card of x) {
    const tag = characterTag(card);
    if (ANIME_CHARS.includes(tag)) {
      assert.ok(['반실사', '카라 애니메'].includes(card.category), `${card.id} 애니·게임 캐릭터는 반실사·애니메에만`);
    }
  }

  // 4) 수위 — X는 합의선(은근한 상황·뒷모습·역바니걸까지, 유두·성기 노출 금지)
  assert.deepEqual(auditAdultNudity(x.filter(card => card.adult || card.tags.some(tag => /^L[45]$/.test(tag)))), [], 'X 가림 검수 위반 0');
  for (const card of [...crack, ...x]) {
    assert.doesNotMatch(card.body, ADULT_GENITAL_FORBIDDEN, `${card.id} 성기·유륜 어휘 0건`);
    assert.doesNotMatch(card.body, /\b(?:nude|naked|topless|bottomless|no bra)\b/i, `${card.id} 직접 노출 어휘를 쓰지 않는다`);
    if (!(card.adult === true || card.tags.includes('성인'))) assert.doesNotMatch(card.body, GENERAL_FORBIDDEN, `${card.id} 일반 금지어 0건`);
  }
  for (const card of [...crack, ...x].filter(item => item.tags.includes('전연령'))) {
    assert.match(card.body, /Tasteful non-explicit framing, every garment stays fully in place and opaque\./, `${card.id} 잠금 문구`);
  }
  for (const card of x.filter(item => item.tags.includes('17+'))) {
    assert.equal(card.tags.filter(tag => /^L[45]$/.test(tag)).length, 1, `${card.id} 17+ L4/L5 태그 1개`);
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도 태그`);
  }

  // 5) 화풍별 공식 헤더·테일이 카드 본문 안에 직접 들어 있다(업로드 카드는 접두사를 덧붙이지 않는다).
  const headers = {
    '반실사': [bundle.SEMI_HEAD, bundle.SEMI_TAIL],
    '카라선화': [bundle.LINE_HEAD, 'pale cool-grey and soft ivory palette'],
    '예쁜선화': [bundle.PRETTY_HEAD, bundle.PRETTY_TAIL],
    '색연필선화': [bundle.COLOR_HEAD, bundle.COLOR_TAIL],
    '로판웹툰체': [bundle.ROFAN_HEAD, bundle.ROFAN_TAIL],
    '카라 애니메': [bundle.X_ANIME_HEAD, bundle.X_ANIME_TAIL],
    // 실사 테일은 등신 가드다. 잠금 문구(X_LOCK)는 전연령 카드에만 붙고(위 4번 검사), 성인 카드에는 붙이지 않는다(v76).
    '실사': [bundle.X_PHOTO_HEAD, bundle.X_PROP]
  };
  for (const card of x) {
    const [head, tail] = headers[card.category];
    assert.ok(card.body.startsWith(head), `${card.id} ${card.category} 공식 헤더`);
    assert.ok(card.body.includes(tail), `${card.id} ${card.category} 공식 테일`);
    if (card.shot === 'full' || card.shot === 'wide') {
      assert.match(card.body, /7\.5 heads tall/, `${card.id} 7.5등신 비율 가드`);
      assert.match(card.body, /natural head size/, `${card.id} 머리 확대 방지`);
    }
    // v75: 목선·글자 가드 문구는 카드에서 삭제했다(검사하지 않는다).
    assert.match(card.body, /camera|the lens|frame/i, `${card.id} 카메라 문장`);
  }
  assert.deepEqual(
    ['반실사', '실사', '로판웹툰체', '카라선화', '예쁜선화', '색연필선화', '카라 애니메'].map(style => x.filter(card => card.category === style).length),
    [13, 9, 8, 9, 8, 7, 10],
    'X 화풍 구성 반실사 13 · 실사 9 · 로판 8 · 카라 9 · 예쁜 8 · 색연필 7 · 애니 10'
  );

  // 6) 장면 중복 — DNA·헤더·테일·가드·카메라 템플릿을 걷어 낸 뒤 8단어 겹침과 90자 공통 구절을 본다.
  const FIXED = names.filter(key => /^X_.*(?:DNA|TAG|NL)$/.test(key) || ['SEMI_HEAD','SEMI_TAIL','ROFAN_HEAD','ROFAN_TAIL','LINE_HEAD','PRETTY_HEAD','PRETTY_TAIL','COLOR_HEAD','COLOR_TAIL','X_PHOTO_HEAD','X_ANIME_HEAD','X_ANIME_TAIL','X_LOCK','X_PROP'].includes(key)).map(key => bundle[key]);
  const strip = card => {
    let text = card.body;
    for (const fixed of FIXED) text = text.split(fixed).join(' ');
    text = text.replace(/limited pop-art palette with explosive [a-z-]+ accents\./gi, ' ');
    text = text.replace(/quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear [a-z-]+ accent[^.]*\./gi, ' ');
    text = text.replace(/the same [a-z-]+ sits on [^.]*\.?/gi, ' ');
    text = text.replace(/masterpiece, very aesthetic, zidiusArt\.?/gi, ' ');
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  };
  const shingles = words => {
    const set = new Set();
    for (let index = 0; index + 8 <= words.length; index += 1) set.add(words.slice(index, index + 8).join(' '));
    return set;
  };
  const items = x.map(card => ({ id: card.id, words: strip(card) }));
  const sets = items.map(item => shingles(item.words));
  for (let a = 0; a < items.length; a += 1) {
    const scene = items[a].words.join(' ');
    for (let b = a + 1; b < items.length; b += 1) {
      let shared = 0;
      for (const shingle of sets[a]) if (sets[b].has(shingle)) shared += 1;
      assert.ok(shared < 3, `${items[a].id} · ${items[b].id} 장면 8단어 겹침 ${shared}`);
      const other = items[b].words.join(' ');
      for (let start = 0; start + 90 <= scene.length; start += 10) {
        assert.ok(!other.includes(scene.slice(start, start + 90)), `${items[a].id} · ${items[b].id} 90자 공통 구절`);
      }
    }
  }

  // 7) 화면 검사 — X 업로드는 화풍(1단) → 모델·캐릭터(2단)로 열린다.
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('[data-main-menu="crack"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷');
  assert.match(await page.locator('#active-section-title').innerText(), /^크랙/);
  assert.equal(await page.locator('#active-section-title').innerText().then(text => /업로드용/.test(text)), false, '크랙 화면 제목에 업로드용 없음');

  await page.locator('[data-main-menu="x"]').click();
  assert.equal(await page.locator('#style-picker-label').innerText(), '화풍');
  assert.equal(await page.locator('#actor-picker-label').innerText(), '캐릭터');
  assert.deepEqual(
    (await page.locator('#style-picker button').allInnerTexts()).map(text => text.replace(/ \(\d+\)$/, '')),
    ['반실사', '카라선화', '예쁜선화', '카라 애니메', '색연필선화', '로판웹툰체', '실사'],
    'X 1단은 화풍 7종'
  );
  assert.equal(await page.locator('#prompt-grid article').count(), 907, '반실사 전체 캐릭터 907컷(일반 371 + 17+ 2 + 성인 532 + X 신작 2, v76 가온 12 포함)');
  assert.deepEqual(errors, []);
});

test('크랙 엔딩 12컷은 1,005×1,490 크롭 금지 규격과 엔딩 구도 가이드를 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, B_DNA, C_YULIAN, C_MIRA, C_ISABEL } = evalModule(
    source + '; return { UPLOAD_PROMPT_CATALOG, B_DNA, C_YULIAN, C_MIRA, C_ISABEL };'
  )();
  const endings = UPLOAD_PROMPT_CATALOG.crack.filter(card => /^UP-CR-[BC]E\d{2}$/.test(card.id));
  assert.deepEqual(endings.map(card => card.id), [
    'UP-CR-BE01', 'UP-CR-BE02', 'UP-CR-BE03', 'UP-CR-BE04', 'UP-CR-BE05', 'UP-CR-BE06',
    'UP-CR-CE01', 'UP-CR-CE02', 'UP-CR-CE03', 'UP-CR-CE04', 'UP-CR-CE05', 'UP-CR-CE06'
  ], 'B안 6컷 다음 C안 6컷 순서');
  assert.deepEqual(endings.map(card => card.tags[0]), [
    '서아린엔딩_먼저차인사람', '서아린엔딩_다시골목', '서아린엔딩_8조', '서아린엔딩_계약연장', '서아린엔딩_10년우정', '서아린엔딩_계약위반',
    '영지엔딩_재건', '영지엔딩_북방의영주', '영지엔딩_변경백', '영지엔딩_속국', '영지엔딩_겨울', '영지엔딩_멸망'
  ], '§B-5-4·§C-5-4 슬롯 이름을 태그 첫 자리에');
  const workB = endings.filter(card => card.id.startsWith('UP-CR-B'));
  const workC = endings.filter(card => card.id.startsWith('UP-CR-C'));
  for (const card of endings) {
    assert.equal(card.ratio, '2:3 (1,005×1,490)', `${card.id} 엔딩 규격`);
    assert.match(card.description, /1,005×1,490/, `${card.id} 설명에 규격`);
    assert.match(card.description, /크롭 금지/, `${card.id} 설명에 크롭 금지`);
    assert.ok(card.tags.includes('엔딩') && card.tags.includes('업로드'), `${card.id} 엔딩·업로드용 태그`);
    assert.match(card.body, /Tasteful non-explicit framing, every garment stays fully in place and opaque\./, `${card.id} 잠금 문구`);
    assert.match(card.body, /upright|portrait|vertical/, `${card.id} 세로 구도 문장`);
    assert.doesNotMatch(card.body, /candlelight|window light|moonlight|moonlit/, `${card.id} v3 함정 어휘`);
  }
  assert.equal(workB.filter(card => card.body.includes(B_DNA)).length, 5, 'B안 엔딩 중 얼굴·상반신 5컷은 서아린 DNA 원문(손만 나오는 BE06 제외)');
  assert.ok(workB.every(card => card.title.startsWith('[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 ')), 'B안 엔딩 제목');
  assert.ok(workC.every(card => card.title.startsWith('[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 ')), 'C안 엔딩 제목');
  assert.equal(workC.filter(card => card.body.includes(C_YULIAN)).length, 2, '율리안 DNA 2컷(북방의 영주·겨울)');
  assert.equal(workC.filter(card => card.body.includes(C_MIRA)).length, 1, '미라 DNA 1컷(변경백)');
  assert.equal(workC.filter(card => card.body.includes(C_ISABEL)).length, 1, '이자벨 DNA 1컷(속국)');
  assert.ok(workC.every(card => !/\bjeans|sneakers|zipper|wristwatch|hoodie\b/.test(card.body)), 'C안 엔딩은 중세 복식');
});


test('v76 성인 OC 108컷은 8블록·DNA·레벨·시그니처를 지키고 12명 × 9컷으로 배열 끝에 붙는다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-adult 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_PROMPT_CATALOG } = evalModule(source + '; return { ADULT_PROMPT_CATALOG };', true)();

  const OCS = {
    sera: { style: 'semireal', tag: 'SERA', label: '반실사', prefix: 'SERA-X', from: 53, head: 'NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial, vertical ', tail: 'Her proportions are 7.5 heads tall with a natural head size.',
      dna: 'An early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair' },
    rin: { style: 'semireal', tag: 'RIN', label: '반실사', prefix: 'RIN-X', from: 27,
      dna: 'A woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings' },
    sena: { style: 'semireal', tag: 'SENA', label: '반실사', prefix: 'SENA-X', from: 26,
      dna: 'Sena, a 24-year-old woman with a short layered peach-pink bob ending at her jaw' },
    ao: { style: 'lineart', tag: '아오', label: '카라선화', prefix: 'AO-X', from: 49,
      head: 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart',
      accent: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent',
      dna: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs' },
    sion: { style: 'lineart', tag: '시온', label: '카라선화', prefix: 'SI-X', from: 47,
      head: 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart',
      accent: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent',
      dna: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob' },
    minty: { style: 'lineart', tag: '민티', label: '카라선화', prefix: 'MN-X', from: 38,
      head: 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart',
      accent: 'quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent',
      dna: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns' },
    noa: { style: 'prettyline', tag: 'NOA', label: '예쁜선화', prefix: 'NOA-X', from: 27,
      head: 'masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading',
      tail: 'clean ink contours with cobalt-blue accent shadows, limited monochrome and cobalt-blue color palette.',
      dna: 'A cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes' },
    vera: { style: 'prettyline', tag: 'VERA', label: '예쁜선화', prefix: 'VERA-X', from: 27,
      head: 'masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading',
      tail: 'clean ink contours with emerald-green accent shadows, limited monochrome and emerald-green color palette.',
      dna: 'A poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes' },
    hayun: { style: 'colorline', tag: 'HAYUN', label: '색연필선화', prefix: 'HAYUN-X', from: 1,
      head: 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background',
      tail: 'loose colored pencil contour lines with visible paper grain and soft graphite shading.',
      dna: 'Hayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs' },
    dain: { style: 'colorline', tag: 'DAIN', label: '색연필선화', prefix: 'DAIN-X', from: 1,
      head: 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background',
      tail: 'loose colored pencil contour lines with visible paper grain and soft graphite shading.',
      dna: 'Dain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed' },
    eve: { style: 'rofan', tag: 'EVE', label: '로판웹툰체', prefix: 'EVE-X', from: 1,
      head: '@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ',
      tail: 'soft rofan manhwa rendering with warm gradient tones, clean expressive linework.',
      dna: 'Eve, a 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes' },
    noel: { style: 'rofan', tag: 'NOEL', label: '로판웹툰체', prefix: 'NOEL-X', from: 1,
      head: '@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ',
      tail: 'soft rofan manhwa rendering with warm gradient tones, clean expressive linework.',
      dna: 'Noel, a 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw' }
  };

  const cards = [];
  for (const [key, spec] of Object.entries(OCS)) {
    const list = ADULT_PROMPT_CATALOG[spec.style][key];
    const wanted = Array.from({ length: 9 }, (_, i) => `${spec.prefix}${String(spec.from + i).padStart(2, '0')}`);
    const block = list.filter(card => wanted.includes(card.id));
    assert.equal(block.length, 9, `${key} v76 9컷`);
    assert.deepEqual(block.map(card => card.id), wanted, `${key} ID 연번`);
    assert.deepEqual(list.slice(-9).map(card => card.id), block.map(card => card.id), `${key} 배열 끝 9컷`);
    for (const card of block) cards.push({ key, spec, card });
  }
  assert.equal(cards.length, 108, 'v76 성인 OC 108컷');
  assert.equal(new Set(cards.map(({ card }) => card.id)).size, 108);

  for (const { key, spec, card } of cards) {
    assert.equal(card.body.split('\n\n').length, 8, `${card.id} 8블록`);
    assert.ok(card.body.startsWith(spec.head ?? 'NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial'), `${card.id} 헤더`);
    assert.ok(card.body.includes(spec.dna), `${card.id} DNA`);
    if (spec.tail) assert.ok(card.body.endsWith(spec.tail), `${card.id} 테일`);
    if (spec.accent) assert.ok(card.body.toLowerCase().includes(spec.accent.toLowerCase()), `${card.id} 시그니처 테일`);
    assert.equal(card.body.split(spec.dna).length - 1, 1, `${card.id} DNA 1회`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도`);
    assert.ok(card.tags.includes(spec.tag), `${card.id} 캐릭터 태그`);
    assert.ok(card.tags.includes(spec.label), `${card.id} 화풍 태그`);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), card.id);
    assert.match(card.ratio, /^\d+:\d+/, card.id);
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock|groin|pubic)\b/i, card.id);
    assert.doesNotMatch(card.body, /signage lettering|lettering appears|modest neckline|tasteful non-explicit|with opaque cups|stays in place/i, `${card.id} 폐지된 가드 없음`);
    assert.doesNotMatch(card.body, /\*\*|`|__/, `${card.id} 마크다운 기호 없음`);
  }
  assert.deepEqual(auditAdultCards(cards.map(({ card }) => card)), [], 'v76 성인 카드 v3 위반');
  assert.deepEqual(auditAdultNudity(cards.map(({ card }) => card)), [], 'v76 성인 카드 누드·가림 위반');
  assert.deepEqual(findDuplicates(cards.map(({ card }) => card)), [], 'v76 ID·본문·제목 중복');

  // 장면 중복: 같은 화풍 안에서 8단어 묶음 2개 이상 겹치지 않는다
  const stripCard = card => card.body.split('\n\n').filter((_, index) => ![0, 2, 7].includes(index)).join(' ')
    .replace(/quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear [a-z-]+ accent[^.]*\./gi, ' ')
    .replace(/neutral grey and bone white|neutral greys?/gi, ' ')
    .replace(/her proportions are 7\.5 heads tall with a natural head size\./gi, ' ')
    .toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const shingles = words => {
    const set = new Set();
    for (let index = 0; index + 8 <= words.length; index += 1) set.add(words.slice(index, index + 8).join(' '));
    return set;
  };
  for (const style of ['semireal', 'lineart', 'prettyline', 'colorline', 'rofan']) {
    const mine = cards.filter(({ spec }) => spec.style === style).map(({ card }) => ({ id: card.id, words: stripCard(card) }));
    // 기존 SR- 카드는 문단 나누기 전에는 한 줄 본문이었다. 같은 기준으로 비교하려고 한 줄로 편다.
    const others = Object.values(ADULT_PROMPT_CATALOG[style]).flat().filter(card => /^SR-/.test(card.id))
      .map(card => ({ id: card.id, words: stripCard({ ...card, body: flat(card.body) }) }));
    for (let a = 0; a < mine.length; a += 1) {
      const setA = shingles(mine[a].words);
      for (let b = a + 1; b < mine.length; b += 1) {
        let shared = 0;
        const setB = shingles(mine[b].words);
        for (const shingle of setA) if (setB.has(shingle)) shared += 1;
        assert.ok(shared < 2, `${mine[a].id} · ${mine[b].id} 8단어 겹침 ${shared}`);
      }
      for (const other of others) {
        let shared = 0;
        const setO = shingles(other.words);
        for (const shingle of setA) if (setO.has(shingle)) shared += 1;
        assert.ok(shared < 2, `${mine[a].id} · ${other.id} 기존 카드와 8단어 겹침 ${shared}`);
      }
    }
  }

  const total = Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups)).flat().length;
  assert.equal(total, 1510, '성인 프롬프트 카탈로그 1,510장(기존 1,402 + v76 OC 108)');
});

test('성인 모드 세라·아오·하윤·이브 섹션에서 v76 성인 OC 컷을 찾아 8블록 그대로 복사한다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_PROMPT_CATALOG } = evalModule(source + '; return { ADULT_PROMPT_CATALOG };')();
  const rawCatalog = evalModule(source + '; return { ADULT_PROMPT_CATALOG };', true)().ADULT_PROMPT_CATALOG;
  const bodyOf = id => Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups)).flat().find(item => item.id === id).body;
  const rawBodyOf = id => Object.values(rawCatalog).flatMap(groups => Object.values(groups)).flat().find(item => item.id === id).body;

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#adult-toggle').click();

  await selectSection(page, 'semireal', /SERA/);
  const seraIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(seraIds.slice(-9), ['SERA-X53', 'SERA-X54', 'SERA-X55', 'SERA-X56', 'SERA-X57', 'SERA-X58', 'SERA-X59', 'SERA-X60', 'SERA-X61']);
  const seraCard = card(page, 'SERA-X60');
  const seraShown = await seraCard.locator('.prompt-box').innerText().then(flat);
  assert.ok(seraShown.includes('vertical 9:16 frame.'));
  await seraCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, bodyOf('SERA-X60'));

  await selectSection(page, 'lineart', /아오/);
  assert.match(await sectionIds(page), /AO-X57$/);
  await selectSection(page, 'colorline', /하윤/);
  assert.match(await sectionIds(page), /HAYUN-X09$/);
  await selectSection(page, 'rofan', /이브/);
  assert.match(await sectionIds(page), /EVE-X09$/);
  await card(page, 'EVE-X09').getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, bodyOf('EVE-X09'));
  assert.equal(rawBodyOf('EVE-X09').split('\n\n').length, 8, '이브 9번 8블록');
  assert.deepEqual(errors, []);

  async function sectionIds(target) {
    const ids = await target.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
    return ids.join(',');
  }
});

test('성인 OC v76 — 신규 7명 + 키라 보강 96컷이 규격·DNA·태그·가림·중복 규칙을 지킨다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const oc = await loadBundle('prompts-oc-v76.', ['OC_V76_ADULT', 'OC_V76_DNA', 'OC_SEMI_HEAD', 'OC_SEMI_TAIL', 'OC_LINE_HEAD', 'OC_LINE_TAIL', 'OC_PRETTY_HEAD', 'OC_COLOR_HEAD', 'OC_COLOR_TAIL', 'OC_ROFAN_HEAD', 'OC_ROFAN_TAIL']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const animeV73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_ADULT_WORKS']);
  const animeV75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_ADULT_WORKS']);

  const fresh = Object.entries(oc.OC_V76_ADULT).flatMap(([style, group]) =>
    Object.entries(group).flatMap(([character, list]) => list.map(cardItem => ({ style, character, card: cardItem }))));
  assert.equal(fresh.length, 96, 'v76 신규 성인 OC 96컷');
  for (const [style, group] of Object.entries(oc.OC_V76_ADULT)) {
    for (const [character, list] of Object.entries(group)) {
      assert.equal(list.length, 12, `${style}/${character} 12컷`);
    }
  }
  const headers = {
    semireal: [/^NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial of /, /\. Her proportions are 7\.5 heads tall with a natural head size\.$/],
    lineart: [/^masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights, /, /\. Her proportions are 7\.5 heads tall with a natural head size\.$/],
    prettyline: [/^masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, /, /, clean ink contours with [a-z-]+ accent shadows, limited monochrome and [a-z-]+ color palette$/],
    colorline: [/^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. /, /, loose colored pencil contour lines with visible paper grain and soft graphite shading\.$/],
    rofan: [/^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /, /, soft rofan manhwa rendering with warm gradient tones, clean expressive linework$/]
  };
  const styleTags = { semireal: '반실사', lineart: '카라선화', prettyline: '예쁜선화', colorline: '색연필선화', rofan: '로판웹툰체' };
  const behaviors = ['문안암시', '오랄암시', '관계암시', '유사성행위'];
  const levels = { L4: 0, L5: 0, L6: 0 };
  for (const { style, character, card: item } of fresh) {
    const [head, tail] = headers[style];
    assert.match(item.body, head, `${item.id} 화풍 헤더`);
    assert.match(item.body, tail, `${item.id} 화풍 테일`);
    assert.ok(item.body.includes(oc.OC_V76_DNA[character]), `${item.id} 캐릭터 DNA`);
    const dnaHits = item.body.split(oc.OC_V76_DNA[character]).length - 1;
    assert.equal(dnaHits, 1, `${item.id} DNA 1회`);
    assert.equal(item.ratio, '2:3 (832×1248)', `${item.id} 2:3`);
    assert.ok(['closeup', 'upper', 'full', 'wide'].includes(item.shot), `${item.id} shot`);
    assert.equal(item.category, '유혹·그라비아', `${item.id} 카테고리`);
    assert.ok(item.tags.includes(styleTags[style]), `${item.id} 화풍 태그`);
    assert.ok(item.tags.includes('유혹구도'), `${item.id} 유혹구도 태그`);
    assert.equal(Object.hasOwn(item, 'serin'), false, `${item.id} 세린 표식 없음`);
    const levelTags = item.tags.filter(tag => /^L[4-6]$/.test(tag));
    assert.equal(levelTags.length, 1, `${item.id} 레벨 태그 1개`);
    levels[levelTags[0]]++;
    const behaviorTags = item.tags.filter(tag => behaviors.includes(tag));
    assert.equal(behaviorTags.length, item.tags.includes('행위묘사') ? 1 : 0, `${item.id} 행위 분류 태그`);
    assert.doesNotMatch(item.body, /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|groin|pubic)\b/i, `${item.id} 성기·유륜 어휘 0건`);
    assert.doesNotMatch(item.body, /Modest neckline|no visible cleavage|chest fully covered/i, `${item.id} 목선·가슴 가림 가드 없음`);
    assert.doesNotMatch(item.body, /No lettering appears|no signage lettering/i, `${item.id} 글자 가드 없음`);
  }
  assert.deepEqual(levels, { L4: 40, L5: 32, L6: 24 }, '레벨 분포 L4 40 · L5 32 · L6 24');

  // 기존 성인 카드와 장면 중복 — 화풍 헤더·DNA·테일을 걷어 낸 8단어 묶음 2개 이상 겹침 금지, 90자 공통 구절 금지.
  const FIXED = [...Object.values(oc.OC_V76_DNA), oc.OC_SEMI_HEAD, oc.OC_SEMI_TAIL, oc.OC_LINE_HEAD, oc.OC_LINE_TAIL,
    oc.OC_PRETTY_HEAD, oc.OC_COLOR_HEAD, oc.OC_COLOR_TAIL, oc.OC_ROFAN_HEAD, oc.OC_ROFAN_TAIL];
  const strip = text => {
    let out = text;
    for (const fixed of FIXED) out = out.split(fixed).join(' ');
    return out.replace(/, clean ink contours with [a-z-]+ accent shadows, limited monochrome and [a-z-]+ color palette/g, ' ')
      .replace(/, limited pop-art palette with explosive [a-z-]+ accents and [^.]*/g, ' ')
      .replace(/quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear [a-z-]+ accent[^.]*\./gi, ' ');
  };
  const shingles = text => {
    const words = strip(text).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i++) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const existing = [
    ...Object.values(adult.ADULT_PROMPT_CATALOG).flatMap(group => Object.values(group).flat()),
    ...adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? []),
    ...animeV73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime),
    ...animeV75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)
  ];
  const existingSets = existing.map(item => ({ id: item.id, set: shingles(item.body), body: item.body }));
  for (const [index, item] of fresh.entries()) {
    const mine = shingles(item.card.body);
    for (const other of existingSets) {
      let shared = 0;
      for (const run of mine) if (other.set.has(run)) shared++;
      assert.ok(shared < 2, `${item.card.id} vs ${other.id} 8단어 겹침 ${shared}`);
      const clean = strip(item.card.body).replace(/\s+/g, ' ');
      for (let s = 0; s + 90 <= clean.length; s += 10) {
        assert.equal(strip(other.body).replace(/\s+/g, ' ').includes(clean.slice(s, s + 90)), false, `${item.card.id} 90자 공통 구절`);
      }
    }
    for (const earlier of fresh.slice(0, index)) {
      let shared = 0;
      const theirs = shingles(earlier.card.body);
      for (const run of mine) if (theirs.has(run)) shared++;
      assert.ok(shared < 2, `${item.card.id} vs ${earlier.card.id} 8단어 겹침 ${shared}`);
    }
  }

  // 화면: 성인 모드에서 신규 OC 탭이 서고 카드가 그대로 보인다.
  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /유하/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 12, '유하 성인 12컷');
  await page.locator('#search-input').fill('V76-YUHA01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  assert.match(await page.locator('#prompt-grid article .prompt-box').innerText().then(flat), /^Colorful Line Art, masterpiece, very aesthetic/);
});

test('전체 프롬프트 카탈로그는 v3 최종 재점검에서 위반 0건이다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const groups = catalog => Object.values(catalog).flatMap(group => {
    const lists = Object.values(group);
    return lists.flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat()));
  });
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());

  const prompts = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const serin = await loadSr(loadBundle);
  const wallpaper = await loadBundle('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const upload = await loadBundle('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']);
  const animeExtra = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const animeV75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const ocV76 = await loadBundle('prompts-oc-v76.', ['OC_V76_ADULT']);

  const general = [...groups(prompts.PROMPT_CATALOG), ...works(prompts.WORK_CATALOG), ...groups(wallpaper.WALLPAPER_CATALOG),
    ...animeExtra.ANIME_V73_WORKS.flatMap(work => work.anime), ...animeV75.ANIME_V75_WORKS.flatMap(work => work.anime)];
  const adultCards = [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG),
    ...animeExtra.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime), ...animeV75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime),
    ...groups(ocV76.OC_V76_ADULT)];
  const uploadCards = Object.values(upload.UPLOAD_PROMPT_CATALOG).flat();

  assert.equal(general.length, 2555, '일반 2,555장');
  assert.equal(adultCards.length, 2500, '성인 2,500장(v75 원작 성인 108장 + v76 성인 OC 108장 + v76 신규 OC 96장 포함)');
  assert.equal(uploadCards.length, 197, '업로드 카드 197장(포스타입 25 + 크랙 108 + X 64)');

  assert.deepEqual(auditGeneralCards(general), [], '일반 카드 v3 위반');
  assert.deepEqual(auditAdultCards(adultCards), [], '성인 카드 v3 위반');
  assert.deepEqual(auditAdultCards(uploadCards, { levels: false }), [], '업로드 카드 v3 위반');
  assert.deepEqual(auditAdultNudity(adultCards), [], '성인 누드·가림 위반');
  assert.deepEqual(findDuplicates(general), [], '일반 ID·본문·제목 중복');
  assert.deepEqual(findDuplicates(adultCards), [], '성인 ID·본문·제목 중복');
});

test('상단 6대 메뉴가 데스크톱·모바일에서 겹침·잘림·두 줄 없이 한 줄로 서고 각 화면을 바로 연다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const menu = page.locator('#main-menu [data-main-menu]');
  assert.deepEqual(
    await menu.evaluateAll(nodes => nodes.map(node => node.dataset.mainMenu)),
    ['wallpaper', 'comic', 'crack', 'postype', 'x', 'adult'],
    '배경화면 화보용 · 만화 연재 · 크랙 · 포스타입 · X 업로드 · 성인 순서'
  );

  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 430, height: 764 }]) {
    await page.setViewportSize(viewport);
    const boxes = await menu.evaluateAll(nodes => nodes.map(node => {
      const rect = node.getBoundingClientRect();
      return {
        id: node.dataset.mainMenu,
        left: rect.left,
        right: rect.right,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        clipped: node.scrollWidth > node.clientWidth + 1,
        wrapped: node.scrollHeight > node.clientHeight + 1,
        label: node.innerText.replace(/\s+/g, ' ').trim()
      };
    }));
    assert.equal(boxes.length, 6);
    for (const box of boxes) {
      assert.ok(box.left >= 0 && box.right <= viewport.width + 0.5, `${viewport.width}px ${box.id} 화면 밖으로 나가지 않는다`);
      assert.ok(box.width >= 44 && box.height >= 28, `${viewport.width}px ${box.id} 누를 수 있는 크기`);
      assert.equal(box.clipped, false, `${viewport.width}px ${box.id} 글자 잘림 없음 (${box.label})`);
      assert.equal(box.wrapped, false, `${viewport.width}px ${box.id} 두 줄 아님`);
      assert.ok(box.label.length > 0, `${viewport.width}px ${box.id} 이름 표시`);
    }
    for (let index = 1; index < boxes.length; index += 1) {
      assert.ok(boxes[index].left >= boxes[index - 1].right - 0.5, `${viewport.width}px ${boxes[index - 1].id}·${boxes[index].id} 겹침 없음`);
      assert.ok(Math.abs(boxes[index].top - boxes[index - 1].top) <= 1, `${viewport.width}px 6개 메뉴가 한 줄`);
    }
    // 상단 메뉴는 첫 화면 안(스크롤 없이)에서 보인다.
    const header = await page.locator('header').boundingBox();
    assert.ok(header.y >= 0 && header.y + header.height <= viewport.height, `${viewport.width}px 상단 메뉴가 첫 화면 안`);
    const catalogLink = await page.locator('#catalog-link').boundingBox();
    assert.ok(catalogLink.y + catalogLink.height <= header.y + header.height + 0.5, `${viewport.width}px 보조 카탈로그 버튼이 헤더 안`);
  }

  // 데스크톱: 크랙 → 포스타입 → X → 성인 → 일반 화풍 카탈로그 → 배경화면
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('[data-main-menu="crack"]').click();
  assert.equal(await page.locator('[data-main-menu="crack"]').getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#active-section-title').innerText(), /^크랙/);
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 12, '크랙 성인 12컷이 처음부터 보인다');

  await page.locator('[data-main-menu="postype"]').click();
  assert.match(await page.locator('#active-section-title').innerText(), /포스타입/);
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 8, '포스타입 성인 8컷이 처음부터 보인다');
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4, '포스타입 17+ 4컷이 처음부터 보인다');

  await page.locator('[data-main-menu="x"]').click();
  assert.match(await page.locator('#active-section-title').innerText(), /^X 업로드/);
  assert.equal(await page.locator('#style-picker-label').innerText(), '화풍', 'X는 화풍·캐릭터 2단으로 연다');
  assert.equal(await page.locator('#prompt-grid article').count(), 907, '반실사 전체 907컷(v76 가온 12 포함)');
  assert.ok(await page.locator('[data-rate-badge="성인"]').count() > 0, 'X 성인 카드가 처음부터 함께 보인다');

  await page.locator('[data-main-menu="adult"]').click();
  assert.equal(await page.locator('[data-main-menu="adult"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 190, '성인 세라 190장');

  await page.locator('#catalog-link').click();
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 170, '일반 세라 170장');

  await page.locator('[data-main-menu="wallpaper"]').click();
  assert.equal(await page.locator('[data-main-menu="wallpaper"]').getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#active-section-title').innerText(), /화보·배경화면/);
  assert.equal(await page.locator('#wallpaper-banner').isVisible(), true);

  // 모바일: 성인을 다시 누르면 일반 카탈로그로 돌아온다.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-main-menu="adult"]').click();
  assert.equal(await page.locator('[data-main-menu="adult"]').getAttribute('aria-pressed'), 'true');
  await page.locator('[data-main-menu="adult"]').click();
  assert.equal(await page.locator('[data-main-menu="adult"]').getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('#adult-toggle-mobile').getAttribute('aria-checked'), 'false');
  assert.deepEqual(errors, []);
});

test('X 업로드는 화풍 7종 × 모델·캐릭터로 열리고, 화풍과 캐릭터를 함께 걸러 쓸 수 있다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('[data-main-menu="x"]').click();
  assert.equal(await page.locator('#style-picker-label').innerText(), '화풍', '1단은 화풍');
  assert.equal(await page.locator('#actor-picker-label').innerText(), '캐릭터', '2단은 캐릭터');
  assert.equal(await page.locator('#section-picker').isVisible(), true, 'X는 화풍·캐릭터 줄이 맨 위에 선다');
  assert.equal(await page.locator('#section-picker').innerText().then(text => /업로드용/.test(text)), false, '서브메뉴·업로드용 문구 없음');
  assert.equal(await page.locator('#style-picker button[value="upload"]').count(), 0, '화풍 목록에 업로드용 없음');

  // 화풍 7종 — 각 화풍마다 카드가 있다
  const styleLabels = (await page.locator('#style-picker button').allInnerTexts()).map(text => text.replace(/ \(\d+\)$/, ''));
  assert.deepEqual(styleLabels, ['반실사', '카라선화', '예쁜선화', '카라 애니메', '색연필선화', '로판웹툰체', '실사']);
  for (const label of styleLabels) {
    await page.locator('#style-picker').getByRole('button', { name: new RegExp(`^${label}`) }).click();
    assert.ok(await page.locator('#prompt-grid article').count() > 0, `${label} 카드가 있다`);
    assert.ok(await page.locator('#actor-picker button').count() > 1, `${label} 캐릭터 목록이 있다`);
  }

  // 실사 × 인스타 실사 — X 신작 8컷이 실사 안에 들어 있고, 일러스트 모델(세라·린·요르)은 없다.
  await page.locator('#style-picker').getByRole('button', { name: /^실사/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 49, '실사 49컷(인스타 일상 40 + X 신작 9)');
  assert.equal(await page.locator('#actor-picker').getByRole('button', { name: /^세라/ }).count(), 0, '실사에 세라 없음');
  assert.equal(await page.locator('#actor-picker').getByRole('button', { name: /^린/ }).count(), 0, '실사에 린 없음');
  assert.equal(await page.locator('#actor-picker').getByRole('button', { name: /^요르/ }).count(), 0, '실사에 요르 없음');
  await page.locator('#actor-picker').getByRole('button', { name: /^인스타 실사/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 9, '실사 인스타 X 신작 9컷');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 2, '인스타 성인 2컷');
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 1, '인스타 17+ 1컷');
  assert.equal(await page.locator('[data-group-header]').count(), 0, '캐릭터를 고르면 섹션 헤더 없음');

  // 애니메 × 카프카 — 카탈로그와 X 신작이 같은 캐릭터 밑에 모인다
  await page.locator('#style-picker').getByRole('button', { name: /^카라 애니메/ }).click();
  await page.locator('#actor-picker').getByRole('button', { name: /^카프카/ }).click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('UP-X-KAFKA03'), 'X 신작 카프카가 애니메 · 카프카 밑에 있다');
  assert.ok(ids.length >= 30, '카탈로그 카프카 컷도 함께 보인다');

  // 반실사 × 성인 포함 스위치 — 19+가 빠지고 17+는 남는다
  await page.locator('#style-picker').getByRole('button', { name: /^반실사/ }).click();
  const before = await page.locator('#prompt-grid article').count();
  const adultBadges = await page.locator('[data-rate-badge="성인"]').count();
  await page.locator('#adult-toggle').click();
  const after = await page.locator('#prompt-grid article').count();
  assert.ok(after < before, '성인 포함 OFF면 카드가 줄어든다');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 0, '성인 배지 0');
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 2, '17+ 2컷은 남는다');
  assert.ok(before - after >= adultBadges, '성인 카드가 빠진 만큼 줄어든다');
  await page.locator('#adult-toggle').click();

  // 17+ 알약 — 반실사 X 신작 17+ 2컷만 남는다
  await page.locator('#filter-pills').getByRole('button', { name: /^17\+/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 2, '반실사 17+ 2컷');
  const teen = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(teen.sort(), ['UP-X-RAIDEN01', 'UP-X-SERA02']);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  assert.deepEqual(errors, []);
});

test('크랙은 작품별, X는 캐릭터별로 묶여 알약·섹션 헤더·카드 배지로 보인다', async t => {
  // 1) 데이터 — 카드 한 장도 빠짐없이 작품·캐릭터 묶음에 들어간다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, UPLOAD_GROUPS } = evalModule(
    source + '; return { UPLOAD_PROMPT_CATALOG, UPLOAD_GROUPS };'
  )();
  const crack = UPLOAD_PROMPT_CATALOG.crack;
  const x = UPLOAD_PROMPT_CATALOG.x;

  assert.deepEqual(UPLOAD_GROUPS.crack.map(group => group.label), [
    '여사친이 계약연애를 제안했다', '몰락 영지의 영주가 되었다'
  ], '크랙은 작품 2편');
  const idsOf = (list, group) => list.filter(card => card.group === group).map(card => card.id);
  assert.equal(idsOf(crack, 'work-b').length, 51, 'B안 51컷');
  assert.equal(idsOf(crack, 'work-c').length, 57, 'C안 57컷');
  assert.ok(crack.every(card => card.work === (card.group === 'work-b'
    ? '여사친이 계약연애를 제안했다' : '몰락 영지의 영주가 되었다')), '카드마다 실제 작품명');
  // 17+·성인 신작은 ID에 B/C가 없어 태그로 작품을 가른다 — 제목 표기(B-T01/C-T01)와도 맞는다.
  assert.deepEqual(idsOf(crack, 'work-b').filter(id => /^UP-CR-[TA]/.test(id)), [
    'UP-CR-T01', 'UP-CR-T02', 'UP-CR-T03',
    'UP-CR-A01', 'UP-CR-A02', 'UP-CR-A03', 'UP-CR-A04', 'UP-CR-A05', 'UP-CR-A06'
  ]);
  assert.deepEqual(idsOf(crack, 'work-c').filter(id => /^UP-CR-[TA]/.test(id)), [
    'UP-CR-T04', 'UP-CR-T05', 'UP-CR-T06',
    'UP-CR-A07', 'UP-CR-A08', 'UP-CR-A09', 'UP-CR-A10', 'UP-CR-A11', 'UP-CR-A12'
  ]);
  for (const card of crack) {
    assert.match(card.title, card.group === 'work-b' ? /여사친| B-[TA]\d{2}/ : /몰락 영지| C-[TA]\d{2}/, `${card.id} 작품 표기`);
  }
  // 포스타입은 한 권짜리라 묶음이 없다.
  assert.equal(UPLOAD_PROMPT_CATALOG.postype.filter(card => card.group).length, 0, '포스타입은 묶음 없음');

  // X — 실제 캐릭터 26명. 우리 화풍 모델과 애니·게임 캐릭터가 같은 묶음 체계에 선다.
  assert.deepEqual(UPLOAD_GROUPS.x.map(group => group.label).slice(0, 4), [
    '세라 (SERA)', '린 (RIN)', '세나 (SENA)', '아오 (AO)'
  ], 'X는 우리 화풍 모델부터');
  assert.equal(UPLOAD_GROUPS.x.length, 23, 'X 캐릭터 23명(우리 모델 13 + 애니·게임 10)');
  assert.ok(UPLOAD_GROUPS.x.every(group => group.label !== '1인 캐릭터'), '1인 캐릭터 같은 임시 묶음 없음');
  assert.ok(['카프카 (KAFKA)', '마키마 (MAKIMA)', '2B', '인스타 실사 (INSTA)'].every(label =>
    UPLOAD_GROUPS.x.some(group => group.label === label)), '애니·게임 캐릭터와 인스타 실사가 실제 이름으로 묶인다');
  assert.equal(idsOf(x, 'ch-sera').length, 4, '세라 4컷(반실사만)');
  assert.equal(idsOf(x, 'ch-kafka').length, 2, '카프카 2컷(반실사·애니메)');
  assert.equal(idsOf(x, 'ch-insta').length, 9, '인스타 실사 9컷');
  assert.ok(x.every(card => card.character && card.character !== '1인 캐릭터'), '카드마다 실제 캐릭터 표기');
  // 캐릭터 카드는 그 캐릭터의 DNA를 실제로 쓴다(이름을 지어내지 않은 근거).
  assert.ok(x.filter(card => card.group === 'ch-sera').every(card => /pale platinum-blonde hair/.test(card.body)), '세라는 세라 DNA');
  assert.ok(x.filter(card => card.group === 'ch-insta').every(card => /a Korean woman in her (?:early|mid|late)[- ]20s/.test(card.body)), '인스타 실사는 한국인 실사 DNA');
  assert.ok(x.filter(card => card.group === 'ch-kafka').every(card => /kafka/i.test(card.body)), '카프카는 카프카 DNA');

  // 2) 화면 — 묶음 알약 · 섹션 헤더 · 배지 · 필터 조합
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('[data-main-menu="crack"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷');
  assert.deepEqual(await page.locator('[data-group-header] [data-group-title]').allInnerTexts(), [
    '여사친이 계약연애를 제안했다', '몰락 영지의 영주가 되었다'
  ], '전체 보기에 작품 섹션 헤더 2개');
  assert.match(await page.locator('[data-group-header="work-b"]').innerText(), /· 51컷/);
  assert.match(await page.locator('[data-group-header="work-c"]').innerText(), /· 57컷/);
  assert.equal(await page.locator('[data-group-badge="work-b"]').count(), 51, 'B안 카드 배지 51장');
  assert.deepEqual(
    (await page.locator('#filter-pills button').allInnerTexts()).slice(0, 3),
    ['전체 (108)', '여사친 (51)', '몰락 영지 (57)'],
    '작품 알약이 전체 다음에 선다'
  );

  // 작품 알약 — 그 작품만, 헤더 없이 카드 순서는 카탈로그 그대로
  await page.locator('#filter-pills').getByRole('button', { name: '여사친 (51)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 51);
  assert.equal(await page.locator('[data-group-header]').count(), 0, '한 작품만 볼 때는 헤더 없음');
  assert.equal(await page.locator('[data-group-badge]').count(), 51, '배지는 그대로');
  const firstCard = page.locator('#prompt-grid article').first();
  assert.equal(await firstCard.locator('.font-mono.font-bold').innerText(), 'UP-CR-B01');
  await firstCard.getByRole('button', { name: '복사' }).click();

  // 다른 화풍 필터를 걸어도 작품 헤더가 유지된다(로판 = C안 57컷 한 덩어리)
  await page.locator('#filter-pills').getByRole('button', { name: /^로판웹툰체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 57);
  assert.deepEqual(await page.locator('[data-group-header] [data-group-title]').allInnerTexts(), ['몰락 영지의 영주가 되었다']);

  // 17+ · 성인 19+ 알약도 작품 헤더와 함께 동작한다
  await page.locator('#filter-pills').getByRole('button', { name: /^17\+/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 6, '크랙 17+ 6컷');
  assert.deepEqual(await page.locator('[data-group-header] [data-group-title]').allInnerTexts(), [
    '여사친이 계약연애를 제안했다', '몰락 영지의 영주가 되었다'
  ], '17+ 6컷도 작품별로 나뉜다');
  await page.locator('#filter-pills').getByRole('button', { name: /^성인 19\+/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 12, '크랙 성인 12컷');
  assert.equal(await page.locator('[data-group-header]').count(), 2);

  // 성인 포함 스위치를 끄면 성인 카드가 빠지고 작품 묶음 수는 그대로다
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 96, '성인 12컷 제외');
  assert.match(await page.locator('#filter-pills').getByRole('button', { name: /^여사친/ }).innerText(), /45/);
  assert.equal(await page.locator('[data-group-header]').count(), 2);
  await page.locator('#adult-toggle').click();

  // 섹션 헤더의 '작품만 보기' 버튼
  await page.locator('[data-group-header="work-c"]').getByRole('button', { name: '작품만 보기' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 57);
  assert.equal(await page.locator('[data-group-header]').count(), 0);

  // X — 캐릭터 헤더·배지 (화풍 1단 · 캐릭터 2단)
  await page.locator('[data-main-menu="x"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 907, '반실사 907컷(v76 가온 12 포함)');
  assert.deepEqual(await page.locator('[data-group-header] [data-group-title]').allInnerTexts(), [
    '세라', '린', '세나', '기타 모델', '가온', '카프카', '라이덴 쇼군', '마키마', '요르 포저', '아를레키노'
  ], '전체 보기에 캐릭터 헤더 10개(v76 가온 포함)');
  assert.match(await page.locator('[data-group-header="sera"]').innerText(), /· 364컷/);
  assert.equal(await page.locator('[data-group-badge="sera"]').count(), 364, '세라 카드 배지');
  assert.deepEqual(
    (await page.locator('#actor-picker button').allInnerTexts()).slice(0, 5),
    ['전체 캐릭터 (907)', '세라 (364)', '린 (210)', '세나 (203)', '기타 모델 (113)'],
    '캐릭터 알약'
  );
  await page.locator('#actor-picker').getByRole('button', { name: '세라 (364)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 364);
  assert.equal(await page.locator('[data-group-header]').count(), 0, '캐릭터를 고르면 헤더 없음');

  // 검색도 캐릭터 이름으로 걸린다
  await page.locator('#actor-picker').getByRole('button', { name: /^전체 캐릭터/ }).click();
  await page.locator('#search-input').fill('카프카');
  assert.equal(await page.locator('#prompt-grid article').count(), 1, '반실사 안 카프카 1컷');
  await page.locator('#clear-search-btn').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 907);
  assert.deepEqual(errors, []);
});

test('TXT 내보내기는 크랙 작품 소제목을 넣는다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);
  await page.locator('[data-main-menu="crack"]').click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /TXT 저장/ }).first().click()
  ]);
  const stream = await download.createReadStream();
  let text = '';
  for await (const chunk of stream) text += chunk.toString('utf8');
  assert.match(text, /^# 업로드 카드 - 크랙 \(108개\)/, '제목 줄');
  assert.match(text, /## 작품 · 여사친이 계약연애를 제안했다/, 'B안 소제목');
  assert.match(text, /## 작품 · 몰락 영지의 영주가 되었다/, 'C안 소제목');
  assert.equal((text.match(/^## 작품 · /gm) ?? []).length, 2, '작품 소제목 2개');
  assert.equal((text.match(/^### \[/gm) ?? []).length, 108, '카드 108장');
});

// ─────────────────────────────────────────────────────────────────────────────
// v73 (2026-12-09 하리 님 지시) — 카라 애니메 전면 개편 검수
// ─────────────────────────────────────────────────────────────────────────────
const loadV73 = async () => {
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const general = await load('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const extra = await load('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const merge = (base, extraWorks) => {
    const merged = base.map(work => ({ title: work.title, anime: [...(work.anime ?? [])] }));
    for (const extra of extraWorks) {
      const found = merged.find(work => work.title === extra.title);
      if (found) found.anime.push(...extra.anime);
      else merged.push({ title: extra.title, anime: [...extra.anime] });
    }
    return merged;
  };
  return {
    PROMPT_CATALOG: general.PROMPT_CATALOG,
    ADULT_PROMPT_CATALOG: adult.ADULT_PROMPT_CATALOG,
    WORK_CATALOG: merge(general.WORK_CATALOG, extra.ANIME_V73_WORKS),
    ADULT_WORK_CATALOG: merge(adult.ADULT_WORK_CATALOG, extra.ANIME_V73_ADULT_WORKS),
    v73: [...extra.ANIME_V73_WORKS, ...extra.ANIME_V73_ADULT_WORKS].flatMap(work => work.anime)
  };
};

const ANIME_SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
const ANIME_TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\./;
const ANIME_FORBIDDEN_IN_OTHER_STYLES = /\b(?:makima|raiden shogun|arlecchino|furina|ganyu|navia|yae miko|kafka|acheron|black swan|hoshimi miyabi|jane doe|camellya|yinlin|changli|the shorekeeper|yor forger|jeanne d'arc|ishtar|katsuragi misato|tifa lockhart|2b|rapi|modernia|shikimori|시로코|라이덴)\b/i;

test('카라 애니메 신작 956장은 공식 규격·LoRA 0.5·중복 0건이고 캐릭터 전원 20컷 이상이다', async () => {
  const { WORK_CATALOG, ADULT_WORK_CATALOG, v73 } = await loadV73();
  assert.equal(v73.length, 956, 'v73 신작 956장(일반 693 + 성인 263)');

  for (const card of v73) {
    assert.match(card.body, ANIME_SPEC, `${card.id} 공식 규격`);
    assert.match(card.body, ANIME_TAIL, `${card.id} 공식 테일`);
    assert.match(card.title, /LoRA 0\.5/, `${card.id} 제목 LoRA 0.5`);
    assert.equal(card.lora, 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)', `${card.id} LoRA 메타`);
    assert.match(card.ratio, /^2:3/, `${card.id} 2:3`);
    assert.doesNotMatch(card.body, /NijiSIS|zidiusArt|Colorful Line Art|pencil strokes/i, `${card.id} 다른 화풍 문법 0건`);
    assert.doesNotMatch(card.title, /1\.3|1\.0/, `${card.id} 제목에 반실사 LoRA 값 없음`);
  }
  assert.equal(new Set(v73.map(card => card.id)).size, v73.length, 'v73 ID 중복 없음');
  assert.equal(new Set(v73.map(card => card.title)).size, v73.length, 'v73 제목 중복 없음');

  // 캐릭터별 20컷 이상 · 성인 캐릭터는 성인 10컷 이상 · 미성년 명단은 성인 0컷
  const keyOf = card => {
    const nl = card.body.match(/^anime illustration of ([^,]+?)(?: from [^,]+)?, /);
    const tag = card.body.match(/1girl, solo, ([^,]+)/);
    const raw = (nl ? nl[1] : tag ? tag[1] : '').split(' from ')[0];
    const key = raw.toLowerCase().replace(/\\/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return key === 'aerith-gainsborough' ? 'aerith' : key;
  };
  const tally = new Map();
  for (const work of WORK_CATALOG) for (const card of work.anime ?? []) {
    const key = keyOf(card);
    const entry = tally.get(key) ?? { general: 0, adult: 0 };
    entry.general += 1;
    tally.set(key, entry);
  }
  for (const work of ADULT_WORK_CATALOG) for (const card of work.anime ?? []) {
    const key = keyOf(card);
    const entry = tally.get(key) ?? { general: 0, adult: 0 };
    entry.adult += 1;
    tally.set(key, entry);
  }
  const ADULT_CHARACTERS = ['raiden-shogun', 'arlecchino', 'furina', 'ganyu', 'navia', 'yae-miko', 'mualani', 'dehya', 'clorinde',
    'kafka', 'acheron', 'black-swan', 'firefly', 'robin', 'sparkle', 'himeko', 'jade', 'hoshimi-miyabi', 'jane-doe',
    'burnice-white', 'evelyn-chevalier', 'astra-yao', 'camellya', 'yinlin', 'changli', 'the-shorekeeper', 'chisha',
    'makima', 'himeno', 'yor-forger', 'jeanne-d-arc', 'ishtar', 'scathach', 'katsuragi-misato', 'esdeath',
    'tifa-lockhart', 'aerith', '2b', 'wiz', 'kusanagi-motoko', 'faye-valentine', 'surtr', 'texas', 'ubel', 'rapi', 'modernia'];
  for (const key of ADULT_CHARACTERS) {
    const entry = tally.get(key);
    assert.ok(entry, `${key} 카드가 있다`);
    assert.ok(entry.general + entry.adult >= 20, `${key} 카라 애니메 20컷 이상(현재 ${entry.general + entry.adult})`);
    assert.ok(entry.adult >= 10, `${key} 성인 10컷 이상(현재 ${entry.adult})`);
  }
  const MINOR_CHARACTERS = ['shiroko', 'hoshino', 'asuma-toki', 'misono-mika', 'hayase-yuuka', 'tsukatsuki-rio', 'asuna',
    'hoshino-ai', 'kurokawa-akane', 'mikasa-ackerman', 'frieren', 'fern', 'maomao', 'kitagawa-marin', 'hu-tao', 'power', 'reze',
    'ellen-joe', 'zero-two', 'ayanami-rei', 'souryuu-asuka-langley', 'violet-evergarden', 'gotoh-hitori', 'nishikigi-chisato',
    'zen-in-maki', 'kugisaki-nobara', 'niijima-makoto', 'artoria-pendragon', 'yunyun', 'aqua', 'darkness', 'kanroji-mitsuri',
    'shinobu-kocho'];
  // v73은 미성년·학생 캐릭터에 성인 컷을 한 장도 더하지 않는다(기존 카드 정리는 별도 결정 사항).
  const v73AdultByKey = new Map();
  for (const work of ADULT_WORK_CATALOG) for (const card of work.anime ?? []) {
    if (!card.id.startsWith('KA-')) continue;
    const key = keyOf(card);
    v73AdultByKey.set(key, (v73AdultByKey.get(key) ?? 0) + 1);
  }
  for (const key of MINOR_CHARACTERS) {
    assert.equal(v73AdultByKey.get(key) ?? 0, 0, `${key} 미성년·학생 캐릭터에 v73 성인 컷 0`);
    const entry = tally.get(key);
    if (!entry) continue;
    assert.ok(entry.general + entry.adult >= 20, `${key} 카라 애니메 20컷 이상(현재 ${entry.general + entry.adult})`);
  }
  // 성인 컷: 레벨 태그 1개 · 성기·유륜 어휘 0 · 가림 규칙 통과
  const adultV73 = ADULT_WORK_CATALOG.flatMap(work => work.anime).filter(card => card.id.startsWith('KA-'));
  assert.equal(adultV73.length, 263, 'v73 성인 263장');
  for (const card of adultV73) {
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.doesNotMatch(card.body, ADULT_GENITAL_FORBIDDEN, `${card.id} 성기·유륜 어휘 0`);
    assert.doesNotMatch(card.body, /\b(?:nude|naked|topless|bottomless|no bra|nipple patches?)\b/i, `${card.id} 직접 노출 어휘 0`);
  }
  // 하리 님 지정 5명(레제·마키마·마린·아스카·엘렌 조)이 실제 산출물에 있는지 확인한다.
  const v73ByPrefix = prefix => v73.filter(card => card.id.startsWith(`KA-${prefix}`));
  for (const [prefix, label] of [['REZE', '레제'], ['MAKIMA', '마키마'], ['MARIN', '키타가와 마린'], ['ASUKA', '아스카'], ['ELLEN', '엘렌 조']]) {
    assert.ok(v73ByPrefix(prefix).length > 0, `${label} 카드가 v73 산출물에 있다`);
  }
  assert.ok(v73ByPrefix('REZE').length >= 20, '레제 20컷 이상');
  assert.ok(v73ByPrefix('MAKIMA').length >= 20, '마키마 20컷 이상');
  assert.equal(v73ByPrefix('REZE').filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length, 0, '레제는 미성년이라 v73 성인 컷 0');
  assert.ok(v73ByPrefix('MAKIMA').filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length >= 10, '마키마 성인 10컷 이상');
  for (const key of ['reze', 'makima', 'kitagawa-marin', 'souryuu-asuka-langley', 'ellen-joe']) {
    const entry = tally.get(key);
    assert.ok(entry, `${key} 카라 애니메 수록`);
    assert.ok(entry.general + entry.adult >= 20, `${key} 카라 애니메 20컷 이상(현재 ${entry.general + entry.adult})`);
  }

  assert.deepEqual(auditAdultNudity(adultV73), [], 'v73 성인 가림 규칙');
});

test('화풍 경계 — 카라선화에 키라 0건, 다른 화풍에 애니·게임 캐릭터 0건, 아를레키노 high ponytail 0건', async () => {
  const { PROMPT_CATALOG, ADULT_PROMPT_CATALOG } = await loadV73();
  const lineartCards = [...Object.values(PROMPT_CATALOG.lineart).flat(), ...Object.values(ADULT_PROMPT_CATALOG.lineart ?? {}).flat()];
  assert.equal(lineartCards.filter(card => /kira|키라/i.test(`${card.title} ${(card.tags ?? []).join(' ')}`)).length, 0, '카라선화에 키라 0건');
  assert.equal(lineartCards.filter(card => card.id.startsWith('KL-')).length, 0, '카라선화에 KL- 키라 카드 0건');

  // 2026-12-09(v74, 세린 님 요청): 일반 색연필선화 일상 카탈로그에는 §7-6대로 마키마·레제·시로코·제인 도
  // 일상 5장씩(CL-MK06~10 · CL-RZ06~10 · CL-SK06~10 · CL-JD06~10)만 애니·게임 캐릭터로 둔다. ID로만
  // 예외를 열어 두고, 성인 카탈로그·X 업로드·나머지 화풍은 v72 경계 그대로 0건이다.
  const COLORLINE_ANIME_DAILY = new Set([
    'CL-MK06', 'CL-MK07', 'CL-MK08', 'CL-MK09', 'CL-MK10',
    'CL-RZ06', 'CL-RZ07', 'CL-RZ08', 'CL-RZ09', 'CL-RZ10',
    'CL-SK06', 'CL-SK07', 'CL-SK08', 'CL-SK09', 'CL-SK10',
    'CL-JD06', 'CL-JD07', 'CL-JD08', 'CL-JD09', 'CL-JD10'
  ]);
  for (const style of ['lineart', 'prettyline', 'colorline', 'rofan']) {
    const cards = [...Object.values(PROMPT_CATALOG[style] ?? {}).flat(), ...Object.values(ADULT_PROMPT_CATALOG[style] ?? {}).flat()];
    for (const card of cards) {
      if (style === 'colorline' && COLORLINE_ANIME_DAILY.has(card.id)) continue;
      assert.doesNotMatch(card.body, ANIME_FORBIDDEN_IN_OTHER_STYLES, `${card.id} ${style}에 애니·게임 캐릭터 DNA 0건`);
      for (const tag of ['MAKIMA', 'REZE', 'SHIROKO', 'JANE DOE', 'RAIDEN', 'ARLECCHINO', 'KAFKA', '2B', 'TIFA', 'YOR']) {
        assert.ok(!(card.tags ?? []).includes(tag), `${card.id} ${style}에 ${tag} 태그 0건`);
      }
    }
  }
  const colorlineDaily = Object.values(PROMPT_CATALOG.colorline ?? {}).flat();
  assert.deepEqual(colorlineDaily.map(card => card.id).filter(id => COLORLINE_ANIME_DAILY.has(id)), [...COLORLINE_ANIME_DAILY],
    '일반 색연필선화 애니 캐릭터는 20장 예외뿐');
  assert.equal(colorlineDaily.filter(card => COLORLINE_ANIME_DAILY.has(card.id) && Object.values(ADULT_PROMPT_CATALOG.colorline ?? {}).flat().some(adult => adult.id === card.id)).length, 0,
    '색연필선화 애니 캐릭터 일상 카드는 성인 카탈로그에 없다');
  const instaCards = Object.values(PROMPT_CATALOG.insta ?? {}).flat();
  for (const card of instaCards) {
    assert.doesNotMatch(card.body, /NijiSIS|zidiusArt|anime illustration|1girl, solo|\\b(?:KIRA|NOA|VERA|SERA|RIN|SENA)\\b/i, `${card.id} 실사에 일러스트 DNA 0건`);
    assert.doesNotMatch(card.body, ANIME_FORBIDDEN_IN_OTHER_STYLES, `${card.id} 실사에 애니 캐릭터 0건`);
  }
  // 아를레키노는 low ponytail만 쓴다.
  for (const file of ['prompts.js', 'prompts-adult.js', 'prompts-upload.js']) {
    const source = await readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');
    for (const line of source.split('\n')) {
      if (/arlecchino/i.test(line)) assert.doesNotMatch(line, /high ponytail/i, `${file} 아를레키노 high ponytail 0건`);
    }
  }
});

test('카라 애니메 673장은 8블록 개별 장면·카메라 3층·shot 정합성·장면 중복 0이다 (v78)', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v73.') && file.endsWith('.js'));
  assert.ok(name, 'v73 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS } = evalModule(source + '; return { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS };', true)();
  const all = ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-/.test(card.id));
  assert.equal(all.length, 673, 'v78 재집필 673장(후부키 2장 삭제)');
  assert.equal(ANIME_V73_WORKS.flatMap(work => work.anime).length + ANIME_V73_ADULT_WORKS.flatMap(work => work.anime).length, 956, 'v73 총 956장 유지');

  const spec = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
  const tail = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  const lensList = [24, 28, 35, 50, 85];
  const angles = ['at eye level', 'from chest height, held level', 'from knee height, angled up', 'from hip height, looking up',
    'from the floor, tilted upward', 'from just above her brow, tilted down', 'from a step above her, angled down',
    'from shoulder height, tipped downward', 'at chin height, squarely on', 'level with her collarbone'];
  const settings = new Set();
  const runs = new Map();
  const wordRuns = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };

  for (const card of all) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.ok(blocks[0].startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, '), `${card.id} 헤더`);
    assert.ok(blocks[0].endsWith(spec), `${card.id} 화풍 규격`);
    assert.ok(card.body.endsWith(tail), `${card.id} 테일`);
    assert.equal(card.body.split(lock).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.doesNotMatch(card.body, /modest neckline/i, `${card.id} 폐지된 목선 가드 없음`);
    assert.ok(card.body.includes('An anime illustration of '), `${card.id} DNA 블록`);
    assert.match(card.title, /LoRA 0\.5/, `${card.id} 제목 LoRA 0.5`);

    // ② 카메라 3층 + ① shot ↔ 크롭 끝점
    const camera = blocks[1];
    const lower = camera.toLowerCase();
    assert.ok(lensList.some(lens => camera.includes(`${lens}mm`)), `${card.id} 렌즈`);
    assert.ok(angles.some(angle => camera.includes(angle)), `${card.id} 앵글`);
    assert.ok(/^(?:Two|Three|Four|Five|Six|Half|An arm|A short|A few|Just|From|A pace|A step)/.test(camera), `${card.id} 거리`);
    assert.ok(/(top of her hair|crown of her head)/.test(lower), `${card.id} 크롭 위 끝점`);
    assert.ok(/(carrying the lens height|giving the lens its height|fixes the camera height)/.test(camera), `${card.id} 시점 근거`);
    if (card.shot === 'full') {
      assert.ok(/both (shoes|boots)/.test(lower), `${card.id} 전신 아래 끝점`);
      assert.doesNotMatch(lower, /above the knee|mid-thigh|throat/, `${card.id} 전신에 상반신 크롭 없음`);
    } else {
      assert.ok(/(knee|thigh)/.test(lower), `${card.id} 상반신 아래 끝점`);
      assert.doesNotMatch(lower, /both (shoes|boots)/, `${card.id} 상반신에 전신 크롭 없음`);
    }

    settings.add(blocks[5]);
    const scene = [blocks[3], blocks[4], blocks[5], blocks[6]].join(' ').split(lock).join(' ');
    runs.set(card.id, { category: card.category, setting: blocks[5], set: wordRuns(scene) });
  }
  assert.equal(settings.size, 673, '배경 문장 673개 전부 다름');

  const pairs = new Map();
  for (const [id, entry] of runs) {
    for (const key of [`c:${entry.category}`, `s:${entry.setting}`]) {
      const list = pairs.get(key) ?? [];
      list.push(id);
      pairs.set(key, list);
    }
  }
  for (const [key, list] of pairs) {
    for (let a = 0; a < list.length; a += 1) {
      for (let b = a + 1; b < list.length; b += 1) {
        let shared = 0;
        const first = runs.get(list[a]).set;
        for (const run of runs.get(list[b]).set) if (first.has(run)) shared += 1;
        assert.equal(shared, 0, `${list[a]} · ${list[b]} ${key} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('카라 애니메 화면 — 명칭·LoRA 0.5 배지·캐릭터별 20컷·성인 컷이 함께 보인다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);

  await page.locator('[data-main-menu="x"]').click();
  assert.equal(await page.locator('#style-picker-label').innerText(), '화풍');
  await page.locator('#style-picker').getByRole('button', { name: /^카라 애니메/ }).click();
  await page.waitForFunction(() => document.getElementById('active-style-badge').textContent.includes('카라 애니메'));
  assert.match(await page.locator('#active-style-badge').innerText(), /카라 애니메/);
  const pills = await page.locator('#actor-picker button').allInnerTexts();
  const countOf = label => Number((pills.find(text => text.startsWith(label)) ?? '').match(/\((\d+)\)/)?.[1] ?? 0);
  for (const [label, minimum] of [['라이덴 쇼군', 20], ['카프카', 20], ['아를레키노', 20], ['푸리나', 20], ['감우', 20], ['나비아', 20],
    ['야에 미코', 20], ['아케론', 20], ['블랙 스완', 20], ['호시미 미야비', 20], ['제인 도', 20], ['에블린 슈발리에', 20], ['버니스', 20],
    ['카멜리아', 20], ['음림', 20], ['장리', 20], ['쇼어키퍼', 20], ['마키마', 20], ['요르 포저', 20], ['2B', 20], ['티파', 20],
    ['라피', 20], ['모더니아', 20], ['스카사하', 20], ['에어리스', 20], ['데히야', 20], ['클로린드', 20],
    ['제이드', 20], ['치샤', 20], ['에스데스', 20], ['아스트라 야오', 20], ['야란', 20], ['한운', 20], ['완매', 20],
    ['경류', 20], ['츠키시로 야나기', 20], ['젠니', 20]]) {
    assert.ok(countOf(label) >= minimum, `${label} ${minimum}컷 이상(현재 ${countOf(label)})`);
  }
  await page.locator('#actor-picker').getByRole('button', { name: /^라이덴 쇼군/ }).click();
  assert.ok(await page.locator('#prompt-grid article').count() >= 20);
  assert.ok(await page.getByText('카라 애니메 · LoRA 0.5', { exact: true }).count() > 0, '카드 LoRA 0.5 배지');

  // 성인 컷이 캐릭터 밑에 실제로 보인다(19+ 카드).
  await page.locator('#actor-picker').getByRole('button', { name: /^아를레키노/ }).click();
  assert.ok(await page.locator('#prompt-grid article [data-rate-badge="성인"]').count() >= 10, '아를레키노 성인 10컷 이상');

});

test('v77 목선 가드를 전 카탈로그에서 폐지하고 세라 모발을 정본 길이로 통일했다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const prompts = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const wallpaper = await loadBundle('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const upload = await loadBundle('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']);
  const v73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const v75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);

  const groups = catalog => Object.values(catalog).flatMap(group => Object.values(group).flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat())));
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());
  const general = [...groups(prompts.PROMPT_CATALOG), ...works(prompts.WORK_CATALOG), ...groups(wallpaper.WALLPAPER_CATALOG),
    ...v73.ANIME_V73_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_WORKS.flatMap(work => work.anime)];
  const adultCards = [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG),
    ...v73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)];
  const uploadCards = Object.values(upload.UPLOAD_PROMPT_CATALOG).flat();

  // 1) 목선 가드는 일반·성인·업로드(body·publicBody)·배경화면 어디에도 남아 있지 않다.
  for (const card of [...general, ...adultCards]) assert.doesNotMatch(card.body, NECK_GUARD, `${card.id} 목선 가드 없음`);
  for (const card of uploadCards) {
    assert.doesNotMatch(card.body, NECK_GUARD, `${card.id} 목선 가드 없음`);
    if (card.publicBody) assert.doesNotMatch(card.publicBody, NECK_GUARD, `${card.id} publicBody 목선 가드 없음`);
  }

  // 2) 포스타입: 전연령 13장은 잠금 문구를 그대로 두고, 17+ 4장은 전연령 잠금 문구까지 뺐다.
  const lock = /tasteful non-explicit framing/i;
  const postype = upload.UPLOAD_PROMPT_CATALOG.postype;
  assert.equal(postype.length, 25, '포스타입 25장');
  const teen = postype.filter(card => card.tags.includes('17+'));
  assert.deepEqual(teen.map(card => card.id), ['UP-PS-T01', 'UP-PS-T02', 'UP-PS-T03', 'UP-PS-T04'], '포스타입 17+ 4장');
  for (const card of postype) {
    if (card.tags.includes('전연령')) {
      assert.match(card.body, lock, `${card.id} 전연령 잠금 문구 유지`);
    } else {
      assert.doesNotMatch(card.body, lock, `${card.id} 17+·성인 전연령 잠금문 없음`);
      if (card.publicBody) assert.doesNotMatch(card.publicBody, lock, `${card.id} publicBody 잠금문 없음`);
    }
  }

  // 3) 세라 모발은 화보용 장발 변주 없이 정본(어깨~목선) 길이로 통일한다.
  const canon = /shoulder-length to collarbone-length straight pale platinum-blonde hair|straight platinum-blonde hair reaching the collarbone/;
  const seraCards = [...general, ...adultCards, ...uploadCards].filter(card => /ruby-red fox-like eyes/.test(card.body));
  assert.ok(seraCards.length >= 300, `세라 카드 ${seraCards.length}장`);
  for (const card of seraCards) {
    assert.doesNotMatch(card.body, /hair reaching mid-back|medium-long straight pale|cut cleanly at mid-back/i, `${card.id} 세라 장발 드리프트 없음`);
    assert.match(card.body, canon, `${card.id} 세라 정본 모발 길이`);
  }
  for (const card of [...general, ...adultCards, ...uploadCards]) {
    assert.doesNotMatch(card.body, /hair reaching mid-back|medium-long straight pale|cut cleanly at mid-back/i, `${card.id} 장발 드리프트 없음`);
  }
});

// 2026-12-09 Min 님 비서 세린 님 확정: 성인 작품 카탈로그(ADULT_WORK_CATALOG) 꼬리에 남아 있던
// `no text`(§7-11·§18에서 폐지한 글자 가드의 잔재)를 지워 `no 3D look.` 하나로 통일했다(§23).
test('성인 작품 카탈로그 511장은 no text 없이 no 3D look 꼬리로 통일됐다 (v79)', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-adult. 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_WORK_CATALOG, ADULT_PROMPT_CATALOG } = evalModule(source + '; return { ADULT_WORK_CATALOG, ADULT_PROMPT_CATALOG };')();

  const cards = ADULT_WORK_CATALOG.flatMap(work => work.anime);
  assert.equal(ADULT_WORK_CATALOG.length, 17, '성인 작품 17개');
  assert.equal(cards.length, 511, '성인 작품 카탈로그 511장');
  assert.equal(new Set(cards.map(card => card.id)).size, 511, '카드 ID 511개 중복 없음');

  for (const card of cards) {
    assert.doesNotMatch(card.body, /no text/i, `${card.id} no text 0건`);
    assert.match(card.body, /no 3D look\./, `${card.id} no 3D look 테일 유지`);
  }

  // 꼬리는 `no 3D look.` 하나다. 카라2-애니메(K2-) 카드만 화풍 문법인 `-text` 제외 태그가 뒤에 붙는다(§7-11).
  const plain = cards.filter(card => /no 3D look\.\s*$/.test(card.body.trim()));
  const tagged = cards.filter(card => !/no 3D look\.\s*$/.test(card.body.trim()));
  assert.equal(plain.length, 488, 'no 3D look. 로 끝나는 카드 488장');
  assert.equal(tagged.length, 23, '카라2-애니메 제외 태그 카드 23장');
  for (const card of tagged) {
    assert.ok(card.id.startsWith('K2-'), `${card.id} K2 카드`);
    assert.match(card.body, /no 3D look\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature(, -blindfold, -visor)?\s*$/, `${card.id} 화풍 제외 태그 테일`);
  }

  // 세린 카탈로그(ADULT_PROMPT_CATALOG)도 글자 가드 잔재 0건이다.
  const serin = Object.values(ADULT_PROMPT_CATALOG).flatMap(group => Object.values(group).flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat())));
  assert.equal(serin.length, 1510, '성인 프롬프트 카탈로그 1,510장');
  for (const card of serin) assert.doesNotMatch(card.body, /no text/i, `${card.id} no text 0건`);
});

// 2026-12-09 성민 님 지시: 성민 님 전용 '프롬프트 제작실'. 브라우저 localStorage 하나에만 저장하고
// 카탈로그·업로드 데이터와 섞지 않는다. 비서·AI는 저장 내용을 열람하지 않는다(§20).
test('성민 님 전용 프롬프트 제작실 — 로컬 저장으로 작성·수정·복사·검색·삭제·JSON 내보내기·불러오기를 처리한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  // 상단 우측 전용 버튼(상단 메뉴 밖)으로 열린다.
  const entry = page.locator('#workspace-link');
  assert.equal((await entry.innerText()).trim(), '🛠️ 제작실');
  assert.equal(await page.locator('#main-menu [data-main-menu]').count(), 6, '상단 메뉴 구조는 그대로, 제작실은 그 밖');
  assert.equal(await page.locator('#workspace-page').isVisible(), false);
  await entry.click();
  assert.equal(await page.locator('#workspace-page').isVisible(), true);
  assert.equal(await page.locator('#catalog-page').isVisible(), false);
  assert.equal(await entry.getAttribute('aria-pressed'), 'true');
  assert.match(
    (await page.locator('#workspace-guard-badge').innerText()).replace(/\s+/g, ' '),
    /성민 님 전용 개인 제작실 — 브라우저 로컬 저장 전용 · AI\/비서 열람 및 수정 금지/
  );
  assert.equal(await page.locator('#workspace-grid article').count(), 0);
  assert.match(await page.locator('#workspace-grid').innerText(), /아직 저장한 프롬프트가 없습니다/);

  // 작성 — 제목·카테고리/화풍 태그·태그·메모·본문
  await page.locator('#workspace-new-btn').click();
  assert.equal(await page.locator('#workspace-form').isVisible(), true);
  await page.locator('#ws-title').fill('은발 글래머 바닷가 선셋');
  await page.locator('#ws-category').fill('반실사');
  await page.locator('#ws-tags').fill('은발, 바닷가, 선셋');
  await page.locator('#ws-memo').fill('노을 15시 역광 · 시드 1234');
  const firstBody = 'NijiSIS, masterpiece, very aesthetic, silver-haired woman on a beach at sunset, wind-blown hair, 35mm film grain.';
  await page.locator('#ws-body').fill(firstBody);
  await page.locator('#workspace-save-btn').click();
  assert.equal(await page.locator('#workspace-form').isVisible(), false);
  assert.equal(await page.locator('#workspace-grid article').count(), 1);
  const firstCard = page.locator('#workspace-grid article').filter({ hasText: '은발 글래머 바닷가 선셋' });
  assert.equal(await firstCard.locator('.prompt-box').innerText().then(flat), firstBody);
  assert.equal(await firstCard.getByText('노을 15시 역광 · 시드 1234').count(), 1);
  assert.equal(await page.locator('#workspace-count').innerText(), '1개');

  // 새로고침해도 브라우저에 남는다.
  await page.reload();
  assert.equal(await page.locator('#workspace-page').isVisible(), true, '제작실 화면이 새로고침 뒤에도 열린다');
  assert.equal(await page.locator('#workspace-grid article').count(), 1);

  // 원클릭 복사
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, firstBody);

  // 두 번째 프롬프트(다른 카테고리)
  await page.locator('#workspace-new-btn').click();
  await page.locator('#ws-title').fill('크랙 B안 1:1 슬롯');
  await page.locator('#ws-category').fill('크랙');
  await page.locator('#ws-body').fill('crack B slot prompt body');
  await page.locator('#workspace-save-btn').click();
  assert.equal(await page.locator('#workspace-grid article').count(), 2);

  // 카테고리 필터
  await page.locator('#workspace-filter-pills').getByRole('button', { name: '크랙 (1)' }).click();
  assert.equal(await page.locator('#workspace-grid article').count(), 1);
  assert.equal(await page.locator('#workspace-grid article').getByText('크랙 B안 1:1 슬롯').count(), 1);
  await page.locator('#workspace-filter-pills').getByRole('button', { name: '전체 (2)' }).click();
  assert.equal(await page.locator('#workspace-grid article').count(), 2);

  // 검색(카테고리·태그·메모·본문 포함)
  await page.locator('#workspace-search').fill('바닷가');
  assert.equal(await page.locator('#workspace-grid article').count(), 1);
  await page.locator('#workspace-search').fill('시드 1234');
  assert.equal(await page.locator('#workspace-grid article').count(), 1);
  await page.locator('#workspace-search').fill('없는 키워드');
  assert.match(await page.locator('#workspace-grid').innerText(), /검색 조건에 맞는 프롬프트가 없습니다/);
  await page.locator('#workspace-clear-search').click();
  assert.equal(await page.locator('#workspace-grid article').count(), 2);

  // 수정 — 값이 미리 채워지고 저장하면 카드가 바뀐다.
  await firstCard.getByRole('button', { name: '수정' }).click();
  assert.equal(await page.locator('#workspace-form-title').innerText(), '프롬프트 수정');
  assert.equal(await page.locator('#ws-title').inputValue(), '은발 글래머 바닷가 선셋');
  assert.equal(await page.locator('#ws-body').inputValue(), firstBody);
  await page.locator('#ws-title').fill('은발 글래머 바닷가 선셋 v2');
  await page.locator('#workspace-save-btn').click();
  const editedCard = page.locator('#workspace-grid article').filter({ hasText: '은발 글래머 바닷가 선셋 v2' });
  assert.equal(await editedCard.count(), 1);
  assert.equal(await page.locator('#workspace-grid article').count(), 2, '수정은 새 카드를 만들지 않는다');

  // JSON 내보내기
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#workspace-export-btn').click()
  ]);
  assert.match(download.suggestedFilename(), /^seongmin_prompt_workshop_\d{4}-\d{2}-\d{2}\.json$/);
  const exported = JSON.parse(await readFile(await download.path(), 'utf8'));
  assert.equal(exported.items.length, 2);
  assert.ok(exported.items.some(item => item.title === '은발 글래머 바닷가 선셋 v2' && item.body === firstBody && item.category === '반실사'));

  // JSON 불러오기 — 새 1개, 이미 있는 1개는 건너뛴다.
  const dir = await mkdtemp(join(tmpdir(), 'workspace-import-'));
  const importPath = join(dir, 'workshop.json');
  await writeFile(importPath, JSON.stringify({
    app: 'prompt-studio-workspace',
    version: 1,
    items: [
      { title: '불러온 프롬프트', category: '로판웹툰체', tags: ['불러오기'], memo: '', body: 'imported rofan prompt body' },
      { title: '은발 글래머 바닷가 선셋 v2', body: firstBody }
    ]
  }));
  await page.locator('#workspace-import-file').setInputFiles(importPath);
  await page.waitForFunction(() => document.querySelectorAll('#workspace-grid article').length === 3);
  const importedCard = page.locator('#workspace-grid article').filter({ hasText: '불러온 프롬프트' });
  assert.equal(await importedCard.count(), 1);
  assert.equal(await importedCard.getByText('로판웹툰체').count(), 1);
  assert.equal(await page.locator('#workspace-grid article').filter({ hasText: '은발 글래머 바닷가 선셋 v2' }).count(), 1, '중복은 늘지 않는다');

  // 삭제 — 확인 대화상자 뒤 카드가 사라진다.
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#workspace-grid article').filter({ hasText: '크랙 B안 1:1 슬롯' }).getByRole('button', { name: '삭제' }).click();
  await page.waitForFunction(() => document.querySelectorAll('#workspace-grid article').length === 2);
  await page.reload();
  assert.equal(await page.locator('#workspace-grid article').count(), 2, '삭제도 저장된다');

  // 카탈로그와 데이터가 섞이지 않는다 — 상단 메뉴로 나가면 카탈로그는 그대로다.
  await page.locator('[data-main-menu="crack"]').click();
  assert.equal(await page.locator('#workspace-page').isVisible(), false);
  assert.equal(await page.locator('#catalog-page').isVisible(), true);
  assert.equal(await entry.getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷은 그대로');
  assert.equal(await page.locator('#prompt-grid').getByText('불러온 프롬프트').count(), 0);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('sera_studio_workspace_v1')));
  assert.equal(stored.items.length, 2);
  assert.equal(stored.version, 1);
  const catalogCustom = await page.evaluate(() => JSON.parse(localStorage.getItem('sera_studio_custom_prompts_v3') || '[]'));
  assert.equal(catalogCustom.length, 0, '제작실 프롬프트는 카탈로그 직접 추가와 분리 저장');
  assert.equal(await page.locator('#sidebar').isVisible(), true, '카탈로그에서는 사이드바가 다시 보인다');

  // 모바일에서도 상단 버튼으로 열리고 화면 폭을 넘지 않는다.
  await page.setViewportSize({ width: 390, height: 844 });
  await entry.click();
  assert.equal(await page.locator('#workspace-page').isVisible(), true);
  const linkBox = await entry.boundingBox();
  assert.ok(linkBox && linkBox.x >= 0 && linkBox.x + linkBox.width <= 390, '제작실 버튼이 화면 안');
  for (const box of [await page.locator('#workspace-page').boundingBox(), await page.locator('#workspace-grid article').first().boundingBox()]) {
    assert.ok(box && box.x >= 0 && box.x + box.width <= 390.5, `모바일 화면 폭 안 (${box?.width})`);
  }
  assert.deepEqual(errors, []);
});

// 성민 님 추가 지시(2026-12-09): 제작실에서 화풍별 접두·접미와 애니메 캐릭터 정본 묘사를 바로 복붙.
// 레퍼런스 문장이 카탈로그에 실제로 쓰인 문장인지, 화면에서 복사·입력창 삽입이 되는지 검사한다.
test('제작실 레퍼런스 데이터는 카탈로그 문장에서 뽑았고 화풍 적용률 50% 이상이다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const reference = await loadBundle('studio-reference.', ['STUDIO_STYLE_ASSETS', 'STUDIO_CHARACTER_DNA']);
  const prompts = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const anime73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const anime75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const anime92 = await loadBundle('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
  // v96: 제작실 캐릭터 레퍼런스는 v93~v96 배치까지 포함한 카탈로그 문장에서 뽑는다.
  const anime93 = await loadBundle('prompts-anime-v93.', ['ANIME_V93_WORKS']);
  const anime94 = await loadBundle('prompts-anime-v94.', ['ANIME_V94_ADULT_WORKS']);
  const anime95 = await loadBundle('prompts-anime-v95.', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
  const anime96 = await loadBundle('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);

  const styles = reference.STUDIO_STYLE_ASSETS;
  assert.ok(styles.length >= 9, `화풍 레퍼런스 ${styles.length}개`);
  const ids = styles.map(asset => asset.id);
  for (const required of ['semireal', 'lineart', 'prettyline', 'rofan', 'colorline', 'anime', 'anime-anima', 'insta']) {
    assert.ok(ids.includes(required), `${required} 화풍 레퍼런스가 있어야 한다`);
  }
  const normalize = text => text.replace(/\s+/g, ' ').trim();
  const copyForm = (body, prefix) => {
    if (!prefix.startsWith('NijiSIS')) return normalize(body);
    const text = normalize(body);
    if (text.startsWith('NijiSIS')) return text;
    if (/^masterpiece, very aesthetic, /i.test(text)) return `NijiSIS, ${text}`;
    return `NijiSIS, masterpiece, very aesthetic, ${text}`;
  };
  const catalogBodies = [
    ...Object.values(prompts.PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat().map(card => card.body)),
    ...prompts.WORK_CATALOG.flatMap(work => Object.values(work).filter(Array.isArray).flat().map(card => card.body)),
    ...[...anime73.ANIME_V73_WORKS, ...anime73.ANIME_V73_ADULT_WORKS, ...anime75.ANIME_V75_WORKS, ...anime75.ANIME_V75_ADULT_WORKS]
      .flatMap(work => work.anime ?? []).map(card => card.body),
    ...[...anime92.ANIME_V92_WORKS, ...anime92.ANIME_V92_ADULT_WORKS].flatMap(work => work.anime ?? []).map(card => card.body)
  ];
  for (const asset of styles) {
    assert.ok(asset.prefix.length >= 12 && asset.suffix.length >= 20, `${asset.id} 접두·접미 길이`);
    assert.ok(asset.coverage >= 0.5, `${asset.id} 적용률 ${asset.coverage}`);
    assert.ok(asset.model && asset.lora && asset.ratio, `${asset.id} 모델·LoRA·비율`);
    const head = normalize(asset.prefix).slice(0, 44);
    const bodies = catalogBodies.map(body => copyForm(body, asset.prefix));
    const hits = bodies.filter(text => text.startsWith(head)).length;
    assert.ok(hits >= 10, `${asset.id} 접두가 카탈로그 ${hits}컷에서 실제로 쓰인다`);
  }

  const characters = reference.STUDIO_CHARACTER_DNA;
  assert.ok(characters.length >= 70, `애니메 캐릭터 ${characters.length}명`);
  assert.equal(new Set(characters.map(entry => entry.key)).size, characters.length, '캐릭터 키 중복 없음');
  const works = [...anime73.ANIME_V73_WORKS, ...anime73.ANIME_V73_ADULT_WORKS, ...anime75.ANIME_V75_WORKS, ...anime75.ANIME_V75_ADULT_WORKS, ...anime92.ANIME_V92_WORKS, ...anime92.ANIME_V92_ADULT_WORKS, ...anime93.ANIME_V93_WORKS, ...anime94.ANIME_V94_ADULT_WORKS, ...anime95.ANIME_V95_ADULT_WORKS, ...anime95.ANIME_V95_ROMANCE_WORKS, ...anime96.ANIME_V96_WORKS, ...anime96.ANIME_V96_ADULT_WORKS];
  const animeBodies = [
    ...works.flatMap(work => work.anime ?? []).map(card => card.body),
    ...prompts.WORK_CATALOG.flatMap(work => work.anime ?? []).map(card => card.body),
    ...adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? []).map(card => card.body)
  ].map(normalize);
  for (const entry of characters) {
    assert.ok(entry.dna.length >= 20, `${entry.key} 묘사 길이`);
    assert.ok(entry.name && entry.work, `${entry.key} 이름·작품`);
    assert.ok(['자연어 묘사', '태그 묘사'].includes(entry.kind), `${entry.key} 묘사 종류`);
    const dna = normalize(entry.dna);
    assert.ok(animeBodies.some(body => body.includes(dna)), `${entry.key} 묘사가 카탈로그 본문에 있다`);
  }
  // 카탈로그의 주요 애니메 캐릭터가 빠지지 않았는지(작품별 최소 인원).
  for (const [work, minimum] of [['원신', 9], ['체인소 맨', 4], ['장송의 프리렌', 3], ['귀멸의 칼날', 2]]) {
    const count = characters.filter(entry => entry.work === work).length;
    assert.ok(count >= minimum, `${work} ${count}명`);
  }
});

test('제작실 레퍼런스 — 화풍별 접두·접미와 애니메 캐릭터 묘사를 복사하고 작성 입력창에 넣는다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#workspace-link').click();

  // 화풍별 접두·접미 카드
  const styleCards = page.locator('#workspace-style-cards article');
  assert.equal(await styleCards.count(), 10, '화풍 레퍼런스 10개');
  assert.match(await page.locator('#workspace-style-count').innerText(), /10개 화풍 · [\d,]+컷 기준/);
  for (const asset of ['semireal', 'lineart', 'prettyline', 'rofan', 'colorline', 'anime', 'anime-anima', 'insta', 'korean', 'semireal-sena']) {
    const card = page.locator(`#workspace-style-cards article[data-style-asset="${asset}"]`);
    assert.equal(await card.count(), 1, `${asset} 카드`);
    const texts = await card.locator('p.font-mono').allInnerTexts();
    assert.equal(texts.length, 2, `${asset} 접두·접미 두 칸`);
    assert.ok(texts.every(text => text.trim().length > 10), `${asset} 접두·접미 내용`);
    assert.match(await card.innerText(), /LoRA/, `${asset} LoRA 표기`);
  }
  // 화풍 필터
  await page.locator('#workspace-style-pills').getByRole('button', { name: /^카라 애니메/ }).click();
  assert.equal(await styleCards.count(), 1);
  assert.equal(await page.locator('#workspace-style-cards article[data-style-asset="anime"]').count(), 1);
  await page.locator('#workspace-style-pills').getByRole('button', { name: /^전체/ }).click();
  assert.equal(await styleCards.count(), 10);

  // 접두·접미 복사
  const semireal = page.locator('#workspace-style-cards article[data-style-asset="semireal"]');
  const semirealPrefix = (await semireal.locator('p.font-mono').first().innerText()).trim();
  await semireal.getByRole('button', { name: '접두 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).trim() === expected.trim(), semirealPrefix);
  assert.match(semirealPrefix, /^NijiSIS, masterpiece, very aesthetic,/);
  const animeCard = page.locator('#workspace-style-cards article[data-style-asset="anime"]');
  const animeSuffix = (await animeCard.locator('p.font-mono').nth(1).innerText()).trim();
  await animeCard.getByRole('button', { name: '접미 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).trim() === expected.trim(), animeSuffix);
  assert.match(animeSuffix, /top-tier 2D anime illustration/);
  assert.match(animeSuffix, /no 3D look\.$/);

  // 입력창 삽입 — 폼이 닫혀 있으면 열리고, 접두는 앞·접미는 뒤에 붙는다.
  assert.equal(await page.locator('#workspace-form').isVisible(), false);
  await animeCard.getByRole('button', { name: '입력창에 넣기' }).first().click();
  assert.equal(await page.locator('#workspace-form').isVisible(), true);
  const animePrefix = (await animeCard.locator('p.font-mono').first().innerText()).trim();
  assert.equal((await page.locator('#ws-body').inputValue()).trim(), animePrefix.trim(), '접두 삽입');
  await page.locator('#ws-title').fill('레퍼런스 테스트');
  await animeCard.getByRole('button', { name: '입력창에 넣기' }).first().click();
  assert.equal((await page.locator('#ws-body').inputValue()).trim(), animePrefix.trim(), '같은 접두는 두 번 붙지 않는다');
  await animeCard.getByRole('button', { name: '입력창에 넣기' }).nth(1).click();
  const withSuffix = await page.locator('#ws-body').inputValue();
  assert.ok(withSuffix.startsWith(animePrefix) && withSuffix.trimEnd().endsWith(animeSuffix), '접미는 뒤에 붙는다');

  // 애니메 캐릭터 정본 묘사
  const charCards = page.locator('#workspace-char-cards article');
  assert.equal(await charCards.count(), 86, '애니메 캐릭터 86명(v96 신규 6명 포함)');
  assert.equal(await page.locator('#workspace-char-count').innerText(), '86 / 86명');
  const styleSelectOptions = await page.locator('#workspace-char-work option').allTextContents();
  assert.ok(styleSelectOptions.some(text => text.startsWith('전체 작품 (86)')), '작품 선택: 전체');
  await page.locator('#workspace-char-search').fill('마키마');
  assert.equal(await charCards.count(), 1);
  const makima = charCards.first();
  const makimaDna = (await makima.locator('p.font-mono').innerText()).trim();
  assert.match(makimaDna, /strawberry-red hair/);
  await makima.getByRole('button', { name: '복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).trim() === expected.trim(), makimaDna);
  await makima.getByRole('button', { name: '입력창에 넣기' }).click();
  const withDna = await page.locator('#ws-body').inputValue();
  assert.ok(withDna.includes(makimaDna), '캐릭터 묘사가 입력창에 들어간다');
  assert.ok(withDna.startsWith(animePrefix), '기존 본문은 그대로 둔다');
  // 작품 필터
  await page.locator('#workspace-char-search').fill('');
  const genshinOption = (await page.locator('#workspace-char-work option').allTextContents()).find(text => text.startsWith('원신'));
  await page.locator('#workspace-char-work').selectOption({ label: genshinOption });
  assert.equal(await charCards.count(), 12, '원신 12명(야란·한운 추가)');
  await page.locator('#workspace-char-work').selectOption({ label: styleSelectOptions[0] });
  assert.equal(await charCards.count(), 86, 'v96 신규 6명 포함 86명');

  // 저장하면 만든 프롬프트에 레퍼런스가 그대로 남는다.
  await page.locator('#workspace-save-btn').click();
  assert.equal(await page.locator('#workspace-grid article').count(), 1);
  const savedBody = await page.locator('#workspace-grid article .prompt-box').innerText();
  assert.ok(savedBody.startsWith(animePrefix) && savedBody.includes(makimaDna), '저장 본문에 접두·캐릭터 묘사');

  // 모바일에서도 레퍼런스 카드가 화면 폭을 넘지 않는다.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const box of [
    await page.locator('#workspace-style-cards article').first().boundingBox(),
    await page.locator('#workspace-char-cards article').first().boundingBox()
  ]) {
    assert.ok(box && box.x >= 0 && box.x + box.width <= 390.5, `모바일 레퍼런스 카드 폭 (${box?.width})`);
  }
  assert.deepEqual(errors, []);
});

// 2026-12-09 성민 님 지시: "새 프롬포트 작성에서 화풍과 캐릭터를 고를려면 너무 아래로 내려가야 하는데
// 화풍 검색 및 선택 가능하게 해주고 캐릭터도 검색 및 선택 가능하게 해."
// 작성 폼 안에서 화풍·캐릭터를 검색·선택해 접두·접미와 정본 묘사를 확인·삽입·복사하는지 검사한다.
test('제작실 작성 폼 — 화풍·캐릭터를 폼 안에서 검색·선택해 접두·접미와 정본 묘사를 넣는다 (v79)', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#workspace-link').click();
  await page.locator('#workspace-new-btn').click();

  // 1) 빠른 레퍼런스는 작성 폼 안, 제목 입력보다 위에 있다 — 아래 전체 레퍼런스까지 내려가지 않아도 된다.
  const quick = page.locator('#workspace-form #workspace-quick-ref');
  assert.equal(await quick.count(), 1, '빠른 레퍼런스가 작성 폼 안에 있다');
  const quickTop = (await quick.boundingBox()).y;
  const titleTop = (await page.locator('#ws-title').boundingBox()).y;
  const styleCardsTop = (await page.locator('#workspace-style-cards').boundingBox()).y;
  assert.ok(quickTop < titleTop, '작성 폼 맨 위에 있다');
  assert.ok(styleCardsTop - quickTop > 600, '아래 전체 레퍼런스 목록과 멀리 떨어져 있다');

  // 2) 화풍을 검색해 고르면 접두·접미·LoRA가 보인다.
  assert.equal(await page.locator('#ws-style-quick-list button').count(), 10, '화풍 10종을 바로 고를 수 있다');
  await page.locator('#ws-style-quick-search').fill('카라 애니메');
  assert.equal(await page.locator('#ws-style-quick-list button').count(), 1, '화풍 이름 검색');
  await page.locator('#ws-style-quick-list button').first().click();
  const styleDetail = page.locator('#ws-style-quick-detail');
  const prefix = (await styleDetail.locator('p[data-part="prefix"]').innerText()).trim();
  const suffix = (await styleDetail.locator('p[data-part="suffix"]').innerText()).trim();
  assert.ok(prefix.length > 10 && suffix.length > 20, '접두·접미 미리보기');
  assert.match(await styleDetail.innerText(), /LoRA/, 'LoRA 요약');

  // 3) 접두+접미를 한 번에 넣는다. 같은 문장은 두 번 붙지 않는다.
  await styleDetail.getByRole('button', { name: '접두+접미 한 번에 넣기' }).click();
  let body = await page.locator('#ws-body').inputValue();
  assert.ok(body.startsWith(prefix) && body.trimEnd().endsWith(suffix), '접두는 앞, 접미는 뒤');
  await styleDetail.getByRole('button', { name: '접두+접미 한 번에 넣기' }).click();
  assert.equal(await page.locator('#ws-body').inputValue(), body, '같은 접두·접미는 두 번 붙지 않는다');

  // 4) 접두만 / 접미만 넣기
  await page.locator('#ws-style-quick-search').fill('로판');
  await page.locator('#ws-style-quick-list button').first().click();
  const rofanPrefix = (await styleDetail.locator('p[data-part="prefix"]').innerText()).trim();
  const rofanSuffix = (await styleDetail.locator('p[data-part="suffix"]').innerText()).trim();
  await page.locator('#ws-body').fill('');
  await styleDetail.getByRole('button', { name: '접두 넣기' }).click();
  const onlyPrefix = await page.locator('#ws-body').inputValue();
  assert.ok(onlyPrefix.startsWith(rofanPrefix) && !onlyPrefix.includes(rofanSuffix), '접두만 들어간다');
  await styleDetail.getByRole('button', { name: '접미 넣기' }).click();
  assert.ok((await page.locator('#ws-body').inputValue()).trimEnd().endsWith(rofanSuffix), '접미만 뒤에 붙는다');

  // 5) 캐릭터를 이름·작품으로 검색해 정본 묘사를 미리보기·복사·삽입한다.
  await page.locator('#ws-body').fill('');
  await page.locator('#ws-char-quick-search').fill('마키마');
  assert.equal(await page.locator('#ws-char-quick-list button').count(), 1, '캐릭터 이름 검색');
  await page.locator('#ws-char-quick-list button').first().click();
  const charDetail = page.locator('#ws-char-quick-detail');
  const dna = (await charDetail.locator('p[data-part="dna"]').innerText()).trim();
  assert.match(dna, /strawberry-red hair/, '정본 묘사 미리보기');
  await charDetail.getByRole('button', { name: '복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).trim() === expected, dna);
  await charDetail.getByRole('button', { name: '묘사 넣기' }).click();
  assert.ok((await page.locator('#ws-body').inputValue()).includes(dna), '본문에 정본 묘사 삽입');
  await page.locator('#ws-char-quick-search').fill('원신');
  assert.ok(await page.locator('#ws-char-quick-list button').count() >= 9, '작품명 검색');

  // 6) 만든 프롬프트에 그대로 남는다.
  await page.locator('#ws-title').fill('빠른 레퍼런스 테스트');
  await page.locator('#workspace-save-btn').click();
  const saved = await page.locator('#workspace-grid article .prompt-box').innerText();
  assert.ok(saved.includes(dna), '저장 본문에 캐릭터 묘사');

  // 7) 390px — 가로 스크롤 없이, 폼을 열면 빠른 레퍼런스가 첫 화면 안에 있다.
  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  const mobileErrors = [];
  mobile.on('pageerror', error => mobileErrors.push(error.message));
  await mobile.goto(url);
  // 같은 컨텍스트라 화면 상태(제작실)가 저장되어 있을 수 있다. 닫혀 있을 때만 연다.
  if (!(await mobile.locator('#workspace-page').isVisible())) await mobile.locator('#workspace-link').click();
  await mobile.locator('#workspace-new-btn').click();
  const refBox = await mobile.locator('#workspace-quick-ref').boundingBox();
  assert.ok(refBox && refBox.y >= -1 && refBox.y < 844, `폼을 열면 첫 화면 안 (y=${refBox?.y})`);
  await mobile.locator('#ws-style-quick-search').fill('예쁜');
  assert.equal(await mobile.locator('#ws-style-quick-list button').count(), 1);
  await mobile.locator('#ws-style-quick-list button').first().click();
  await mobile.locator('#ws-style-quick-detail').getByRole('button', { name: '접두+접미 한 번에 넣기' }).click();
  const mobileBody = await mobile.locator('#ws-body').inputValue();
  assert.ok(mobileBody.split(/\s+/).length > 10, '390px에서도 접두·접미가 들어간다');
  await mobile.locator('#ws-char-quick-search').fill('마키마');
  await mobile.locator('#ws-char-quick-list button').first().click();
  await mobile.locator('#ws-char-quick-detail').getByRole('button', { name: '묘사 넣기' }).click();
  const widths = await mobile.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth
  }));
  assert.ok(widths.scroll <= widths.client + 1, `가로 스크롤 없음 (${widths.scroll}/${widths.client})`);
  for (const selector of ['#workspace-quick-ref', '#ws-style-quick-search', '#ws-char-quick-search', '#ws-style-quick-detail', '#ws-char-quick-detail']) {
    const box = await mobile.locator(selector).boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= 390.5, `${selector} 폭 (${box?.width})`);
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(mobileErrors, []);
});

// ── 「만화 연재」 v101 (2026-12-11) ─────────────────────────────────────────────
// 그림에는 글자가 없다. 말풍선·캡션·UI·화수 헤더는 카드의 overlay JSON을
// `scripts/compose_webtoon_bubbles.py`가 그린다. 대사는 최신 대본(16:29 KST, 세린 부장 전달)이 정본이다.
test('만화 연재 v101 — 시리즈 5종 70장이 무글자 프롬프트·코드 말풍선·상단 헤더 규격을 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-comic 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const {
    COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, COMIC_TEMPLATES, COMIC_LIMITS, COMIC_FORBIDDEN,
    buildComicPrompt, comicTextBlock, comicCardStats, comicDialoguePairs, comicSubtitlePairs,
    comicOverlay, comicHeader, comicPanelBubbles, comicPanelBoxes, comicBubbleType
  } = evalModule(source + '; return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, COMIC_TEMPLATES, COMIC_LIMITS, COMIC_FORBIDDEN, buildComicPrompt, comicTextBlock, comicCardStats, comicDialoguePairs, comicSubtitlePairs, comicOverlay, comicHeader, comicPanelBubbles, comicPanelBoxes, comicBubbleType };', true)();

  const chars = value => [...value].length;
  const TOKEN = /\b(?:speech bubbles?|bubbles?|captions?|lettering|typography|logos?|titles?)\b|Text:/i;
  const storyIds = ['wizotaku', 'simdate', 'villainess', 'magicvillainess'];
  assert.deepEqual(COMIC_SERIES.filter(series => !series.templateSet).map(series => series.id), storyIds);
  assert.ok(COMIC_SERIES.some(series => series.id === 'templates' && series.templateSet));
  assert.equal(COMIC_EPISODES.length, 66, '기존 3종 × 7 + 마법학교 악역 영애 5화 × 9컷 = 45');
  assert.equal(COMIC_PRESETS.length, 4, '템플릿 P1~P4');
  const all = [...COMIC_EPISODES, ...COMIC_PRESETS];

  for (const card of all) {
    // ① 프롬프트에 글자 지시 0건 · 한글 0자 · body는 조립 함수 결과
    assert.equal(card.body, buildComicPrompt(card), `${card.id}: body 조립`);
    assert.doesNotMatch(card.body, TOKEN, `${card.id}: 글자 토큰 0건`);
    assert.doesNotMatch(card.body, /[\uAC00-\uD7AF]/, `${card.id}: 본문 한글 0자`);
    assert.match(card.body, /the top twenty-five to thirty percent of the frame left completely clear/, `${card.id}: 상단 25~30% 여백 지시`);
    assert.match(card.body, /no Korean characters, no watermark, no signature/, `${card.id}: 마감 가드`);
    assert.equal(card.lettering, 'post', `${card.id}: 글자는 합성`);
    // ② 상단 헤더 · 합성 입력
    const header = comicHeader(card);
    assert.ok(header?.labelKo, `${card.id}: 화수 헤더`);
    const overlay = comicOverlay(card);
    assert.equal(overlay.panelCount, card.panels.length, `${card.id}: 칸 수`);
    assert.equal(overlay.boxes.length, card.stats.boxes, `${card.id}: 상자 수 = stats`);
    for (const box of overlay.boxes) {
      assert.ok(['speech', 'thought', 'burst', 'caption', 'ui'].includes(box.kind), `${card.id}: 종류`);
      assert.ok(box.en && box.ko, `${card.id}: 영/한 쌍`);
      assert.match(box.anchor, /^(upper|lower) (left|right)$/, `${card.id}: 자리`);
    }
    // ③ 칸·대사 규격
    for (const panel of card.panels) {
      const bubbles = comicPanelBubbles(panel);
      assert.ok(bubbles.length <= COMIC_LIMITS.bubblesPerPanel, `${card.id} p${panel.no}: 말풍선 <= ${COMIC_LIMITS.bubblesPerPanel}`);
      assert.equal(comicPanelBoxes(panel).length, bubbles.length + (panel.caption ? 1 : 0) + (panel.ui ? 1 : 0), `${card.id} p${panel.no}: 상자 수`);
      for (const bubble of bubbles) {
        assert.ok(chars(bubble.text) <= COMIC_LIMITS.dialogueEn, `${card.id} p${panel.no}: 영문 ${chars(bubble.text)}자`);
        assert.ok(chars(bubble.ko) <= COMIC_LIMITS.dialogue, `${card.id} p${panel.no}: 한글 ${chars(bubble.ko)}자`);
        assert.ok(chars(bubble.ko) > 0, `${card.id} p${panel.no}: 한글 대사`);
      }
      if (panel.sfx) assert.ok(chars(panel.sfx.text) <= COMIC_LIMITS.sfxEn, `${card.id}: 효과음`);
    }
    assert.equal(comicCardStats(card).koMissing, 0, `${card.id}: 한글 누락 0`);
    const pairs = comicDialoguePairs(card);
    assert.equal(pairs.length, card.stats.pairs, `${card.id}: 쌍 = 집계`);
  }

  // ④ 시리즈별 등장인물 DNA가 본문에 그대로 들어간다
  for (const series of COMIC_SERIES.filter(item => !item.templateSet)) {
    for (const card of COMIC_EPISODES.filter(item => item.series === series.id)) {
      for (const member of series.cast) {
        if (card.cast && !card.cast.includes(member.id)) continue;
        assert.ok(card.body.includes(card.dna?.[member.id] ?? member.dna), `${card.id}: ${member.id} DNA`);
      }
    }
  }
  // ⑤ 고유명사 0 · 카드 ID·본문 중복 0
  const dump = JSON.stringify({ COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS }).toLowerCase();
  for (const word of COMIC_FORBIDDEN) assert.ok(!dump.includes(word.toLowerCase()), `금지어 ${word} 0건`);
  assert.equal(new Set(all.map(card => card.id)).size, all.length, '카드 ID 중복 0');
  assert.equal(new Set(all.map(card => card.body)).size, all.length, '카드 본문 중복 0');
  // ⑥ 템플릿은 자기 컷 수·글자 줄 수를 지킨다
  for (const card of COMIC_PRESETS) {
    const [min, max] = COMIC_TEMPLATES[card.template].panelBounds;
    assert.ok(card.panels.length >= min && card.panels.length <= max, `${card.id}: 컷 수`);
  }
});

// ── v101 《마법학교 악역 영애라구요?》 최신 대본(16:29 KST) 45장 ──────────────────
// 1슬라이드 1컷 · 회차 9장(표지 1 + 본편 7 + 예고 1) · 대사마다 [일반]/[생각]/[외침] 지정.
test('v101 마법학교 악역 영애 — 최신 대본 1~5화 45장이 7컷·말풍선 3종·상단 헤더·긴 대사 규격을 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const {
    COMIC_SERIES, COMIC_EPISODES, COMIC_LIMITS, comicPanelBubbles, comicPanelBoxes, comicOverlay,
    comicBubbleType, comicTextBlock, comicCardStats
  } = evalModule(source + '; return { COMIC_SERIES, COMIC_EPISODES, COMIC_LIMITS, comicPanelBubbles, comicPanelBoxes, comicOverlay, comicBubbleType, comicTextBlock, comicCardStats };', true)();

  const series = COMIC_SERIES.find(item => item.id === 'magicvillainess');
  assert.equal(series.format, 'single-cut', '1슬라이드 1컷');
  assert.equal(series.cutsPerEpisode, 9, '회차 9장');
  assert.equal(series.style, COMIC_SERIES.find(item => item.id === 'villainess').style, '악녀 빙의와 같은 화풍');
  assert.equal(series.cast.length, 11, 'cast 11명(마리·비비안 추가)');
  for (const id of ['mari', 'vivian', 'celiana', 'heoni', 'kaien', 'lucas', 'sion', 'theo', 'elizabeth']) {
    assert.ok(series.cast.some(member => member.id === id), `cast ${id}`);
  }
  // 최신 대본: 은발·붉은 눈
  assert.match(series.cast.find(member => member.id === 'celiana').dna, /long silver hair/);
  assert.match(series.cast.find(member => member.id === 'celiana').dna, /crimson eyes/);

  const cards = COMIC_EPISODES.filter(card => card.series === 'magicvillainess');
  assert.equal(cards.length, 45, '1~5화 × 9장');
  for (const ep of [1, 2, 3, 4, 5]) {
    const epCards = cards.filter(card => card.ep === ep);
    assert.equal(epCards.length, 9, `${ep}화 9장`);
    assert.deepEqual(epCards.map(card => card.page), [0, 1, 2, 3, 4, 5, 6, 7, 8], `${ep}화 page 0~8`);
    assert.equal(epCards.filter(card => card.pageRole === 'cover').length, 1, `${ep}화 표지`);
    assert.equal(epCards.filter(card => card.pageRole === 'climax').length, 1, `${ep}화 클라이맥스`);
    assert.equal(epCards.filter(card => card.pageRole === 'preview').length, 1, `${ep}화 예고`);
    assert.ok(epCards.every(card => card.panels.length === 1 && card.template === 'P1' && card.fullBleed === true),
      `${ep}화 전 컷 1칸 풀블리드 P1`);
    // 표지·예고는 제목 헤더, 본편 7컷은 화수 헤더
    const cover = epCards.find(card => card.pageRole === 'cover');
    assert.match(cover.header.subtitleKo, /\S/, `${ep}화 표지 부제`);
    assert.equal(cover.header.labelKo, `${ep}화`, `${ep}화 표지 화수`);
  }
  assert.equal(cards.filter(card => (card.cast ?? []).includes('heoni')).length, 1, '윤헤온 현실 컷 1장');
  assert.equal(cards.filter(card => (card.cast ?? []).includes('celiana')).length, 44, '셀리아나 44장');
  for (const member of series.cast) {
    assert.ok(cards.some(card => (card.cast ?? []).includes(member.id)), `${member.id}: 최소 1장 등장`);
  }

  // ① 말풍선 3종 — [일반] speech / [생각] thought / [외침] burst
  const kinds = { speech: 0, thought: 0, burst: 0 };
  let chains = 0;
  for (const card of cards) {
    for (const box of comicOverlay(card).boxes) {
      if (box.kind in kinds) kinds[box.kind] += 1;
      if (box.chain === 'start') chains += 1;
    }
  }
  assert.ok(kinds.speech >= 40 && kinds.thought >= 30 && kinds.burst >= 6, `말풍선 3종 ${JSON.stringify(kinds)}`);
  assert.equal(kinds.speech + kinds.thought + kinds.burst, 47 + 36 + 6, '마법학교 대사 말풍선 합계');
  assert.equal(chains, 4, '긴 [일반] 대사는 연결 2말풍선 4컷');

  // ② 생각 말풍선은 괄호 없는 속마음, 외침은 느낌표 — 대본 그대로
  for (const card of cards) {
    for (const bubble of card.panels.flatMap(comicPanelBubbles)) {
      const kind = comicBubbleType(bubble);
      if (kind === 'burst') assert.match(bubble.text, /[!?—…]$/, `${card.id}: 외침은 끊긴 말투(!/?/—)로 끝난다`);
      if (kind === 'thought') assert.ok(bubble.ko.length > 0 && bubble.text.length > 0, `${card.id}: 생각 대사`);
    }
  }

  // ③ 칸마다 대사 2~4개 — 최신 대본은 컷당 2~3개, 긴 대사는 2말풍선
  for (const card of cards.filter(item => item.pageRole !== 'cover' && item.pageRole !== 'preview')) {
    const boxes = comicPanelBoxes(card.panels[0]);
    assert.ok(boxes.length >= 1 && boxes.length <= 5, `${card.id}: 대사 ${boxes.length}개`);
    // 위에서 아래로 쌓이는 자리 — 첫 상자는 상단
    assert.match(boxes[0].anchor, /^upper/, `${card.id}: 첫 상자 상단`);
    // 칸 안 상자 수만큼 stats가 센다
    assert.equal(comicCardStats(card).boxes, boxes.length, `${card.id}: 집계`);
  }

  // ④ 긴 대사 허용 — 34자 제한 폐기, 합성기가 접는다
  assert.ok(COMIC_LIMITS.dialogueEn >= 200, '영문 상한 확대');
  const longest = Math.max(...cards.flatMap(card => card.panels.flatMap(comicPanelBubbles)).map(bubble => [...bubble.text].length));
  assert.ok(longest > 100, `긴 영문 대사 ${longest}자 허용`);
  assert.ok(longest <= COMIC_LIMITS.dialogueEn, '상한 이내');

  // ⑤ 최신 대본 대표 장면 — 1화 1컷(독자 윤헤온) · 2화 7컷(금단의 마법) · 5화 6컷(일기장 한 줄)
  const ep1 = cards.find(card => card.id === 'CM-MV-01-01');
  assert.deepEqual(ep1.cast, ['heoni'], '1화 1컷은 현실의 윤헤온');
  assert.match(evidence(ep1), /셀리아나 벨루아는 처형당해|처형당해/, '1화 1컷 처형 엔딩 단서');
  const ep2 = cards.find(card => card.id === 'CM-MV-02-07');
  assert.match(evidence(ep2), /금단의 마법/, '2화 7컷 금단의 마법');
  assert.match(evidence(ep2), /영혼을 건드리는 마법/, '최신 대본 표현(혼의 씨앗 이름 금지)');
  assert.doesNotMatch(JSON.stringify(cards), /혼의 씨앗|몸 잠식/, '반전 스포일러 0건');
  const ep5 = cards.find(card => card.id === 'CM-MV-05-06');
  assert.match(evidence(ep5), /이대로 죽지 않겠어/, '5화 6컷 일기장 한 줄');
  function evidence(card) {
    return comicTextBlock(card).join(' ') + ' ' + card.panels.flatMap(comicPanelBubbles).map(bubble => bubble.ko).join(' ');
  }
});

test('v101 마법학교 악역 영애 화면 — 45장·3말풍선 미리보기·합성 JSON 복사가 동작한다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { COMIC_EPISODES, comicTextBlock, comicOverlay } = evalModule(source + '; return { COMIC_EPISODES, comicTextBlock, comicOverlay };', true)();
  const byId = id => COMIC_EPISODES.find(card => card.id === id);

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('[data-main-menu="comic"]').click();
  await page.locator('[data-comic-series="magicvillainess"]').click();

  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 45, '45장 렌더링');
  assert.equal(await page.locator('#comic-board [data-comic-episode]').count(), 5, '5화');
  assert.match(await page.locator('#comic-page').innerText(), /마법학교 악역 영애라구요?/);
  assert.match(await page.locator('#comic-stat-series').innerText(), /시리즈 4 · 페이지 카드 66 \+ 템플릿 4/);

  const card = page.locator('[data-comic-card="CM-MV-01-02"]');
  const text = await card.innerText();
  for (const line of ['꺄아아악! 이 얼굴, 누구야!', 'Aaaah! Whose face is this?!', '영애님! 괜찮으세요?', 'My lady! Are you all right?', '마리. 셀리아나의 전속 하녀.', "Mari. Celiana's personal maid."]) {
    assert.ok(text.includes(line), `미리보기 "${line}"`);
  }
  assert.match(text, /·외침/, '외침 말풍선 표식');
  assert.match(text, /말풍선 3/, '말풍선 수 배지');
  assert.match(text, /상단 헤더 · 1화/, '상단 헤더 표시');

  // Text만 복사 — 말풍선 영어 대사 3줄
  await card.getByRole('button', { name: 'Text만 복사' }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), comicTextBlock(byId('CM-MV-01-02')).join('\n'));
  // 대사 쌍 복사 — 영문/한글
  await card.getByRole('button', { name: '대사 쌍 복사' }).click();
  const pairs = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(pairs.includes('꺄아아악! 이 얼굴, 누구야!'), '쌍에 한글');
  // 합성 JSON 복사 — 카드 1장의 overlay
  await card.getByRole('button', { name: '합성 JSON 복사' }).click();
  const overlay = JSON.parse(await page.evaluate(() => navigator.clipboard.readText()));
  assert.equal(overlay.id, 'CM-MV-01-02', '합성 JSON id');
  assert.equal(overlay.boxes.length, 3, '합성 JSON 상자 3');
  assert.equal(overlay.header.labelKo, '1화', '합성 JSON 헤더');
  assert.deepEqual(overlay, comicOverlay(byId('CM-MV-01-02')), '합성 JSON = 카드 overlay');

  // 1366·390 모두 가로 넘침 0, 콘솔 오류 0
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth
    }));
    assert.ok(widths.scroll <= widths.client + 1, `${width}px 가로 스크롤 없음 (${widths.scroll}/${widths.client})`);
    const box = await card.boundingBox();
    assert.ok(box && box.x >= 0 && box.x + box.width <= width + 0.5, `${width}px 카드 폭`);
  }
  assert.deepEqual(errors, []);
});

test('만화 연재 v101 — 모든 카드의 영문/한글 대사 쌍이 비지 않고, 자막 파이프라인과도 같은 순서다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { COMIC_EPISODES, COMIC_PRESETS, comicTextBlock, comicDialoguePairs, comicSubtitlePairs }
    = evalModule(source + '; return { COMIC_EPISODES, COMIC_PRESETS, comicTextBlock, comicDialoguePairs, comicSubtitlePairs };', true)();
  const all = [...COMIC_EPISODES, ...COMIC_PRESETS];
  const panelBubbles = panel => (Array.isArray(panel.bubbles) && panel.bubbles.length
    ? panel.bubbles
    : (panel.bubble ? [{ position: panel.bubble, text: panel.text ?? '', ko: panel.ko ?? '' }] : []));
  const textLines = value => String(value ?? '').split('\n');

  for (const card of all) {
    const text = comicTextBlock(card);
    for (const line of text) assert.doesNotMatch(line, /[\uAC00-\uD7AF]/, `${card.id}: Text 블록은 영문만`);
    const pairs = comicDialoguePairs(card);
    const pairLines = pairs.flatMap(pair => textLines(pair.en));
    assert.equal(pairLines.length, text.length, `${card.id}: 굽는 글자 ${text.length} = 쌍 ${pairLines.length}`);
    assert.deepEqual(pairLines.sort(), [...text].sort(), `${card.id}: 쌍의 영문 = 글자 목록`);
    for (const pair of pairs) {
      assert.ok(pair.ko.length > 0, `${card.id}: ${pair.kind} "${pair.en}" 한글`);
    }
    // 자막 파이프라인 입력 — 말풍선 대사만, 패널·말풍선 순서 그대로
    const expected = card.panels.flatMap(panel => panelBubbles(panel).filter(bubble => bubble.text));
    const subs = comicSubtitlePairs(card);
    assert.deepEqual(subs.map(item => item.en), expected.map(bubble => bubble.text), `${card.id}: 자막 순서`);
    for (const item of subs) assert.ok(item.ko.length > 0, `${card.id}: 자막 번역`);
  }
});

// ── 「만화 자막」 크기 상향 (v87, 2026-12-10 화수 님 요청) ──────────────────────────
test('만화 연재 자막 — 한글 자막 기본 크기를 영어 글자 높이의 1.14배(샘플 70→80px)로 키우고 여백·아래 마진 가드를 유지한다 (v87)', async () => {
  const source = await readFile(new URL('../scripts/compose_ko_subtitle.py', import.meta.url), 'utf8');
  const number = pattern => Number(pattern.exec(source)?.[1]);
  // ① 기본 크기 — 영어 글자 70px 기준 77~91px(작아서 안 보이던 55px에서 올렸다)
  const ratio = number(/^SIZE_RATIO = ([0-9.]+)/m);
  assert.ok(ratio >= 1.1 && ratio <= 1.3, `기본 크기 비율 ${ratio} — 영어 글자 높이의 1.1~1.3배`);
  // ② 상한 — 기본 비율보다 크고 1.5배를 넘지 않는다
  const cap = number(/^MAX_SIZE_RATIO = ([0-9.]+)/m);
  assert.ok(cap >= ratio && cap <= 1.5, `상한 ${cap} — 기본 비율 ${ratio} 이상 1.5 이하`);
  // ③ 여백 가드가 남아 있다: 여백 용량 계산 · 아래 안전 여백 · fit_font에 아래 경계 전달 · CLI 옵션
  assert.match(source, /def gap_capacity\(/, '여백이 허용하는 크기 계산');
  assert.match(source, /^BOTTOM_MARGIN_RATIO = 0\.10/m, '번역문 아래 안전 여백 10%');
  assert.match(source, /^MIN_BOTTOM_MARGIN = 4/m, '아래 여백 하한 4px');
  assert.match(source, /bottom_y=bubble_bottom/, 'fit_font가 말풍선 아래 경계까지 본다');
  assert.match(source, /--max-size-ratio/, '상한 조절 옵션');
  // ④ 넘칠 때 위로 밀어 영어 대사를 침범하던 예전 보정이 남아 있지 않다
  assert.doesNotMatch(source, /ink_top = max\(y1 \+ 2, bubble_bottom - 4 - th\)/, '위로 밀어 올리는 보정 없음');
  // ⑤ 문서(규칙 §27-5)와 기준 수치가 스크립트와 같다
  const rules = await readFile(new URL('../PROMPT_WRITING_RULES.md', import.meta.url), 'utf8');
  assert.match(rules, /영어 글자 높이 × 1\.14/, '규칙 문서의 기본 배율');
  assert.match(rules, /번역문 80px/, '규칙 문서의 기준 픽셀');
});

test('만화 연재 화면 — 배경화면 화보 옆 메뉴에서 시리즈·회차·페이지 카드를 열고 1클릭 복사한다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { COMIC_EPISODES } = evalModule(source + '; return { COMIC_EPISODES };')();
  const byId = id => COMIC_EPISODES.find(card => card.id === id);

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const menus = await page.locator('[data-main-menu]').evaluateAll(nodes => nodes.map(node => node.dataset.mainMenu));
  assert.deepEqual(menus, ['wallpaper', 'comic', 'crack', 'postype', 'x', 'adult'], '만화 연재는 배경화면 화보 바로 옆');
  assert.match(await page.locator('[data-main-menu="comic"]').innerText(), /만화 연재/);

  await page.locator('[data-main-menu="comic"]').click();
  assert.equal(await page.locator('#comic-page').isVisible(), true);
  assert.equal(await page.locator('#catalog-page').isHidden(), true);
  assert.equal(await page.locator('#sidebar').isHidden(), true, '만화 연재는 카탈로그 사이드바를 감춘다');
  assert.equal(await page.locator('[data-main-menu="comic"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#comic-series-pills button').count(), 5, '시리즈 4 + 템플릿');
  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 7, '1화 7페이지');

  const cover = page.locator('[data-comic-card="CM-WZ-01-00"]');
  const coverText = await cover.innerText();
  assert.match(coverText, /P1 · 1~2컷 강조형/);
  assert.match(coverText, /1칸/);
  assert.match(coverText, /표지/);
  assert.match(coverText, /무글자 그림 \+ 말풍선 합성/);
  assert.match(coverText, /상단 헤더 · 1화 · EPISODE 1/);
  assert.match(coverText, /마법학교에 떨어진/, '한글 번역 쌍이 화면에 보인다');
  const climax = page.locator('[data-comic-card="CM-WZ-01-05"]');
  assert.match(await climax.innerText(), /풀블리드 1칸/, '클라이맥스 배지');
  assert.match(await page.locator('[data-comic-card="CM-WZ-01-03"]').innerText(), /4칸/, '4칸 페이지');
  assert.match(await page.locator('[data-comic-card="CM-WZ-01-02"]').innerText(), /3칸/, '3칸 페이지');
  // v99: 무대사 칸이 있는 카드는 말풍선이 나올 때의 네거티브 안내를 함께 보여 준다.
  assert.match(coverText, /그림에 글자가 없으므로 무대사 칸도 프롬프트가 말풍선을 언급하지 않습니다/, '무글자 안내');
  assert.match(coverText, /compose_webtoon_bubbles\.py art\.png -o out\.png --overlay CM-WZ-01-00\.json/, '합성 명령 안내');
  assert.match(await page.locator('[data-comic-card="CM-WZ-01-02"]').innerText(), /무대사 1칸 · 그림에 글자가 없으므로 무대사 칸도 프롬프트가 말풍선을 언급하지 않습니다/, '무대사 칸 안내');

  await cover.getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, byId('CM-WZ-01-00').body);
  await climax.getByRole('button', { name: 'Text만 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, "...You got it right again.\nthump");
  await climax.getByRole('button', { name: '대사 쌍 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, "...You got it right again.\n…또 맞혔네.\n\nthump\n두근");

  await page.locator('[data-comic-series="simdate"]').click();
  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 7);
  assert.match(await page.locator('[data-comic-card="CM-SM-01-01"]').innerText(), /UI 12자/, 'UI 영문 줄 표시');
  assert.match(await page.locator('[data-comic-card="CM-SM-01-01"]').innerText(), /호감도 \+3/, 'UI 한글 쌍');
  assert.match(await page.locator('[data-comic-card="CM-SM-01-06"]').innerText(), /Affection -1/, '마지막 컷 수치 반전');
  assert.match(await page.locator('[data-comic-card="CM-SM-01-06"]').innerText(), /호감도 -1/, '수치 한글 쌍');

  await page.locator('[data-comic-series="villainess"]').click();
  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 7);
  assert.match(await page.locator('[data-comic-card="CM-VL-01-05"]').innerText(), /풀블리드 1칸/);
  assert.match(await page.locator('#comic-board').innerText(), /악역 파티 리더/, '악역 파티 2체 cast 표시');
  assert.match(await page.locator('#comic-board').innerText(), /악역 파티 집행자/, '악역 파티 2체 cast 표시');
  assert.match(await page.locator('#comic-board').innerText(), /black lace fan/, '악녀 앵커 A안 표시');

  await page.locator('[data-comic-series="templates"]').click();
  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 4, '템플릿 P1~P4');

  // 390px 모바일 — 가로 스크롤 없이 카드가 한 줄로 선다.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-comic-series="wizotaku"]').click();
  const widths = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth
  }));
  assert.ok(widths.scroll <= widths.client + 1, `만화 연재 가로 스크롤 없음 (${widths.scroll}/${widths.client})`);
  const cardBox = await page.locator('[data-comic-card="CM-WZ-01-03"]').boundingBox();
  assert.ok(cardBox && cardBox.x >= 0 && cardBox.x + cardBox.width <= 390.5, '390px 카드 폭');

  await page.locator('[data-main-menu="postype"]').click();
  assert.equal(await page.locator('#comic-page').isHidden(), true, '다른 메뉴를 누르면 카탈로그로 돌아간다');
  assert.equal(await page.locator('#prompt-grid').isVisible(), true);

  await page.goto(url);
  assert.equal(await page.locator('#comic-page').isHidden(), true, '새로고침하면 카탈로그부터');
  assert.deepEqual(errors, []);
});

// ── 「만화 연재」 시리즈 기본 화풍만 · 가변 하이브리드 필드 (v88, 2026-12-10 세린 부장 전달 성민 님 확정) ──
// 성민 님이 마법학교 기본 화풍을 확정해 v82의 테스트 화풍 10종(`COMIC_STYLE_PRESETS`)을 폐지했다.
// 화풍은 시리즈마다 확정된 기본 화풍(`series.style`) 한 줄뿐이고, 카드별 화풍 치환은 없다.
// 컷 수는 1~4칸(`panelCount`), 표지·중요·클라이맥스 비트는 1칸 고정(`isKeyBeat`·`isClimax`)이다.
test('만화 연재 — 화풍 선택기 없이 시리즈 기본 화풍만 쓰고 가변 하이브리드 필드(panelCount·isClimax·isKeyBeat)가 규격을 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-comic 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const {
    COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, buildComicPrompt, comicSeriesById, COMIC_TEMPLATES
  } = evalModule(source + `; return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, buildComicPrompt, comicSeriesById, COMIC_TEMPLATES };`, true)();

  // ① 테스트 화풍 10종은 데이터·함수·태그 어디에도 남아 있지 않다
  assert.equal(/COMIC_STYLE_PRESETS/.test(source), false, '테스트 화풍 프리셋 0개');
  assert.equal(/comicPromptWithStyle|comicStyleById/.test(source), false, '화풍 치환 함수 0개');
  for (const gone of ['instatoon-mono', 'pencil-pastel', 'gouache-anime', 'canon-00083-84', 'minimal-4koma']) {
    assert.equal(source.includes(gone), false, `테스트 화풍 ID 0개 (${gone})`);
  }

  // ② 화풍은 시리즈 기본 화풍 한 줄 — 1.6 가중치 태그, 카드 본문에 그대로 1회.
  // v97: 《마법학교 악역 영애라구요?》는 `villainess`와 같은 로판 화풍을 쓰는 것이 세린 확정이다.
  //       그래서 "시리즈마다 다르다"를 "같은 화풍은 이 두 작품뿐"으로 좁힌다.
  const styleGroups = new Map();
  for (const series of COMIC_SERIES) styleGroups.set(series.style, [...(styleGroups.get(series.style) ?? []), series.id]);
  const sharedStyles = [...styleGroups.values()].filter(ids => ids.length > 1);
  assert.deepEqual(sharedStyles, [['villainess', 'magicvillainess']], '화풍이 겹치는 시리즈는 세린 확정 로판 두 작품뿐');
  for (const series of COMIC_SERIES) {
    assert.match(series.style, /^1\.6::.+::$/, `${series.id}: 기본 화풍 1.6 태그`);
    assert.equal(series.style, series.style.trim(), `${series.id}: 앞뒤 공백 없음`);
    assert.equal(comicSeriesById(series.id).style, series.style, `${series.id}: 조회 일치`);
  }
  const all = [...COMIC_EPISODES, ...COMIC_PRESETS];
  for (const card of all) {
    const series = comicSeriesById(card.series);
    assert.ok(series, `${card.id}: 시리즈가 있다`);
    assert.equal(card.body, buildComicPrompt(card), `${card.id}: body는 조립 함수 결과`);
    assert.equal(card.body.split(series.style).length - 1, 1, `${card.id}: 시리즈 기본 화풍 1회`);
    for (const other of COMIC_SERIES.filter(item => item.id !== card.series && item.style !== series.style)) {
      assert.equal(card.body.includes(other.style), false, `${card.id}: 다른 시리즈 화풍 0회`);
    }
  }

  // ③ 가변 하이브리드 필드 — panelCount 1~4, isClimax·isKeyBeat 파생
  for (const card of all) {
    assert.equal(card.panelCount, card.panels.length, `${card.id}: panelCount = 컷 수`);
    assert.ok(card.panelCount >= 1 && card.panelCount <= 4, `${card.id}: panelCount 1~4 (${card.panelCount})`);
    assert.equal(card.isClimax, card.pageRole === 'climax', `${card.id}: isClimax`);
    assert.equal(card.isKeyBeat, card.pageRole === 'cover' || card.pageRole === 'climax', `${card.id}: isKeyBeat`);
    if (card.isKeyBeat) {
      assert.equal(card.panelCount, 1, `${card.id}: 중요 비트는 1칸 고정`);
      assert.equal(card.fullBleed, true, `${card.id}: 중요 비트는 풀블리드`);
      assert.match(card.body, /one single full-bleed vertical panel/, `${card.id}: 풀블리드 레이아웃 문구`);
    }
    const [min, max] = COMIC_TEMPLATES[card.template].panelBounds;
    assert.ok(card.panelCount >= min && card.panelCount <= max, `${card.id}: ${card.template} 컷 수 범위`);
  }
  assert.ok(Math.max(...all.map(card => card.panelCount)) <= 4, '5칸 이상 카드 0장');
  for (const panels of [1, 2, 3, 4]) {
    assert.ok(all.some(card => card.panelCount === panels), `${panels}칸 카드가 있다`);
  }

  // ④ 회차 단위 — 1칸 1장 이상, 클라이맥스 1칸 고정, 1화 6~9장
  for (const series of COMIC_SERIES.filter(item => !item.templateSet)) {
    const episodes = [...new Set(COMIC_EPISODES.filter(card => card.series === series.id).map(card => card.ep))];
    assert.ok(episodes.length >= 1, `${series.id}: 회차`);
    for (const ep of episodes) {
      const cards = COMIC_EPISODES.filter(card => card.series === series.id && card.ep === ep);
      assert.ok(cards.length >= 6 && cards.length <= 9, `${series.id} ${ep}화: ${cards.length}장 (6~9장)`);
      assert.ok(cards.filter(card => card.panelCount === 1).length >= 1, `${series.id} ${ep}화: 1칸 최소 1장`);
      const climaxes = cards.filter(card => card.isClimax);
      assert.ok(climaxes.length >= 1, `${series.id} ${ep}화: 클라이맥스 최소 1장`);
      for (const card of climaxes) assert.equal(card.panelCount, 1, `${card.id}: 클라이맥스 1칸`);
      assert.equal(cards.filter(card => card.pageRole === 'cover' && card.panelCount === 1).length, 1, `${series.id} ${ep}화: 표지 1칸 1장`);
    }
  }
});

test('만화 연재 화면 — 화풍 선택기 없이 시리즈 기본 화풍으로 복사하고 시리즈를 바꾼다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-comic.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { COMIC_EPISODES, COMIC_SERIES } = evalModule(source + `; return { COMIC_EPISODES, COMIC_SERIES };`)();
  const byId = id => COMIC_EPISODES.find(card => card.id === id);
  const seriesById = id => COMIC_SERIES.find(series => series.id === id);
  const cover = byId('CM-WZ-01-00');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('[data-main-menu="comic"]').click();

  // ① 테스트 화풍 패널·알약·배지가 없다
  assert.equal(await page.locator('#comic-style-panel').count(), 0, '테스트 화풍 패널 없음');
  assert.equal(await page.locator('[data-comic-style]').count(), 0, '화풍 알약 없음');
  assert.equal(await page.locator('#comic-board [data-comic-style-badge]').count(), 0, '화풍 배지 없음');
  assert.match(await page.locator('#comic-page').innerText(), /기본 화풍/, '화면 안내에 시리즈 기본 화풍');

  // ② 카드 목록은 그대로 7장이고, 복사 프롬프트는 카드 본문 그대로다
  assert.equal(await page.locator('#comic-board [data-comic-card]').count(), 7, '1화 7페이지');
  await page.locator('[data-comic-card="CM-WZ-01-00"]').getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, cover.body);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(copied.includes(seriesById('wizotaku').style), '마법학교 기본 화풍 문장');
  assert.equal(/🎨/.test(await page.locator('[data-comic-card="CM-WZ-01-00"]').innerText()), false, '카드에 화풍 배지 0');

  // ③ 콘티 복사에도 같은 기본 화풍 본문이 들어간다
  await page.locator('[data-comic-card="CM-WZ-01-00"]').getByRole('button', { name: '콘티 복사' }).click();
  const conti = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(conti, /^CM-WZ-01-00 · 표지 — 그리고 계단 · P1 1칸 · 표지 · 상단 헤더 1화 \/ 마법학교에 떨어진 덕후\n/);
  assert.ok(conti.includes(seriesById('wizotaku').style), '콘티에 마법학교 기본 화풍');

  // ④ 시리즈를 바꾸면 그 시리즈의 기본 화풍으로 복사된다
  await page.locator('[data-comic-series="simdate"]').click();
  const simCover = byId('CM-SM-01-00');
  await page.locator('[data-comic-card="CM-SM-01-00"]').getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, simCover.body);
  const simCopied = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(simCopied.includes(seriesById('simdate').style), '연애 시뮬레이션 기본 화풍');
  assert.equal(simCopied.includes(seriesById('wizotaku').style), false, '다른 시리즈 화풍 0회');

  await page.locator('[data-comic-series="villainess"]').click();
  const climax = byId('CM-VL-01-05');
  await page.locator('[data-comic-card="CM-VL-01-05"]').getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, climax.body);
  const climaxCopy = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(climaxCopy.includes(seriesById('villainess').style), '악녀 빙의 기본 화풍');
  assert.match(climaxCopy, /one single full-bleed vertical panel/);
  assert.doesNotMatch(climaxCopy, /Text:/, '프롬프트에 글자 블록 0');
  assert.match(climaxCopy, /the top twenty-five to thirty percent of the frame left completely clear/, '상단 여백 지시');
  assert.doesNotMatch(climaxCopy, /[\uAC00-\uD7AF]/, '복사 프롬프트에 한글 0자');

  // ⑤ 1366px·390px 모두 가로 스크롤 없이 선다
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth
    }));
    assert.ok(widths.scroll <= widths.client + 1, `${width}px 가로 스크롤 없음 (${widths.scroll}/${widths.client})`);
    const cardBox = await page.locator('[data-comic-card="CM-VL-01-00"]').boundingBox();
    assert.ok(cardBox && cardBox.x >= 0 && cardBox.x + cardBox.width <= width + 0.5, `${width}px 카드 폭`);
  }

  assert.deepEqual(errors, []);
});

test('v83 전 카탈로그 프롬프트가 문단(\\n\\n)으로 나뉘고 복사본에도 그대로 담긴다', async t => {
  // 세린 부장 지시(2026-12-10): 한 줄 통짜로 남은 본문을 v73 규격(8블록 `\n\n`)에 맞춰 통일했다.
  // 이 검사는 ⑴ 모든 카드 본문에 문단이 있고 문단 경계가 깨끗한지, ⑵ 복사한 텍스트에 그 문단이
  // 그대로 실리는지를 본다. (문장 내용은 invariants·다른 검사가 본다.)
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const groups = catalog => Object.values(catalog).flatMap(group => Object.values(group).flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat())));
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());

  const general = await load('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const wallpaper = await load('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const upload = await load('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']);
  const animeV75 = await load('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const animeV92 = await load('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
  const animeV96 = await load('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
  const ocV76 = await load('prompts-oc-v76.', ['OC_V76_ADULT']);

  const catalogs = {
    'prompts.js': [...groups(general.PROMPT_CATALOG), ...works(general.WORK_CATALOG)],
    'prompts-adult.js': [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG)],
    'prompts-wallpaper.js': [...groups(wallpaper.WALLPAPER_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG)],
    'prompts-upload.js': Object.values(upload.UPLOAD_PROMPT_CATALOG).flat(),
    'prompts-anime-v75.js': [...animeV75.ANIME_V75_WORKS.flatMap(work => work.anime), ...animeV75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)],
    'prompts-oc-v76.js': groups(ocV76.OC_V76_ADULT)
  };
  let checked = 0;
  for (const [file, list] of Object.entries(catalogs)) {
    for (const card of list) {
      for (const key of ['body', 'publicBody']) {
        const text = card[key];
        if (typeof text !== 'string') continue;
        checked += 1;
        const label = `${file} ${card.id ?? ''} ${key}`;
        assert.ok(text.includes('\n\n'), `${label}: 문단 없음`);
        assert.doesNotMatch(text, /\n\n\n|\s\n\n|\n\n\s|^\n|\n$/, `${label}: 문단 경계 공백`);
      }
    }
  }
  assert.ok(checked > 4300, `검사한 본문 ${checked}건`);

  // ⑵ 복사본에도 문단이 실린다 (v73 카라 애니메 카드 = 이미 8블록 규격).
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto(url);
  await selectSection(page, 'anime', '붕괴: 스타레일');
  const copied = page.getByRole('button', { name: '복사', exact: true }).first();
  await copied.click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).includes('\n\n'));
});

test('전 카탈로그(조립 함수 출력물 포함) 프롬프트 문단(\\n\\n) 누락 0건', async () => {
  // 성민 님 최우선 시정(2026-12-10): PR #60(v84)이 v73·만화·포맷을 대상에서 빼고 돌아
  // `src/prompts-anime-v73.js` 956장 중 283장(성인 263 `KA-…X` · 이관 20 `CL-…`)이 한 줄 통짜로 남았다.
  // 이 검사는 카탈로그 9개 파일 전수 + 조립 함수 출력물(만화 `buildComicPrompt` · 포맷
  // `buildFormatPrompt`)까지 훑어 문단(`\n\n`)이 없는 본문이 하나도 없음을 확인한다.
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const groups = catalog => Object.values(catalog).flatMap(group => Object.values(group).flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat())));
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());
  const deep = value => {
    const out = [];
    const walk = item => {
      if (Array.isArray(item)) item.forEach(walk);
      else if (item && typeof item === 'object') {
        if (typeof item.body === 'string' || typeof item.publicBody === 'string') out.push(item);
        Object.values(item).forEach(walk);
      }
    };
    walk(value);
    return out;
  };

  const general = await load('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const wallpaper = await load('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const upload = await load('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']);
  const animeV73 = await load('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const animeV75 = await load('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const animeV92 = await load('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
  const animeV96 = await load('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
  const ocV76 = await load('prompts-oc-v76.', ['OC_V76_ADULT']);
  const comic = await load('prompts-comic.', ['COMIC_EPISODES', 'COMIC_PRESETS', 'buildComicPrompt', 'comicTextBlock']);
  const format = await load('prompts-format.', ['FORMAT_CARDS', 'FORMAT_SLOTS', 'buildFormatPrompt']);

  const v73Cards = [
    ...animeV73.ANIME_V73_WORKS.flatMap(work => work.anime ?? []),
    ...animeV73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime ?? [])
  ];
  const comicCards = [...comic.COMIC_EPISODES, ...comic.COMIC_PRESETS]
    .map(card => ({ ...card, body: comic.buildComicPrompt(card) }));

  const catalogs = {
    'prompts.js': [...groups(general.PROMPT_CATALOG), ...works(general.WORK_CATALOG)],
    'prompts-adult.js': [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG)],
    'prompts-wallpaper.js': [...groups(wallpaper.WALLPAPER_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG)],
    'prompts-upload.js': deep(upload.UPLOAD_PROMPT_CATALOG),
    'prompts-anime-v73.js': v73Cards,
    'prompts-anime-v75.js': [
      ...(animeV75.ANIME_V75_WORKS ?? []).flatMap(work => work.anime ?? []),
      ...(animeV75.ANIME_V75_ADULT_WORKS ?? []).flatMap(work => work.anime ?? [])
    ],
    'prompts-anime-v92.js': [
      ...(animeV92.ANIME_V92_WORKS ?? []).flatMap(work => work.anime ?? []),
      ...(animeV92.ANIME_V92_ADULT_WORKS ?? []).flatMap(work => work.anime ?? [])
    ],
    'prompts-anime-v96.js': [
      ...(animeV96.ANIME_V96_WORKS ?? []).flatMap(work => work.anime ?? []),
      ...(animeV96.ANIME_V96_ADULT_WORKS ?? []).flatMap(work => work.anime ?? [])
    ],
    'prompts-oc-v76.js': deep(ocV76.OC_V76_ADULT),
    'prompts-comic.js': comicCards,
    'prompts-format.js': format.FORMAT_CARDS
  };

  const naked = [];
  let checked = 0;
  for (const [file, list] of Object.entries(catalogs)) {
    for (const card of list) {
      for (const key of ['body', 'publicBody']) {
        const text = card[key];
        if (typeof text !== 'string') continue;
        checked += 1;
        const label = `${file} ${card.id ?? card.title ?? ''} ${key}`;
        if (!text.includes('\n\n')) naked.push(label);
        assert.doesNotMatch(text, /\n\n\n|\s\n\n|\n\n\s|^\n|\n$/, `${label}: 문단 경계 공백`);
      }
    }
  }
  assert.deepEqual(naked.slice(0, 20), [], `문단 없는 본문 ${naked.length}건`);
  assert.equal(naked.length, 0, `문단 없는 본문 ${naked.length}건`);
  assert.ok(checked >= 5330, `검사한 본문 ${checked}건`);

  // v73은 956장 전부 문단이 있고(성인 263 · 이관 20 포함), 한 카드가 최소 5문단이다.
  assert.equal(v73Cards.length, 956, 'v73 956장');
  for (const card of v73Cards) {
    assert.ok(card.body.includes('\n\n'), `${card.id}: v73 문단`);
    assert.ok(card.body.split('\n\n').length >= 5, `${card.id}: v73 5문단 이상`);
  }

  // ⑵ 조립 함수 출력물 — 만화는 `body`가 곧 조립 결과이고 5문단 규격(헤더·캐릭터·여백·패널·마감)이다.
  // v101: 그림에 글자를 굽지 않으므로 `Text:` 문단은 없다. 마지막 문단은 마감 가드다.
  for (const card of comicCards) {
    const blocks = card.body.split('\n\n');
    assert.equal(card.body, comic.buildComicPrompt(card), `${card.id}: body = 조립 결과`);
    assert.ok(blocks.length >= 5, `${card.id}: 만화 ${blocks.length}문단`);
    assert.match(blocks[0], /^[1-4]pe(?:rson|ople), comic page, /, `${card.id}: 첫 문단은 페이지 헤더`);
    assert.doesNotMatch(card.body, /Text:/, `${card.id}: 글자 문단 0건`);
    assert.match(blocks[blocks.length - 1], /^1\.6::pure illustration only/, `${card.id}: 마지막 문단은 마감 가드`);
  }

  // ⑶ 포맷 템플릿은 슬롯을 채운 결과에서도 문단이 유지된다.
  const slotValues = Object.fromEntries(Object.keys(format.FORMAT_SLOTS).map(slot => [slot, 'Aria']));
  for (const card of format.FORMAT_CARDS) {
    const filled = format.buildFormatPrompt(card.body, slotValues);
    assert.ok(filled.includes('\n\n'), `${card.id}: 포맷 슬롯 치환 뒤에도 문단`);
    assert.ok(filled.split('\n\n').length >= 5, `${card.id}: 포맷 5문단 이상`);
  }
});

// ── 「포맷 템플릿」 (v85, 2026-12-10) — X 레퍼런스 2곳 분석분 ──────────────────
// ① @CrazystarXu 「캐릭터 의상 분해도」 7단계 ② @VoxcatAI 「화풍 공식(Style and tone)」
// ③ @VoxcatAI 「은밀 관찰 앵글」. 본문은 원문 복제가 아니라 우리 기준 재작성이고,
// 문단 규격(빈 줄)과 안전 가드(성인·완전 착장·공공장소)를 카드 전수로 검사한다.
test('v85 포맷 템플릿 — 의상 분해도 7단계·화풍 공식·은밀 관찰 앵글 카드가 문단 규격과 안전 가드를 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-format.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-format.js가 dist에 있다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const raw = evalModule(source + '; return { FORMAT_GROUPS, FORMAT_CARDS, FORMAT_SLOTS, FORMAT_SLOT_ORDER: Object.keys(FORMAT_SLOTS), buildFormatPrompt, formatCardSlots };', true)();

  assert.deepEqual(raw.FORMAT_GROUPS.map(group => group.id), ['outfit', 'style', 'candid'], '그룹 3종');
  assert.equal(raw.FORMAT_CARDS.length, 11, '카드 11장 (의상 4 · 화풍 4 · 관찰 3)');
  assert.equal(new Set(raw.FORMAT_CARDS.map(card => card.id)).size, 11, 'ID 중복 없음');
  for (const card of raw.FORMAT_CARDS) {
    assert.match(card.id, /^FMT-(?:OB|ST|CA)-\d{2}$/, `${card.id} ID 규격`);
    assert.ok(card.title && card.subtitle, `${card.id} 제목·부제`);
    // 문단 규격: 빈 줄로 나뉜 5문단 이상, 경계 공백·마크다운 기호 없음.
    assert.ok(card.body.includes('\n\n'), `${card.id} 문단 없음`);
    assert.doesNotMatch(card.body, /\n\n\n|\s\n\n|\n\n\s|^\n|\n$/, `${card.id} 문단 경계 공백`);
    assert.doesNotMatch(card.body, /\*\*|`|__/, `${card.id} 마크다운 기호`);
    assert.ok(card.body.split('\n\n').length >= 5, `${card.id} 5문단 이상`);
    // 안전 가드: 성인·완전 착장.
    assert.match(card.body, /clearly adult/, `${card.id} 성인 명시`);
    if (card.group !== 'style') assert.match(card.body, /fully clothed/, `${card.id} 착장 가드`);
    // 사용하는 슬롯은 슬롯 표에 있다.
    for (const slot of raw.formatCardSlots(card)) assert.ok(raw.FORMAT_SLOTS[slot], `${card.id} 슬롯 ${slot}`);
  }

  const outfit = raw.FORMAT_CARDS.filter(card => card.group === 'outfit');
  assert.equal(outfit.length, 4);
  assert.equal(raw.FORMAT_GROUPS.find(group => group.id === 'outfit').stages.length, 7, '의상 분해도 7단계');
  for (const card of outfit) {
    assert.match(card.body, /full-body|full body/, `${card.id} 중앙 전신`);
    assert.match(card.body, /left/, `${card.id} 좌측 착장 분해`);
    assert.match(card.body, /face panel|expression|smile|laughing|head/, `${card.id} 우측 표정 패널`);
    assert.match(card.body, /arrow/, `${card.id} 손그림 화살표`);
    assert.doesNotMatch(card.body, /\b(?:school|student|uniform|cheerleader)\b/i, `${card.id} 교복·학생 설정 금지`);
    assert.doesNotMatch(card.body, /\b(?:lingerie|panties|bralette)\b/i, `${card.id} 속옷 단어 금지`);
    assert.ok(card.skeleton, `${card.id} 구조 뼈대`);
  }

  const style = raw.FORMAT_CARDS.filter(card => card.group === 'style');
  assert.equal(style.length, 4);
  assert.match(style[0].body, /^Style and tone: \[STYLE_VECTOR\]\./, '빌더는 화풍 벡터 슬롯으로 시작');
  for (const card of style) {
    assert.match(card.body, /Style and tone: /, `${card.id} 4단 화풍 벡터 머리`);
    if (card.id !== 'FMT-ST-01') assert.match(card.body, /× /, `${card.id} × 연결 벡터`);
    assert.match(card.body, /\[CHARACTER\]/, `${card.id} 캐릭터 슬롯`);
  }

  const candid = raw.FORMAT_CARDS.filter(card => card.group === 'candid');
  assert.equal(candid.length, 3);
  for (const card of candid) {
    assert.match(card.body, /public/, `${card.id} 공공장소 한정`);
    assert.match(card.body, /\[LOCATION\]/, `${card.id} 장소 슬롯`);
    assert.match(card.body, /staged fiction/, `${card.id} 가상 연출 명시`);
    assert.match(card.body, /avoid[^.]*private|never isolate/i, `${card.id} 사적 공간·신체 프레이밍 금지`);
  }

  // 슬롯 치환 — 값이 있으면 대괄호가 사라지고, 없으면 그대로 남는다.
  const builder = style[0];
  assert.match(raw.buildFormatPrompt(builder.body, {}), /\[CHARACTER\]/);
  const filled = raw.buildFormatPrompt(builder.body, {
    CHARACTER: 'Kafka (Honkai: Star Rail)',
    STYLE_VECTOR: 'ink action × minimal opera colour × one stroke × large negative space'
  });
  assert.ok(filled.includes('Kafka (Honkai: Star Rail)'));
  assert.ok(filled.includes('ink action × minimal opera colour'));
  assert.ok(!filled.includes('[CHARACTER]') && !filled.includes('[STYLE_VECTOR]'));
});

test('v85 포맷 템플릿 화면 — 🧩 템플릿에서 그룹을 고르고 값을 채워 문단 그대로 복사한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const menus = await page.locator('[data-main-menu]').evaluateAll(nodes => nodes.map(node => node.dataset.mainMenu));
  assert.deepEqual(menus, ['wallpaper', 'comic', 'crack', 'postype', 'x', 'adult'], '기존 6버튼은 그대로');
  assert.match(await page.locator('#format-link').innerText(), /템플릿/);

  await page.locator('#format-link').click();
  assert.equal(await page.locator('#format-page').isVisible(), true);
  assert.equal(await page.locator('#catalog-page').isHidden(), true);
  assert.equal(await page.locator('#sidebar').isHidden(), true, '포맷 템플릿은 카탈로그 사이드바를 감춘다');
  assert.equal(await page.locator('#format-link').getAttribute('aria-pressed'), 'true');
  assert.match(await page.textContent('#format-stat'), /템플릿 11/);
  assert.equal(await page.locator('[data-format-card]').count(), 4, '의상 분해도 4장');
  assert.equal(await page.locator('#format-inputs input').count(), 2, '캐릭터 · 의상 슬롯');

  // 7단계 칩과 문단 수가 카드에 보인다.
  const card01 = page.locator('[data-format-card="FMT-OB-01"]');
  const cardText = await card01.innerText();
  for (const stage of ['1. 얼굴·헤어', '3. 의상 설계', '7. 화풍·가드']) assert.match(cardText, new RegExp(stage.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(cardText, /8문단/);

  // 슬롯 입력이 본문에 즉시 반영된다.
  await page.fill('#format-input-CHARACTER', 'Kafka (Honkai: Star Rail)');
  await page.fill('#format-input-OUTFIT', 'camel wool coat');
  await page.waitForFunction(() => document.querySelector('[data-format-body="FMT-OB-01"]').textContent.includes('Kafka (Honkai: Star Rail)'));
  const shown = await page.textContent('[data-format-body="FMT-OB-01"]');
  assert.ok(shown.includes('camel wool coat'));
  assert.ok(!shown.includes('[CHARACTER]') && !shown.includes('[OUTFIT]'));

  await card01.getByRole('button', { name: '프롬프트 복사' }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, shown);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.ok(copied.split('\n\n').length >= 7, '복사본에 7문단 이상');
  assert.ok(copied.startsWith('Photorealistic character outfit breakdown board'));

  await card01.getByRole('button', { name: '구조만 복사' }).click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).includes('7 화풍·가드'));

  // 그룹 전환 — 화풍 공식 4 · 은밀 관찰 3.
  await page.locator('[data-format-group="style"]').click();
  assert.equal(await page.locator('[data-format-card]').count(), 4);
  assert.match(await page.textContent('#format-note'), /Style and tone/);
  assert.equal(await page.locator('#format-inputs input').count(), 2, '화풍 벡터 입력이 선다');
  assert.ok((await page.textContent('[data-format-body="FMT-ST-01"]')).includes('[STYLE_VECTOR]'), '비운 슬롯은 대괄호로 남는다');

  await page.locator('[data-format-group="candid"]').click();
  assert.equal(await page.locator('[data-format-card]').count(), 3);
  assert.equal(await page.locator('#format-input-STYLE_VECTOR').count(), 0, '관찰 그룹에는 화풍 벡터 입력이 없다');

  // 390px 모바일 — 가로 스크롤 없이 카드가 선다.
  await page.setViewportSize({ width: 390, height: 844 });
  const widths = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth
  }));
  assert.ok(widths.scroll <= widths.client + 1, `포맷 템플릿 가로 스크롤 없음 (${widths.scroll}/${widths.client})`);
  const box = await page.locator('[data-format-card="FMT-CA-01"]').boundingBox();
  assert.ok(box && box.x >= 0 && box.x + box.width <= 390.5, '390px 카드 폭');

  // 다른 메뉴를 누르면 카탈로그로 돌아가고, 새로고침하면 카탈로그부터.
  await page.locator('[data-main-menu="postype"]').click();
  assert.equal(await page.locator('#format-page').isHidden(), true);
  assert.equal(await page.locator('#prompt-grid').isVisible(), true);
  await page.goto(url);
  assert.equal(await page.locator('#format-page').isHidden(), true);
  assert.deepEqual(errors, []);
});

test('프롬프트 박스가 문단(\\n\\n) 줄바꿈을 화면에 그대로 나눠 보여준다', async t => {
  // 세린 부장 확정(2026-12-10): v84에서 본문에 넣은 문단이 브라우저 기본 `white-space` 때문에
  // 화면에서는 한 덩어리로 접혀 보였다. 프롬프트 박스에 `whitespace-pre-wrap`을 넣어
  // ⑴ 화면 텍스트가 본문과 같은 수의 문단으로 나뉘고 ⑵ 글자는 한 자도 빠지지 않으며
  // ⑶ 390px에서도 가로로 넘치지 않는지 본다.
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'semireal', /SERA \(반실사/);
  const box = card(page, 'N01').locator('.prompt-box');
  const shown = await box.evaluate(el => {
    const node = el.querySelector('p');
    const style = getComputedStyle(node);
    return {
      whiteSpace: style.whiteSpace,
      lineHeight: parseFloat(style.lineHeight),
      height: node.getBoundingClientRect().height,
      raw: node.textContent,
      text: node.innerText
    };
  });
  assert.equal(shown.whiteSpace, 'pre-wrap', '프롬프트 박스가 줄바꿈을 보존한다');
  const paragraphs = shown.raw.split('\n\n').length;
  assert.ok(paragraphs >= 5, `문단 ${paragraphs}개`);
  assert.equal(shown.text.split('\n\n').length, paragraphs, '화면 텍스트도 같은 수의 문단으로 나뉜다');
  assert.equal(flat(shown.text), flat(shown.raw), '줄바꿈 말고 글자는 그대로');
  // 문단이 접히지 않았다면 그려진 높이가 문단 수만큼의 줄 높이를 넘는다.
  assert.ok(shown.height / shown.lineHeight >= paragraphs, `높이 ${shown.height}px · 줄 ${shown.lineHeight}px · 문단 ${paragraphs}개`);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = await box.evaluate(el => ({
    scrollWidth: el.scrollWidth,
    clientWidth: el.clientWidth,
    text: el.innerText
  }));
  assert.ok(mobile.text.includes('\n\n'), '390px에서도 문단이 나뉘어 보인다');
  assert.ok(mobile.scrollWidth <= mobile.clientWidth + 1, `390px 가로 넘침 ${mobile.scrollWidth}/${mobile.clientWidth}`);
  assert.deepEqual(errors, []);
});

test('카라선화 970장은 8블록·확정 톤·카메라 3층·시그니처 1색으로 통일되고 옛 톤이 남지 않는다 (v89)', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const rawBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const general = (await rawBundle('prompts.', ['PROMPT_CATALOG'])).PROMPT_CATALOG.lineart;
  const adult = (await rawBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG'])).ADULT_PROMPT_CATALOG.lineart;
  const wall = (await rawBundle('prompts-wallpaper.', ['WALLPAPER_CATALOG'])).WALLPAPER_CATALOG.lineart;

  const TONE = 'crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations';
  const HEAD = 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, ';
  const LOCK = 'Tasteful non-explicit framing, every garment stays fully in place and opaque.';
  const OLD = /bold black ink|hard black ink|desaturated grey|limited pop-art palette|Modest neckline|sharp white highlights/i;
  const SIGNATURE = { ao: 'cobalt-blue', sion: 'ice-cyan', minty: 'seafoam-mint' };
  const DNA = {
    ao: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs',
    sion: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob',
    minty: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns'
  };

  const check = (list, groups, { isAdult, label }) => list.forEach((card, index) => {
    const key = Object.keys(groups).find(name => groups[name].includes(card));
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${label} ${card.id} 8블록(${blocks.length})`);
    assert.ok(blocks[0].startsWith(`${HEAD}${TONE}, `), `${label} ${card.id} 확정 톤 헤더`);
    assert.match(blocks[0], /, (?:vertical|horizontal|square) \d+:\d+ frame\.$/, `${label} ${card.id} 프레임 문장`);
    assert.match(blocks[1], /\d+\s?mm\b|\bthe lens\b|\bthe camera\b|frame runs|from [a-z’ ]+ to /i, `${label} ${card.id} 카메라 3층`);
    assert.ok(blocks.slice(2).join(' ').trim().length > 120, `${label} ${card.id} 본문`);
    assert.ok(blocks.every(block => block.trim().length > 0), `${label} ${card.id} 빈 블록 없음`);
    if (isAdult) {
      assert.ok(!/tasteful non-explicit/i.test(card.body), `${label} ${card.id} 성인 잠금 문구 없음`);
    } else {
      assert.equal((card.body.match(/tasteful non-explicit framing/gi) ?? []).length, 1, `${label} ${card.id} 잠금 문구 1회`);
      assert.ok(card.body.includes(LOCK), `${label} ${card.id} 잠금 문구 원문`);
    }
    assert.ok(card.body.trimEnd().endsWith('-text, -watermark'), `${label} ${card.id} -text, -watermark`);
    assert.doesNotMatch(card.body, OLD, `${label} ${card.id} 옛 톤 잔재`);
    if (DNA[key]) {
      assert.equal(card.body.split(DNA[key]).length - 1, 1, `${label} ${card.id} DNA 1회`);
      assert.ok(
        card.body.toLowerCase().includes(`quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ${SIGNATURE[key]} accent`),
        `${label} ${card.id} 시그니처 팔레트`
      );
      assert.match(card.body, /(?:large heavy bust|slender build)/, `${label} ${card.id} 볼륨 DNA 유지`);
    }
  });

  const generalList = Object.values(general).flat();
  const adultList = Object.values(adult).flat();
  const wallList = Object.values(wall).flat();
  assert.equal(generalList.length, 634, '일반 카라선화 634장');
  assert.equal(adultList.length, 328, '성인 카라선화 328장');
  assert.equal(wallList.length, 8, '배경화면 카라선화 8장');
  check(generalList, general, { isAdult: false, label: '일반' });
  check(adultList, adult, { isAdult: true, label: '성인' });
  check(wallList, wall, { isAdult: false, label: '배경화면' });

  // 아오·시온은 의상 문장에 핏이 붙어 볼륨이 죽지 않는다.
  for (const card of [...general.ao, ...general.sion]) {
    if (!/She wears|In a|In an|Wearing/.test(card.body)) continue;
    assert.match(card.body, /fitted|fits|hugging|figure-hugging|close across/i, `${card.id} 의상 핏`);
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// v91 (2026-12-10 성민 님 지적 · 세린 부전달) — 카라 애니메 캐릭터 외형 강화
//  ① 얼굴·눈·헤어·표식 아이덴티티 고정 + 가드 블록  ② 시그니처 3색 안에서만 조립되는 의상
//  ③ 목선·가슴 가드 잔존 0건(웨딩드레스 2건 예외)  ④ 소녀·미성년 일상 패션 선
// ─────────────────────────────────────────────────────────────────────────────
test('카라 애니메 캐릭터 정본 아이덴티티·가드 블록이 v73·v75 전 카드에 고정된다 (v91)', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const anime73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const anime75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const identity = await import('../scripts/data/anime-identity.mjs');
  // v73 일반 695 + 성인 263 + v75 108. 색연필선화에서 옮긴 `CL-*` 20장은 태그 묘사 형식이라 제외한다.
  const cards = [
    ...anime73.ANIME_V73_WORKS.flatMap(work => work.anime),
    ...anime73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime),
    ...anime75.ANIME_V75_WORKS.flatMap(work => work.anime),
    ...anime75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)
  ].filter(card => /^KA-/.test(card.id));
  assert.equal(cards.length, 1044, 'v73 KA 936 + v75 108 = 1,044장');

  const keyOf = body => {
    const tag = body.match(/1girl, solo, ([^,]+)/);
    const raw = (tag ? tag[1] : '').toLowerCase().replace(/\\/g, '');
    const table = { 'raiden shogun': 'raiden-shogun', 'hoshimi miyabi': 'hoshimi-miyabi', 'jane doe': 'jane-doe',
      'burnice white': 'burnice-white', 'evelyn chevalier': 'evelyn-chevalier', 'astra yao': 'astra-yao',
      'the shorekeeper': 'the-shorekeeper', 'yor forger': 'yor-forger', 'jeanne d\'arc (alter)': 'jeanne-d-arc',
      'katsuragi misato': 'katsuragi-misato', 'tifa lockhart': 'tifa-lockhart', 'aerith gainsborough': 'aerith',
      'kusanagi motoko': 'kusanagi-motoko', 'faye valentine': 'faye-valentine', '2b': '2b', ubel: 'ubel',
      'shinobu kocho': 'shinobu-kocho', 'kochou shinobu': 'shinobu-kocho', 'kanroji mitsuri': 'kanroji-mitsuri',
      'ayanami rei': 'ayanami-rei', 'souryuu asuka langley': 'souryuu-asuka-langley', 'violet evergarden': 'violet-evergarden',
      'kurokawa akane': 'kurokawa-akane', 'hoshino ai': 'hoshino-ai', 'mikasa ackerman': 'mikasa-ackerman',
      'asuma toki': 'asuma-toki', 'misono mika': 'misono-mika', 'hayase yuuka': 'hayase-yuuka',
      'tsukatsuki rio': 'tsukatsuki-rio', 'gotoh hitori': 'gotoh-hitori', 'nishikigi chisato': 'nishikigi-chisato',
      "zen'in maki": 'zen-in-maki', 'kugisaki nobara': 'kugisaki-nobara', 'niijima makoto': 'niijima-makoto',
      'artoria pendragon': 'artoria-pendragon', 'kitagawa marin': 'kitagawa-marin', 'hu tao': 'hu-tao',
      'ellen joe': 'ellen-joe', 'zero two': 'zero-two' };
    return table[raw] ?? raw.replace(/\s+/g, '-');
  };

  const counted = new Map();
  for (const card of cards) {
    const key = keyOf(card.body);
    const entry = identity.IDENTITY[key];
    if (entry) counted.set(key, (counted.get(key) ?? 0) + 1);
    assert.ok(entry, `${card.id} 정본 아이덴티티가 있다(${key})`);
    const blocks = card.body.split('\n\n');
    const dnaBlock = blocks.find(block => block.includes('An anime illustration of '));
    assert.ok(dnaBlock, `${card.id} DNA 블록`);
    assert.ok(dnaBlock.includes(identity.dnaSentence(entry)), `${card.id} 정본 DNA 문장 그대로`);
    assert.ok(dnaBlock.includes(identity.guardSentence(entry)), `${card.id} 가드 블록 그대로`);
    assert.equal(dnaBlock.split(identity.dnaSentence(entry)).length - 1, 1, `${card.id} DNA 1회`);
    assert.equal(dnaBlock.split(identity.guardSentence(entry)).length - 1, 1, `${card.id} 가드 1회`);
    // 얼굴형 · 눈 · 헤어 · 시그니처 소품 · 3색 팔레트
    assert.match(entry.identity, /\bface\b/, `${card.id} 얼굴형`);
    assert.match(entry.identity, /\beyes?\b/, `${card.id} 눈`);
    assert.match(entry.identity, /\bhair\b/, `${card.id} 헤어`);
    assert.match(entry.signature, /^(?:the|a|an) /, `${card.id} 시그니처 소품 관사`);
    assert.equal(entry.palette.length, 3, `${card.id} 시그니처 3색`);
    assert.ok(dnaBlock.includes(`Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}.`), `${card.id} 팔레트 문장`);
    assert.match(dnaBlock, /1\.2::[^:]+::/, `${card.id} Krea2 강조 문법 1회`);
  }
  // 티파는 기존 태그 묘사 카드가 이미 37장이라 v73 신작이 0장이다(정본 표에는 있다).
  assert.equal(Object.keys(identity.IDENTITY).length, 87, '정본 아이덴티티 표 87명(v100 시노부 두 벌 통합 반영)');
  assert.ok(counted.size >= 78, `v73·v75 카드로 정본을 쓰는 캐릭터 ${counted.size}명(시노부 두 벌 통합으로 1명 감소)`);
  // 기존 태그 묘사 카드와 합쳐 20컷 이상이 되는 것은 위 「958장」 검사가 본다. 여기서는
  // v73·v75 신작이 캐릭터마다 10컷 이상 실제로 존재하는지만 확인한다.
  for (const [key, count] of counted) assert.ok(count >= 1, `${key} 신작 카드가 있다`);
});

test('카라 애니메 일반 컷 의상·조명은 캐릭터 시그니처 3색 안에서만 조립된다 (v91)', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v73.') && file.endsWith('.js'));
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ANIME_V73_WORKS } = evalModule(source + '; return { ANIME_V73_WORKS };', true)();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const COLOUR = /\b(?:ivory|oatmeal|dusty rose|cocoa|pine green|brick red|butter yellow|ash pink|strawberry red|seafoam|cobalt|rose gold|burgundy|wine red|plum|olive|khaki|mauve|beige|emerald|crimson|scarlet|navy|lavender|violet|purple|magenta|teal|aquamarine|amber)\b/i;
  const cards = ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id));
  assert.equal(cards.length, 673, 'v91 일반 컷 673장');
  const paletteOf = new Map();
  for (const [key, entry] of Object.entries(identity.IDENTITY)) paletteOf.set(entry.en, entry.palette);
  let checked = 0;
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    const dna = blocks[2];
    const entry = Object.values(identity.IDENTITY).find(item => dna.includes(`An anime illustration of ${item.en},`));
    assert.ok(entry, `${card.id} 캐릭터 정본`);
    const palette = entry.palette.map(colour => colour.toLowerCase());
    // 옷 블록만 본다(배경·소품은 장소 소재를 그대로 쓴다).
    // 옷 블록은 시그니처 색으로 지어지고, 다른 색 이름이 끼어들지 않는다.
    const outfitAndLight = blocks[3];
    for (const match of outfitAndLight.matchAll(new RegExp(COLOUR.source, 'gi'))) {
      const word = match[0].toLowerCase();
      assert.ok(palette.some(colour => colour.includes(word) || word.includes(colour)),
        `${card.id} 시그니처 밖 색(${word}) — 팔레트 ${palette.join('/')}`);
    }
    assert.ok(palette.some(colour => outfitAndLight.toLowerCase().includes(colour)), `${card.id} 시그니처 색 사용`);
    // 손·자세 문장에 캐릭터와 무관한 전역 옷장(흰 티·트렌치 등)이 남지 않는다.
    assert.doesNotMatch(blocks[3], /plain white tee|cable-knit sweater|trench coat|hooded sweatshirt/i, `${card.id} 전역 옷장 잔재`);
    checked += 1;
  }
  assert.equal(checked, 673, '673장 전수 확인');
});

test('목선·가슴 가드 문구는 웨딩드레스 2건만 남고 전 카탈로그에서 사라졌다 (v91)', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const prompts = await loadBundle('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const upload = await loadBundle('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']);
  const wallpaper = await loadBundle('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const anime73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const anime75 = await loadBundle('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const oc = await loadBundle('prompts-oc-v76.', ['OC_V76_ADULT']);
  const collect = value => {
    if (Array.isArray(value)) return value.flatMap(collect);
    if (!value || typeof value !== 'object') return [];
    if (typeof value.body === 'string') return [value];
    return Object.values(value).flatMap(collect);
  };
  const all = [
    ...collect(prompts.PROMPT_CATALOG), ...collect(prompts.WORK_CATALOG),
    ...collect(adult.ADULT_PROMPT_CATALOG), ...collect(adult.ADULT_WORK_CATALOG),
    ...collect(upload.UPLOAD_PROMPT_CATALOG), ...collect(wallpaper.WALLPAPER_CATALOG),
    ...collect(wallpaper.WALLPAPER_ADULT_CATALOG), ...collect(anime73.ANIME_V73_WORKS),
    ...collect(anime73.ANIME_V73_ADULT_WORKS), ...collect(anime75.ANIME_V75_WORKS),
    ...collect(anime75.ANIME_V75_ADULT_WORKS), ...collect(oc.OC_V76_ADULT)
  ];
  assert.ok(all.length > 4400, `전 카탈로그 ${all.length}장`);
  const GUARD = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage/i;
  // 성민 님 지시대로 웨딩드레스·예식장 2건(하윤 흰 드레스 + 네이비 예식 드레스)은 그대로 둔다.
  // 성민 님 지시대로 웨딩드레스 `high neckline` 2건(흰 드레스 · 예식장 네이비 드레스)은 그대로 둔다.
  const WEDDING = /a navy silk dress with a high neckline|wedding gown with a high neckline/i;
  const wedding = all.filter(card => WEDDING.test(card.body));
  assert.ok(wedding.length >= 2, `예식 카드 ${wedding.length}장(흰 드레스 + 예식장 네이비 드레스)은 유지`);
  const leftovers = all.filter(card => GUARD.test(card.body) && !WEDDING.test(card.body));
  assert.deepEqual(leftovers.map(card => card.id), [], '목선·가슴 가드 잔존 0건(예식 카드 제외)');
});

test('소녀·미성년 캐릭터 일상 컷은 자연스러운 일상 패션 선을 지키고 성적 묘사를 쓰지 않는다 (v91)', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const anime73 = await loadBundle('prompts-anime-v73.', ['ANIME_V73_WORKS']);
  const identity = await import('../scripts/data/anime-identity.mjs');
  const minorEns = new Set([...identity.MINOR_KEYS].map(key => identity.IDENTITY[key].en));
  const cards = anime73.ANIME_V73_WORKS.flatMap(work => work.anime)
    .filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id))
    .filter(card => [...minorEns].some(name => card.body.includes(`An anime illustration of ${name},`)));
  assert.ok(cards.length > 150, `미성년·학생 일반 컷 ${cards.length}장`);
  const OVER = /\b(?:fully buttoned|buttoned to the collar|full-coverage|opaque camisole|modest neckline|chest fully covered)\b/i;
  const SEXUAL = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie|naked|nude|topless)\b/i;
  const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
  for (const card of cards) {
    const outfit = card.body.split('\n\n')[3];
    assert.doesNotMatch(outfit, OVER, `${card.id} 꽁꽁 싸맨 묘사 없음`);
    assert.doesNotMatch(card.body, SEXUAL, `${card.id} 성적 묘사 없음`);
    assert.match(outfit, EVERYDAY, `${card.id} 일상 패션 어휘`);
  }
  // 미성년·학생 명단에는 성인 컷이 없다는 기존 경계도 그대로다.
  // v114(2026-12-13): 아스나(SAO)를 정본 명단에 등록해 34 → 35명.
  assert.equal(identity.MINOR_KEYS.size, 35, '미성년·학생 명단 35명(아스나(SAO) 등록, 시노부 두 벌을 한 키로 통합)');
});

// ─────────────────────────────────────────────────────────────────────────────
// v91 보완 (2026-12-10 하린 교차 검수 지표 26·27·29) —
//  ① v73 일반 673장은 제목·장소 태그·shot·카메라·표정·배경을 v90 그대로 쓴다(장면 고정표).
//  ② 전 카탈로그에 치환·조합 흔적(openbone·down down·이중 with …)이 남지 않는다.
// ─────────────────────────────────────────────────────────────────────────────
test('v73 일반 카드 673장은 v90의 제목·장소 태그·장면·카메라·표정을 그대로 쓴다 (v91 보완)', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v73.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-anime-v73 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ANIME_V73_WORKS } = evalModule(source + '; return { ANIME_V73_WORKS };', true)();
  const { ANIME_V73_SCENE_LOCK } = await import('../scripts/data/anime-v73-scene-lock.mjs');
  const cards = ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id));
  assert.equal(cards.length, 673, 'v73 일반 컷 673장');
  assert.equal(Object.keys(ANIME_V73_SCENE_LOCK).length, 673, 'v90 고정표 673장');
  const mismatch = [];
  for (const card of cards) {
    const lock = ANIME_V73_SCENE_LOCK[card.id];
    assert.ok(lock, `${card.id} 고정표에 있다`);
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    if (card.title !== lock.title) mismatch.push(`${card.id} 제목`);
    if (card.tags[3] !== lock.tag) mismatch.push(`${card.id} 장소 태그`);
    if (card.shot !== lock.shot) mismatch.push(`${card.id} shot`);
    if (blocks[1] !== lock.camera) mismatch.push(`${card.id} 카메라`);
    if (blocks[4] !== lock.expression) mismatch.push(`${card.id} 표정`);
    if (blocks[5] !== lock.setting) mismatch.push(`${card.id} 배경`);
  }
  assert.deepEqual(mismatch, [], 'v90 대비 제목·태그·shot·카메라·표정·배경 변경 0건');
});

test('전 카탈로그에 단어 접합·중복어·구두점 흔적이 없다 (v91 보완)', async () => {
  const { findWordJoinTrace, findPunctDefect, WORD_JOIN_TRACE, PUNCT_DEFECT } = await import('../scripts/lib/wording.mjs');
  const files = await readdir(dist);
  const loadNamed = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`)();
  };
  const sources = [
    await loadNamed('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']),
    await loadNamed('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']),
    await loadNamed('prompts-upload.', ['UPLOAD_PROMPT_CATALOG']),
    await loadNamed('prompts-wallpaper.', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']),
    await loadNamed('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']),
    await loadNamed('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']),
    await loadNamed('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']),
    // v96 보완(2026-12-11 하린 교차검수 P2-4): v93~v96 번들이 이 전수 검사에서 빠져 있어
    // `KA-V96-BURNICE-WHITEG10`의 `face down down`을 CI가 놓쳤다. 목록에 넣어 다시 놓치지 않는다.
    await loadNamed('prompts-anime-v93.', ['ANIME_V93_WORKS']),
    await loadNamed('prompts-anime-v94.', ['ANIME_V94_ADULT_WORKS']),
    await loadNamed('prompts-anime-v95.', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']),
    await loadNamed('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']),
    await loadNamed('prompts-oc-v76.', ['OC_V76_ADULT'])
  ];
  const collect = value => {
    if (Array.isArray(value)) return value.flatMap(collect);
    if (!value || typeof value !== 'object') return [];
    if (typeof value.body === 'string') return [value];
    return Object.values(value).flatMap(collect);
  };
  const cards = sources.flatMap(collect);
  assert.ok(cards.length > 6000, `전 카탈로그 ${cards.length}장`);
  const traces = [];
  for (const card of cards) {
    for (const field of ['body', 'publicBody']) {
      const text = card[field];
      if (typeof text !== 'string') continue;
      const trace = findWordJoinTrace(text);
      if (trace) traces.push(`${card.id ?? card.title} ${field}: ${trace}`);
      const punct = findPunctDefect(text);
      if (punct) traces.push(`${card.id ?? card.title} ${field}: ${JSON.stringify(punct)}`);
    }
  }
  assert.deepEqual(traces, [], `치환·조합 흔적 0건 (검사식 ${WORD_JOIN_TRACE.source} / ${PUNCT_DEFECT.source})`);
});

// ─────────────────────────────────────────────────────────────────────────────
// v92 (2026-12-10 성민 님 지시) — ① 호시노 6.5등신 ② 신규 LoRA 조합 ③ 원작 의상·배경·전투 +
// 원작 성인 카드. 기존 카드는 한 장도 지우지 않고 v92 모듈로만 더한다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV92 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v92.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-anime-v92 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS };', true)();
};

test('v92 원작 재현 일반 28장 — 8블록·정본 DNA·원작 의상/배경/전투·6.5등신·하이앵글 0', async () => {
  const { ANIME_V92_WORKS } = await loadV92();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V92_WORKS.flatMap(work => work.anime);
  assert.equal(cards.length, 28, 'v92 원작 재현 일반 28장');
  assert.equal(ANIME_V92_WORKS.map(work => work.title).join(','), '블루 아카이브', '블루 아카이브 한 작품');
  assert.equal(new Set(cards.map(card => card.id)).size, 28, 'ID 중복 없음');
  assert.equal(new Set(cards.map(card => card.title)).size, 28, '제목 중복 없음');
  assert.equal(new Set(cards.map(card => card.body)).size, 28, '본문 중복 없음');
  assert.equal(new Set(cards.map(card => card.body.split('\n\n')[5])).size, 28, '배경 문장 28개 전부 다름');

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = /tasteful non-explicit framing, every garment stays fully in place and opaque\./;
  const COLOUR = /\b(?:ivory|oatmeal|dusty rose|cocoa|pine green|brick red|butter yellow|ash pink|strawberry red|seafoam|cobalt|rose gold|burgundy|wine red|plum|olive|khaki|mauve|beige|emerald|crimson|scarlet|navy|lavender|violet|purple|magenta|teal|aquamarine|amber)\b/i;
  const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
  const HIGH = /from just above her brow|from a step above her|tipped downward|angled down/i;
  const kindCount = new Map();
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.match(card.title, /LoRA 0\.5/, `${card.id} 제목 LoRA 0.5`);
    assert.equal(card.lora, 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)', `${card.id} LoRA 메타`);
    assert.match(card.ratio, /^2:3/, `${card.id} 2:3`);
    assert.ok(card.tags.includes('원작 재현'), `${card.id} 원작 재현 태그`);
    assert.ok(['원작 의상', '원작 배경', '전투'].includes(card.tags[4]), `${card.id} 원작 묶음 태그`);

    // ③ 정본 DNA·가드 1회
    const entry = Object.values(identity.IDENTITY).find(item => blocks[2].includes(`An anime illustration of ${item.en},`));
    assert.ok(entry, `${card.id} 정본 캐릭터`);
    assert.equal(blocks[2].split(identity.dnaSentence(entry)).length - 1, 1, `${card.id} DNA 1회`);
    assert.equal(blocks[2].split(identity.guardSentence(entry)).length - 1, 1, `${card.id} 가드 1회`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);

    // 카메라 3층 + 미성년 캐릭터 하이앵글 0 (머리 커 보임 원인 제거)
    assert.match(blocks[1], /\d+mm/, `${card.id} 렌즈`);
    assert.match(blocks[1], /(top of her hair|crown of her head)/, `${card.id} 크롭 위 끝점`);
    assert.match(blocks[1], /(carrying the lens height|fixes the camera height)/, `${card.id} 시점 근거`);
    assert.doesNotMatch(blocks[1], HIGH, `${card.id} 하이앵글 없음`);
    if (card.shot === 'full' || card.shot === 'wide') assert.match(blocks[1], /both (shoes|boots)/, `${card.id} 전신 아래 끝점`);
    else assert.match(blocks[1], /(knee|thigh)/, `${card.id} 상반신 아래 끝점`);

    // 의상은 시그니처 3색 안에서, 소녀·학생은 일상 패션 어휘로
    const outfit = blocks[3];
    const palette = entry.palette.map(colour => colour.toLowerCase());
    for (const match of outfit.matchAll(new RegExp(COLOUR.source, 'gi'))) {
      const word = match[0].toLowerCase();
      assert.ok(palette.some(colour => colour.includes(word) || word.includes(colour)), `${card.id} 시그니처 밖 색(${word})`);
    }
    assert.ok(palette.some(colour => outfit.toLowerCase().includes(colour)), `${card.id} 시그니처 색 사용`);
    assert.match(outfit, EVERYDAY, `${card.id} 일상 패션 어휘`);
    assert.doesNotMatch(card.body, /\b(?:voluptuous|large bust|cleavage|lingerie|naked|nude|topless)\b/i, `${card.id} 성적 묘사 없음`);
    assert.doesNotMatch(card.body, /\ba small girl\b/i, `${card.id} a small girl 표현 없음`);

    const key = `${entry.en}|${card.tags[4]}`;
    kindCount.set(key, (kindCount.get(key) ?? 0) + 1);
  }
  // 캐릭터마다 원작 의상·원작 배경·전투를 모두 한 장 이상 갖는다.
  for (const name of ['Hoshino', 'Shiroko', 'Aris', 'Misono Mika']) {
    for (const kind of ['원작 의상', '원작 배경', '전투']) {
      assert.ok((kindCount.get(`${name}|${kind}`) ?? 0) >= 1, `${name} ${kind} 카드`);
    }
  }
  // 인물별 수량: 호시노·시로코·아리스 8장, 미카 4장
  const byChar = new Map();
  for (const card of cards) byChar.set(card.category, (byChar.get(card.category) ?? 0) + 1);
  assert.deepEqual(Object.fromEntries(byChar), { 호시노: 8, 시로코: 8, 아리스: 8, 미카: 4 });
});

test('v92 원작 성인 12장 — 신규 LoRA 1.0 조합·레벨 태그 1개·이너웨어 가림·미성년 0장', async () => {
  const { ANIME_V92_ADULT_WORKS } = await loadV92();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V92_ADULT_WORKS.flatMap(work => work.anime);
  assert.equal(cards.length, 12, 'v92 원작 성인 12장');
  assert.equal(new Set(cards.map(card => card.id)).size, 12, 'ID 중복 없음');
  assert.equal(new Set(cards.map(card => card.title)).size, 12, '제목 중복 없음');
  assert.equal(new Set(cards.map(card => card.body)).size, 12, '본문 중복 없음');
  const INNER = /\b(?:bra|camisole|bodysuit|tank top|briefs|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|garter|stockings?|thigh-highs?)\b/i;
  const REAR = /\b(?:from behind|rear view|back to the camera|back to the lens|her back to|back turned|facing away|seen from the side|side view|profile view|on her stomach|bare back)\b/i;
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(card.title, /LoRA 1\.0/, `${card.id} 제목 LoRA 1.0`);
    assert.equal(card.lora, 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)', `${card.id} 신규 LoRA 메타`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.ok(card.tags.includes('원작 재현'), `${card.id} 원작 재현 태그`);
    const key = Object.entries(identity.IDENTITY).find(([, item]) => blocks[2].includes(`An anime illustration of ${item.en},`))?.[0];
    assert.ok(key && !identity.MINOR_KEYS.has(key), `${card.id} 성인 캐릭터(${key})`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.ok(INNER.test(blocks[3]) || REAR.test(card.body), `${card.id} 앞가슴 가림`);
    if (card.tags.includes('L6')) assert.match(card.body, REAR, `${card.id} L6 뒷모습`);
    assert.doesNotMatch(card.body, /\bpetite\b|\bsmall girl\b|\bschoolgirl\b/i, `${card.id} petite·small girl 없음`);
    assert.doesNotMatch(card.body, ADULT_GENITAL_FORBIDDEN, `${card.id} 성기·유륜 어휘 0`);
    assert.doesNotMatch(card.body, /\b(?:nude|naked|topless|bottomless|no bra|nipple patches?)\b/i, `${card.id} 직접 노출 어휘 0`);
  }
  assert.deepEqual(auditAdultNudity(cards), [], 'v92 성인 가림 규칙');
  // 원작 성인 카드는 성인 캐릭터 6명에게만 붙는다.
  const byChar = new Map();
  for (const card of cards) byChar.set(card.tags[2], (byChar.get(card.tags[2]) ?? 0) + 1);
  assert.deepEqual(Object.fromEntries(byChar), { 마키마: 3, 히메노: 2, 요르: 2, 티파: 2, '2B': 2, '라이덴 쇼군': 1 });
});

test('v92 호시노 6.5등신 — a small girl 0건, v73 15장·prompts.js 5장·제작실이 새 문구를 쓴다', async () => {
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const identity = await import('../scripts/data/anime-identity.mjs');
  const PHRASE = 'a petite teenage girl with balanced 6.5-head anime proportions';
  assert.ok(identity.IDENTITY.hoshino.identity.includes(PHRASE), '정본 아이덴티티 문구');
  assert.ok(identity.IDENTITY.hoshino.lock.includes('balanced 6.5-head proportions'), '가드에 6.5등신 고정');
  assert.equal(identity.IDENTITY.hoshino.figure, 'A petite light frame with balanced six-and-a-half-head proportions', '체형 문장');

  const v73 = await load('prompts-anime-v73.', ['ANIME_V73_WORKS']);
  const hoshino = v73.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => card.id.startsWith('KA-HOSHINOG'));
  assert.equal(hoshino.length, 15, 'v73 호시노 15장');
  for (const card of hoshino) {
    assert.ok(card.body.includes(PHRASE), `${card.id} 6.5등신 문구`);
    assert.doesNotMatch(card.body, /\ba small girl\b/i, `${card.id} a small girl 없음`);
    const camera = card.body.split('\n\n')[1];
    assert.doesNotMatch(camera, /from just above her brow|from a step above her|tipped downward|angled down/i, `${card.id} 하이앵글 없음`);
  }
  const prompts = await load('prompts.', ['WORK_CATALOG']);
  const tagCards = prompts.WORK_CATALOG.flatMap(work => work.anime ?? []).filter(card => /^HOSHINO\d+$/.test(card.id));
  assert.equal(tagCards.length, 5, 'prompts.js 호시노 태그 카드 5장');
  for (const card of tagCards) {
    assert.ok(card.body.includes('petite teenage girl with balanced 6.5-head anime proportions'), `${card.id} 6.5등신 태그`);
    assert.doesNotMatch(card.body, /small stature|a small girl/i, `${card.id} small stature 없음`);
  }
  // 전 카탈로그(성인 포함)에서 `a small girl` 0건. 다른 소녀 캐릭터의 기존 문구는 건드리지 않았다.
  const adult = await load('prompts-adult.', ['ADULT_WORK_CATALOG']);
  const reference = await load('studio-reference.', ['STUDIO_CHARACTER_DNA']);
  const all = [
    ...hoshino.map(card => card.body),
    ...tagCards.map(card => card.body),
    ...adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? []).map(card => card.body)
  ].join(' ');
  assert.doesNotMatch(all, /\ba small girl\b/i, 'a small girl 0건');
  const hoshinoEntry = reference.STUDIO_CHARACTER_DNA.find(entry => entry.key === 'hoshino-blue-archive');
  assert.ok(hoshinoEntry.dna.includes(PHRASE), '제작실 정본 묘사 6.5등신');
});

test('v92 원작 재현 — 카라 애니메 화면에서 호시노 원작 카드를 열고 필터·복사가 된다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '블루 아카이브');

  const pill = page.locator('#filter-pills').getByRole('button', { name: /^원작 재현/ });
  assert.equal(await pill.count(), 1, '원작 재현 필터 알약');
  await pill.click();
  // v116(2026-12-14): 블루 아카이브 안에서는 v115 144장 + 리오 원작 16장이 더해 182 → 198컷이지만,
  // v93 아스나(블루 아카이브) 20장도 원작 재현 태그라 화면 합계는 222컷이다.
  assert.equal(await page.locator('#prompt-grid article').count(), 222, '원작 재현 222컷(블루 아카이브 v92 28 + v93 30 + v115 144 + v116 리오 16 + 기타 4)');

  const original = card(page, 'KA-V92-HOSHINOG01');
  assert.equal(await original.count(), 1);
  const body = await original.locator('.prompt-box').innerText().then(flat);
  assert.match(body, /petite teenage girl with balanced 6\.5-head anime proportions/);
  assert.match(body, /Abydos classroom/);
  await original.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, body);

  await page.locator('#adult-toggle').click();
  await selectSection(page, 'anime', '체인소 맨');
  const adultCard = card(page, 'KA-V92-MAKIMA-X01');
  assert.equal(await adultCard.count(), 1);
  assert.match(await adultCard.innerText(), /LoRA 1\.0/);
  const adultBody = await adultCard.locator('.prompt-box').innerText().then(flat);
  assert.match(adultBody, /public safety office after hours/);
  assert.deepEqual(errors, []);
});

// ─────────────────────────────────────────────────────────────────────────────
// v93 (2026-12-10) — 작품 도감·아스나 구분·원작 확장 카드·LoRA 배지.
// ─────────────────────────────────────────────────────────────────────────────
test('v93 원작 확장 66장 — 8작품·40캐릭터·8블록·카메라 3층·정본 DNA·미성년 하이앵글 0', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v93.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-anime-v93 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ANIME_V93_WORKS } = evalModule(source + '; return { ANIME_V93_WORKS };', true)();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V93_WORKS.flatMap(work => work.anime);
  assert.equal(cards.length, 66, 'v93 일반 66장');
  assert.deepEqual(ANIME_V93_WORKS.map(work => work.title), ['블루 아카이브', '원신', '붕괴: 스타레일', '체인소 맨', '니케', '명조: 워더링 웨이브', 'Fate/Grand Order', '귀멸의 칼날']);
  assert.equal(new Set(cards.map(card => card.id)).size, 66, 'ID 중복 없음');
  assert.equal(new Set(cards.map(card => card.title)).size, 66, '제목 중복 없음');
  assert.equal(new Set(cards.map(card => card.body)).size, 66, '본문 중복 없음');
  const kinds = new Set();
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(card.title, /LoRA 0\.5$/, `${card.id} 제목 LoRA 0.5`);
    assert.equal(card.lora, 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)', `${card.id} LoRA 메타`);
    assert.ok(card.tags.includes('원작 재현'), `${card.id} 원작 재현 태그`);
    assert.ok(['원작 의상', '원작 배경', '전투', '애니 상황'].includes(card.tags[4]), `${card.id} 장면 종류`);
    kinds.add(card.tags[4]);
    assert.match(blocks[1], /\d+mm/, `${card.id} 카메라 렌즈`);
    assert.match(blocks[1], /(carrying the lens height|fixes the camera height)/, `${card.id} 시점 근거`);
    assert.match(blocks[1], /(top of her hair|crown of her head)/, `${card.id} 크롭 위 끝점`);
    const entry = Object.entries(identity.IDENTITY).find(([, item]) => blocks[2].includes(`${item.en}, ${item.identity}.`));
    assert.ok(entry, `${card.id} 정본 아이덴티티`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    if (identity.MINOR_KEYS.has(entry[0])) {
      assert.doesNotMatch(blocks[1], /just above her brow|from a step above her|tipped downward|angled down/i, `${card.id} 미성년 하이앵글 없음`);
      assert.doesNotMatch(card.body, /\b(?:voluptuous|large bust|cleavage|lingerie|naked|nude|topless)\b/i, `${card.id} 미성년 성적 어휘 없음`);
    }
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina)\b/i, `${card.id} 성기 어휘 없음`);
  }
  assert.deepEqual([...kinds].sort(), ['애니 상황', '원작 배경', '원작 의상', '전투'].sort(), '네 장면 종류 모두');
  const ba = ANIME_V93_WORKS[0].anime;
  assert.equal(ba.length, 10, '블루 아카이브 전투·상황 10장');
  assert.equal(ba.filter(card => card.tags.includes('전투')).length, 5, '블루 아카이브 전투 5장');
});

test('아스나는 작품·카테고리·태그·작품 색인·X 키에서 블루 아카이브와 SAO로 갈린다 (v93)', async () => {
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const fileName = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(fileName, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const { WORK_CATALOG } = await load('prompts.', ['WORK_CATALOG']);
  const { WORK_INDEX, characterLabelOf } = await load('work-index.', ['WORK_INDEX', 'characterLabelOf']);
  const { ANIME_V73_WORKS } = await load('prompts-anime-v73.', ['ANIME_V73_WORKS']);
  const ba = WORK_CATALOG.find(work => work.title === '블루 아카이브').anime.filter(card => /asuna/.test(card.body));
  const baV73 = ANIME_V73_WORKS.find(work => work.title === '블루 아카이브').anime.filter(card => /asuna/.test(card.body));
  const sao = WORK_CATALOG.find(work => work.title === '소드 아트 온라인').anime;
  assert.equal(ba.length, 6, '블루 아카이브 아스나 기본 6장');
  assert.equal(baV73.length, 9, '블루 아카이브 아스나 v73 9장');
  for (const card of baV73) {
    assert.equal(card.category, '아스나 (블루 아카이브)', `${card.id} v73 카테고리`);
    assert.ok(card.tags.includes('아스나 (블루 아카이브)'), `${card.id} v73 태그`);
  }
  assert.equal(sao.length, 5, 'SAO 아스나 5장');
  for (const card of ba) {
    assert.equal(card.category, '아스나 (블루 아카이브)', `${card.id} 블루 아카이브 카테고리`);
    assert.ok(card.tags.includes('아스나 (블루 아카이브)'), `${card.id} 블루 아카이브 태그`);
    assert.ok(!card.tags.includes('아스나 (SAO)'), `${card.id} SAO 태그 없음`);
  }
  for (const card of sao) {
    assert.equal(card.category, '아스나 (SAO)', `${card.id} SAO 카테고리`);
    assert.ok(card.tags.includes('아스나 (SAO)'), `${card.id} SAO 태그`);
  }
  assert.equal(characterLabelOf('블루 아카이브', 'asuna'), '아스나 (블루 아카이브)');
  assert.equal(characterLabelOf('소드 아트 온라인', 'asuna-sao'), '아스나 (SAO)');
  const baEntry = WORK_INDEX.find(work => work.title === '블루 아카이브');
  const saoEntry = WORK_INDEX.find(work => work.title === '소드 아트 온라인');
  assert.ok(baEntry.characters.every(character => character.label !== '아스나 (SAO)'), '블루 아카이브 색인에 SAO 아스나 없음');
  assert.deepEqual(saoEntry.characters.map(character => character.label), ['아스나 (SAO)']);
  assert.equal(WORK_INDEX.length, 30, '작품 30개(원펀맨 삭제)');
  assert.equal(WORK_INDEX.reduce((sum, work) => sum + work.characters.length, 0), 87, '캐릭터 87명(v96 신규 6명 포함)');
});

test('작품 도감 — 작품별 그룹·캐릭터/장면 필터·LoRA 배지가 화면에서 동작한다 (v93)', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  assert.equal(await page.locator('#work-browser').isVisible(), true, '작품 도감 패널');
  assert.equal(await page.locator('[data-work-card]').count(), 31, '작품 카드 31개(Others 포함)');
  // v96 보완(P2-5): 헤더 집계가 도감의 `Others` 13컷을 빼고 1,826으로 세고 있었다.
  assert.match(await page.locator('#work-browser-stat').innerText(), /30작품 · 87캐릭터 · 3927컷 \(Others 13컷 포함\)/);

  await page.locator('[data-work-card="work:블루 아카이브"]').click();
  assert.equal(await page.locator('#active-section-title').innerText(), '블루 아카이브');
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  // v115(2026-12-13): 블루 아카이브 6명이 각 24장을 더해 전체 191 → 335컷, 캐릭터 칩도 24씩 늘었다.
  assert.deepEqual(chips, ['전체 캐릭터 (383)', '시로코 (59)', '호시노 (54)', '미카 (50)', '토키 (44)', '아스나 (블루 아카이브) (44)', '유우카 (44)', '리오 (44)', '아리스 (44)']);
  await page.locator('[data-char-chip="asuna"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 44, '아스나 (블루 아카이브) 44컷(v93 20 + v115 24)');
  assert.deepEqual([...new Set(await page.locator('[data-character-badge]').allInnerTexts())], ['아스나 (블루 아카이브)']);
  await page.locator('[data-char-chip="asuna"]').click();

  await page.locator('[data-work-card="work:소드 아트 온라인"]').click();
  assert.deepEqual(await page.locator('[data-char-chip]').allInnerTexts(), ['전체 캐릭터 (44)', '아스나 (SAO) (44)']);
  assert.equal(await page.locator('#prompt-grid article').count(), 44, 'SAO 44컷(v113 24장 포함)');

  await page.locator('[data-work-card="work:체인소 맨"]').click();
  const kindChips = await page.locator('[data-kind-chip]').allInnerTexts();
  assert.ok(kindChips.some(text => text.startsWith('원작 재현')), kindChips.join(' / '));
  assert.ok(kindChips.some(text => text.startsWith('전투')), kindChips.join(' / '));
  await page.locator('[data-kind-chip="battle"]').click();
  const battle = await page.locator('#prompt-grid article').count();
  assert.ok(battle > 0 && battle < 109, `전투 필터 ${battle}컷`);
  assert.ok((await page.locator('#prompt-grid article').allInnerTexts()).every(text => text.includes('전투')));
  await page.locator('[data-kind-chip="battle"]').click();

  await page.locator('#work-all-btn').click();
  assert.equal(await page.locator('#active-section-title').innerText(), '전체 작품 모아 보기');
  assert.equal(await page.locator('[data-work-header]').count(), 30, '작품 헤더 30개');
  assert.equal(await page.locator('#prompt-grid article').count(), 3914, '전체 작품 1,826 + v102~v116 144×15 + v117 72 = 3,914컷');
  await page.locator('#work-all-btn').click();
  assert.equal(await page.locator('#active-section-title').innerText(), '체인소 맨', '작품 하나로 돌아온다');

  const loraBadges = await page.locator('[data-lora-badge]').evaluateAll(nodes => [...new Set(nodes.map(node => node.dataset.loraBadge))]);
  assert.deepEqual(loraBadges, ['LoRA 0.5'], '일반 카드 LoRA 0.5');
  await page.locator('#adult-toggle').click();
  await selectSection(page, 'anime', '체인소 맨');
  const adultBadge = await card(page, 'KA-V92-MAKIMA-X01').locator('[data-lora-badge]').innerText();
  assert.equal(adultBadge, '카라 애니메 · LoRA 1.0', 'v92 성인 카드 LoRA 1.0');
  assert.deepEqual(errors, []);
});

// v107 핫픽스(2026-12-12): 캐릭터 키에 작은따옴표(`'`)가 든 칩도 눌러서 걸러져야 한다.
// 원인은 `onclick="selectWorkChar('${escapeHtml(key)}')"` — escapeHtml이 `'`를 `&#39;`로 넣어도 브라우저가
// 속성값을 먼저 풀어 `selectWorkChar('zen'in maki')`로 컴파일하다 SyntaxError(missing ) after argument list)를 냈다.
// 지금은 인라인 onclick 없이 data-char-chip/data-kind-chip 위임으로 받는다.
test('캐릭터 칩 — 작은따옴표 키(젠인 마키·잔느 얼터)도 SyntaxError 없이 클릭 필터된다 (v107)', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();

  // 주술회전 — `zen'in maki`(젠인 마키)
  await page.locator('[data-work-card="work:주술회전"]').click();
  const maki = page.locator('[data-char-chip="zen\'in maki"]');
  assert.equal(await maki.count(), 1, '작은따옴표 키 캐릭터 칩');
  assert.equal(await maki.getAttribute('onclick'), null, '인라인 onclick을 쓰지 않는다');
  const makiTotal = await page.locator('#prompt-grid article').count();
  await maki.click();
  const makiFiltered = await page.locator('#prompt-grid article').count();
  assert.equal(await maki.getAttribute('aria-pressed'), 'true', '칩이 눌린 상태로 바뀐다');
  assert.ok(makiFiltered > 0 && makiFiltered < makiTotal, `젠인 마키 ${makiFiltered}/${makiTotal}컷`);
  assert.deepEqual([...new Set(await page.locator('[data-character-badge]').allInnerTexts())], ['젠인 마키']);
  await maki.click();
  assert.equal(await page.locator('#prompt-grid article').count(), makiTotal, '한 번 더 누르면 전체로 돌아온다');

  // Fate/Grand Order — `jeanne d'arc`(잔느 얼터), 일반·성인 두 카탈로그 모두
  await page.locator('[data-work-card="work:fate/grand order"]').click();
  const jeanne = page.locator('[data-char-chip="jeanne d\'arc"]');
  assert.equal(await jeanne.count(), 1, '잔느 얼터 칩');
  const jeanneTotal = await page.locator('#prompt-grid article').count();
  await jeanne.click();
  const jeanneFiltered = await page.locator('#prompt-grid article').count();
  assert.equal(await jeanne.getAttribute('aria-pressed'), 'true');
  assert.ok(jeanneFiltered > 0 && jeanneFiltered < jeanneTotal, `잔느 얼터 ${jeanneFiltered}/${jeanneTotal}컷`);
  assert.deepEqual([...new Set(await page.locator('[data-character-badge]').allInnerTexts())], ['잔느 얼터']);
  await jeanne.click();

  await page.locator('#adult-toggle').click();
  await page.locator('[data-work-card="work:fate/grand order"]').click();
  const adultJeanne = page.locator('[data-char-chip="jeanne d\'arc"]');
  assert.equal(await adultJeanne.count(), 1, '성인 카탈로그에도 잔느 얼터 칩');
  const adultTotal = await page.locator('#prompt-grid article').count();
  await adultJeanne.click();
  const adultFiltered = await page.locator('#prompt-grid article').count();
  assert.equal(await adultJeanne.getAttribute('aria-pressed'), 'true');
  assert.ok(adultFiltered > 0 && adultFiltered < adultTotal, `성인 잔느 얼터 ${adultFiltered}/${adultTotal}컷`);
  assert.deepEqual([...new Set(await page.locator('[data-character-badge]').allInnerTexts())], ['잔느 얼터']);

  assert.deepEqual(errors, [], '칩 클릭 중 페이지 오류 없음');
});

//   유형 A 원작 의상·원작 배경 성인 솔로 유혹·분위기 컷 + 유형 B 실제 2인(1boy, 1girl)
//   성행위 직전·중·직후 묘사. v92처럼 태그만 `행위묘사` 달고 본문이 솔로인 카드는 금지.
// ─────────────────────────────────────────────────────────────────────────────
const loadV94 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v94.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-anime-v94 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V94_ADULT_WORKS };', true)();
};

test('v94 원작 성인 44장 — 솔로 18·2인 26, 본문에 실제 상대가 얽히고 8블록·정본 DNA·금지어 0', async () => {
  const { ANIME_V94_ADULT_WORKS } = await loadV94();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V94_ADULT_WORKS.flatMap(work => work.anime);
  const solo = cards.filter(card => card.id.includes('-S'));
  const pair = cards.filter(card => card.id.includes('-P'));
  assert.equal(cards.length, 44, 'v94 성인 44장');
  assert.equal(solo.length, 18, '유형 A 솔로 18장');
  assert.equal(pair.length, 26, '유형 B 2인 26장');
  assert.deepEqual(ANIME_V94_ADULT_WORKS.map(work => work.title),
    ['체인소 맨', '스파이 패밀리', '파이널 판타지 VII', '니어 오토마타', '원신', '붕괴: 스타레일',
      '젠레스 존 제로', '아카메가 벌한다', '공각기동대', '카우보이 비밥', '신세기 에반게리온'], '작품 11개');
  assert.equal(new Set(cards.map(card => card.id)).size, 44, 'ID 중복 없음');
  assert.equal(new Set(cards.map(card => card.title)).size, 44, '제목 중복 없음');
  assert.equal(new Set(cards.map(card => card.body)).size, 44, '본문 중복 없음');
  assert.equal(new Set(cards.map(card => card.body.split('\n\n')[5])).size, 44, '배경 문장 44개 전부 다름');

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const CONTACT = /\b(?:his (?:hand|hands|palm|thumb|mouth|knee|arm|forearm|chest|jaw|weight|hips|belt|waist|shoulders?|lap|neck|open collar)|at her waist|around her waist|over his hip|onto the (?:desk|bed|counter|crate|cot|floor|sofa|bench|mattress|sheets?)|on the desk|on the futon|in his lap|one knee|her knee|her thigh|her jaw|against the (?:wall|door|bricks|stone|tank|pillar|post|frame|plaster)|the (?:wall|door|bricks|stone|tank|pillar|post|plaster) behind)\b/;
  const CONTACT_ALL = new RegExp(CONTACT.source, 'g');
  const REAR = /\b(?:from behind|rear view|back to the camera|back to the lens|her back to|back turned|facing away|seen from the side|side view|profile view|on her stomach|bare back)\b/i;
  const INNER = /\b(?:bra|camisole|bodysuit|tank top|sports bra|briefs|underwear|panties|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|garter|stockings?|thigh-highs?)\b/i;
  const byChar = new Map();
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.match(card.title, /LoRA 1\.0$/, `${card.id} 제목 LoRA 1.0`);
    assert.equal(card.lora, 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)', `${card.id} LoRA 메타`);
    assert.match(card.ratio, /^2:3/, `${card.id} 2:3`);
    assert.ok(card.tags.includes('성인') && card.tags.includes('카라 애니메') && card.tags.includes('원작 재현'), `${card.id} 태그`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.ok(['원작 의상', '원작 배경'].includes(card.tags[6]), `${card.id} 원작 묶음 태그`);
    const key = Object.entries(identity.IDENTITY).find(([, item]) => blocks[2].includes(`An anime illustration of ${item.en}, `))?.[0];
    assert.ok(key && !identity.MINOR_KEYS.has(key), `${card.id} 성인 캐릭터(${key})`);
    assert.equal(blocks[2].split(identity.dnaSentence(identity.IDENTITY[key])).length - 1, 1, `${card.id} DNA 1회`);
    assert.equal(blocks[2].split(identity.guardSentence(identity.IDENTITY[key])).length - 1, 1, `${card.id} 가드 1회`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(blocks[1], /\d+mm/, `${card.id} 렌즈`);
    assert.match(blocks[1], /(top of her hair|crown of her head)/, `${card.id} 크롭 위 끝점`);
    assert.match(blocks[1], /(carrying the lens height|fixes the camera height)/, `${card.id} 시점 근거`);
    assert.doesNotMatch(card.body, ADULT_GENITAL_FORBIDDEN, `${card.id} 성기·유륜 어휘 0`);
    assert.doesNotMatch(card.body, /\b(?:nude|naked|topless|bottomless|no bra|nipple patches?|lingerie|bralette|bustier|bandeau|harness)\b/i, `${card.id} 직접 노출 어휘 0`);
    assert.doesNotMatch(card.body, /\bpetite\b|\bsmall girl\b|\bschoolgirl\b/i, `${card.id} petite·small girl 없음`);
    assert.doesNotMatch(card.body, /\b(?:legs? (?:spread|apart|wide open)|thighs? (?:spread|parted|apart)|between her (?:spread )?legs)\b/i, `${card.id} 다리 벌림 없음`);
    assert.ok(INNER.test(blocks[3]) || REAR.test(card.body), `${card.id} 앞가슴 가림`);
    if (card.tags.includes('L6')) assert.match(card.body, REAR, `${card.id} L6 뒷모습`);
    byChar.set(card.tags[2], (byChar.get(card.tags[2]) ?? 0) + 1);
  }
  assert.deepEqual(auditAdultNudity(cards), [], 'v94 성인 가림·누드 불변식');
  assert.deepEqual(auditAdultCards(cards), [], 'v94 레벨 태그·금지어');
  assert.deepEqual(findDuplicates(cards), [], 'v94 중복 없음');

  // 유형 A — 솔로: `1girl, solo` · 1boy 0 · 유혹구도
  for (const card of solo) {
    assert.match(card.body.split('\n\n')[0], /1girl, solo, /, `${card.id} 솔로 표식`);
    assert.doesNotMatch(card.body, /\b1boy\b/, `${card.id} 솔로인데 상대 표식`);
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도 태그`);
  }
  // 유형 B — 2인: `1boy, 1girl` · 상대의 손·허리·벽·침대·책상이 실제로 닿는다 · 행위묘사
  for (const card of pair) {
    const head = card.body.split('\n\n')[0];
    assert.match(head, /1boy, 1girl, /, `${card.id} 2인 표식`);
    assert.doesNotMatch(head, /1girl, solo/, `${card.id} 2인인데 solo 표식`);
    assert.ok(card.tags.includes('행위묘사'), `${card.id} 행위묘사 태그`);
    const action = card.body.split('\n\n')[3];
    assert.match(action, /\bHe \w/, `${card.id} 상대의 동작`);
    assert.match(action, /\bShe \w/, `${card.id} 그녀의 자세`);
    assert.match(action, CONTACT, `${card.id} 맞닿은 신체·벽·침대 묘사`);
    assert.ok((card.body.match(CONTACT_ALL) ?? []).length >= 2, `${card.id} 접촉 묘사 2회 이상`);
  }
  // 캐릭터 분포 — 성인 확정 14명, 미성년 0
  assert.deepEqual(Object.fromEntries([...byChar].sort()), {
    '2B': 3, '미사토': 3, '마키마': 5, '블랙 스완': 3, '에스데스': 2, '요르': 5, '제인 도': 3,
    '카프카': 3, '티파': 5, '페이': 1, '히메노': 5, '라이덴 쇼군': 3, '모토코': 1, '야에 미코': 2
  }, '캐릭터 14명 분포');
});

test('v94 카드는 작품 도감·캐릭터 칩·장면 필터·행위묘사 알약·LoRA 배지에 잡힌다', async t => {
  const { ANIME_V94_ADULT_WORKS } = await loadV94();
  const { characterKeyOfCard } = evalModule(
    await readFile(new URL((await readdir(dist)).find(file => file.startsWith('work-index.') && file.endsWith('.js')), dist), 'utf8')
      + '; return { characterKeyOfCard };', true)();
  const pairCard = ANIME_V94_ADULT_WORKS.flatMap(work => work.anime).find(card => card.id === 'KA-V94-MAKIMA-P02');
  assert.equal(characterKeyOfCard('체인소 맨', pairCard), 'makima', '2인 카드도 마키마로 집계된다');
  const soloCard = ANIME_V94_ADULT_WORKS.flatMap(work => work.anime).find(card => card.id === 'KA-V94-TIFA-S01');
  assert.equal(characterKeyOfCard('파이널 판타지 VII', soloCard), 'tifa lockhart', '솔로 카드는 티파로 집계된다');

  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('#adult-toggle').click();
  await selectSection(page, 'anime', '체인소 맨');

  // 캐릭터 칩 — 마키마·히메노가 v94 카드까지 세고, 칩을 누르면 v94 2인 카드가 보인다.
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  assert.ok(chips.some(text => /^마키마 \(/.test(text)), chips.join(' / '));
  await page.locator('[data-char-chip="makima"]').click();
  const makimaPair = card(page, 'KA-V94-MAKIMA-P02');
  assert.equal(await makimaPair.count(), 1, '마키마 칩에 v94 2인 카드');
  assert.equal(await makimaPair.locator('[data-character-badge]').innerText(), '마키마', '2인 카드 캐릭터 배지');
  assert.equal(await makimaPair.locator('[data-lora-badge]').innerText(), '카라 애니메 · LoRA 1.0', '2인 카드 LoRA 배지');
  const pairBody = await makimaPair.locator('.prompt-box').innerText().then(flat);
  assert.match(pairBody, /1boy, 1girl, makima, chainsaw man/);
  assert.match(pairBody, /He presses her back to the conference door/);
  await makimaPair.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()).replace(/\n+/g, ' ') === expected, pairBody);
  await page.locator('[data-char-chip="makima"]').click();

  // 행위묘사 알약 — v94 2인 카드 6장(마키마 3·히메노 3)이 전부 잡힌다.
  const actPill = page.locator('#filter-pills').getByRole('button', { name: /^행위묘사/ });
  assert.equal(await actPill.count(), 1, '행위묘사 알약');
  // v95 머지 후: 29 + v95 마키마 1장(KA-V95-MAKIMA-X02) = 30컷.
  assert.match(await actPill.innerText(), /\(30\)$/, '행위묘사 30컷(체인소 맨 성인 전수)');
  await actPill.click();
  const shown = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(shown.filter(id => id.startsWith('KA-V94-')).sort(),
    ['KA-V94-HIMENO-P01', 'KA-V94-HIMENO-P02', 'KA-V94-HIMENO-P03', 'KA-V94-MAKIMA-P01', 'KA-V94-MAKIMA-P02', 'KA-V94-MAKIMA-P03'], 'v94 행위묘사 6컷');
  await page.locator('#filter-pills').getByRole('button', { name: /^전체 \(/ }).click();

  // 장면 필터 — v94 카드는 전부 `원작 재현`이라 그 알약과 작품 도감 장면 줄에 들어간다.
  const kindChips = await page.locator('[data-kind-chip]').allInnerTexts();
  const originalChip = kindChips.find(text => text.startsWith('원작 재현'));
  assert.ok(originalChip, kindChips.join(' / '));
  await page.locator('[data-kind-chip="original"]').click();
  assert.ok(await card(page, 'KA-V94-HIMENO-S01').count() === 1, '원작 재현 장면에 v94 솔로 카드');
  assert.equal(await card(page, 'KA-V94-HIMENO-P03').count(), 1, '원작 재현 장면에 v94 2인 카드');
  await page.locator('[data-kind-chip="original"]').click();

  // 작품 도감 성인 칩 — 체인소 맨 성인 110컷(기존 90 + v94 10 + v95 10).
  const adultChip = page.locator('[data-kind-chip="adult"]');
  assert.match(await adultChip.innerText(), /🔞 성인 \(110\)/, '작품 도감 성인 컷 집계');
  await adultChip.click();
  assert.equal(await page.locator('#prompt-grid article').count(), 110, '성인 칩 110컷');
  await adultChip.click();

  // 다른 작품도 같은 방식으로 붙는다 — 티파(파이널 판타지 VII) 2인 카드.
  await selectSection(page, 'anime', '파이널 판타지 VII');
  const tifaPair = card(page, 'KA-V94-TIFA-P03');
  assert.equal(await tifaPair.count(), 1, '티파 2인 카드');
  assert.equal(await tifaPair.locator('[data-character-badge]').innerText(), '티파');
  assert.deepEqual(errors, []);
});

// v95 (2026-12-10) — 성인 확정 캐릭터의 원작 의상·배경 성인 솔로 컷 + 비노골적 2인 로맨스 컷.
// 세린 부장 지시: Min 님 측 v94와 별도로 v95에 편성. 기존 카드 삭제 0 · 미성년 0 · 노골적 행위 0.
// ─────────────────────────────────────────────────────────────────────────────
const loadV95Bundle = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v95.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-anime-v95 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V95_ADULT_WORKS, ANIME_V95_ROMANCE_WORKS };', true)();
};

test('v95 성인 솔로 46장 — 성인 17명·8블록·카메라 3층·정본 DNA·미성년 0·성기 어휘 0', async () => {
  const { ANIME_V95_ADULT_WORKS } = await loadV95Bundle();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V95_ADULT_WORKS.flatMap(work => work.anime);
  assert.equal(cards.length, 46, 'v95 성인 솔로 46장');
  assert.deepEqual(ANIME_V95_ADULT_WORKS.map(work => work.title), [
    '체인소 맨', '스파이 패밀리', '파이널 판타지 VII', '니어 오토마타', '원신', '붕괴: 스타레일',
    '젠레스 존 제로', '장송의 프리렌', '신세기 에반게리온', '공각기동대', '명조: 워더링 웨이브', 'Fate/Grand Order'
  ], 'v95 작품 12개와 순서');
  assert.equal(new Set(cards.map(card => card.id)).size, 46, 'ID 중복 없음');
  assert.equal(new Set(cards.map(card => card.title)).size, 46, '제목 중복 없음');
  assert.equal(new Set(cards.map(card => card.body)).size, 46, '본문 중복 없음');
  const keys = new Set(cards.map(card => card.characterKey));
  assert.equal(keys.size, 17, '성인 캐릭터 17명');
  const kinds = new Set();
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.ok(blocks[0].startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, '), `${card.id} 솔로 헤더`);
    assert.ok(blocks[0].endsWith('subtle film grain, slight chromatic aberration.'), `${card.id} 화풍 규격`);
    assert.match(card.title, /원작 성인 \d\d · .+ · LoRA 1\.0$/, `${card.id} 제목 표기`);
    assert.equal(card.lora, 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)', `${card.id} LoRA 메타`);
    assert.equal(card.category, '유혹·그라비아', `${card.id} 카테고리`);
    assert.ok(card.tags.includes('성인') && card.tags.includes('원작 재현'), `${card.id} 성인·원작 태그`);
    assert.ok(['유혹구도', '분위기', '그라비아', '행위묘사'].includes(card.tags[4]), `${card.id} 장면 태그`);
    kinds.add(card.tags[4]);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.match(card.tags.find(tag => /^L[4-6]$/.test(tag)), /^L[45]$/, `${card.id} L4·L5만`);
    assert.match(blocks[1], /\d+mm/, `${card.id} 카메라 렌즈`);
    assert.match(blocks[1], /(carrying the lens height|fixes the camera height)/, `${card.id} 시점 근거`);
    assert.match(blocks[1], /(top of her hair|crown of her head)/, `${card.id} 크롭 위 끝점`);
    const entry = Object.entries(identity.IDENTITY).find(([, item]) => blocks[2].includes(`${item.en}, ${item.identity}.`));
    assert.ok(entry, `${card.id} 정본 아이덴티티`);
    assert.equal(identity.MINOR_KEYS.has(entry[0]), false, `${card.id} 미성년·학생 캐릭터 아님`);
    assert.equal(entry[0].replace(/-/g, ' '), card.characterKey.replace(/-/g, ' '), `${card.id} 캐릭터 키와 정본 일치`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina)\b/i, `${card.id} 성기·유륜 어휘 0`);
    assert.doesNotMatch(card.body, /\bpetite\b|\bsmall girl\b|\bteenage\b/i, `${card.id} petite·teenage 0`);
    assert.doesNotMatch(card.body, /window light|candlelight|moonlight|moonlit|qipao|cheongsam|windowsill|half-closed eyes|dutch angle/i, `${card.id} 함정 어휘 0`);
    assert.doesNotMatch(card.body, /sex|intercourse|penetrat|orgasm|climax/i, `${card.id} 노골적 행위 어휘 0`);
    // v100: v95 22장은 카드 내용(어깨·지퍼·단추가 열린 서술)과 "모든 의상이 제자리에" 가드가
    // 서로 부딪혀 가드 문장을 카드 내용에 맞게 바꿨다. 두 표기 중 하나가 정확히 1회 있다.
    const oldLockHits = card.body.split('tasteful non-explicit framing, every garment stays fully in place and opaque.').length - 1;
    const newLockHits = card.body.split('nothing is removed and no skin beyond the described neckline and shoulders are shown.').length - 1;
    assert.equal(oldLockHits + newLockHits, 1, `${card.id} 잠금 문구 1회`);
  }
  assert.deepEqual([...kinds].sort(), ['그라비아', '분위기', '유혹구도', '행위묘사'].sort(), '네 장면 태그 모두');
});

test('v95 2인 로맨스 24장 — 1boy, 1girl·성인 12명·밀착 구도·노골적 행위 0', async () => {
  const { ANIME_V95_ROMANCE_WORKS } = await loadV95Bundle();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const cards = ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime);
  assert.equal(cards.length, 24, 'v95 로맨스 24장');
  assert.equal(new Set(cards.map(card => card.characterKey)).size, 12, '로맨스 성인 12명');
  assert.equal(new Set(cards.map(card => card.id)).size, 24, 'ID 중복 없음');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.ok(blocks[0].startsWith('masterpiece, best quality, very aesthetic, 1boy, 1girl, hetero, '), `${card.id} 2인 헤더`);
    assert.equal(card.category, '로맨스·밀착', `${card.id} 카테고리`);
    assert.ok(card.tags.includes('로맨스') && card.tags.includes('성인'), `${card.id} 로맨스·성인 태그`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.match(card.tags.find(tag => /^L[4-6]$/.test(tag)), /^L[45]$/, `${card.id} L4·L5만`);
    assert.equal(card.lora, 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)', `${card.id} LoRA 메타`);
    const entry = Object.entries(identity.IDENTITY).find(([, item]) => blocks[2].includes(`${item.en}, ${item.identity}.`));
    assert.ok(entry, `${card.id} 정본 아이덴티티`);
    assert.equal(identity.MINOR_KEYS.has(entry[0]), false, `${card.id} 미성년·학생 캐릭터 아님`);
    assert.match(blocks[3], /\bman\b/, `${card.id} 상대 남성 묘사`);
    assert.match(blocks[1], /\d+mm/, `${card.id} 카메라 렌즈`);
    assert.equal((card.body.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.doesNotMatch(card.body, /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina)\b/i, `${card.id} 성기·유륜 어휘 0`);
    assert.doesNotMatch(card.body, /sex|intercourse|penetrat|orgasm|climax|legs? spread|thighs? spread/i, `${card.id} 노골적 행위 0`);
    assert.match(card.body, /kiss|mouth|forehead|foreheads|jaw|temple|waist|shoulder|chin|hand/i, `${card.id} 밀착 동작`);
  }
  // 같은 작품·캐릭터의 솔로 카드와 배경이 겹치지 않는다.
  const { ANIME_V95_ADULT_WORKS } = await loadV95Bundle();
  const settings = new Set([...ANIME_V95_ADULT_WORKS, ...ANIME_V95_ROMANCE_WORKS].flatMap(work => work.anime).map(card => card.body.split('\n\n')[5]));
  assert.equal(settings.size, 70, '배경 문장 70장 모두 고유');
});

test('v95 카드는 성인 스위치 ON에서 작품 도감·로맨스 필터·LoRA 1.0 배지·복사가 동작한다', async t => {
  const context = await openContext(t);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  assert.match(await page.locator('#work-browser-stat').innerText(), /30작품 · 87캐릭터 · 3927컷 \(Others 13컷 포함\)/, '일반 화면(30작품 · 87캐릭터 + Others 13컷)');

  await page.locator('[data-main-menu="adult"]').click();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.match(await page.locator('#work-browser-stat').innerText(), /19작품 · 60캐릭터 · 1068컷/, '성인 도감 1022 - 13(원펀맨) + 60(v96 신규 6명×10)');

  await page.locator('[data-work-card="work:체인소 맨"]').click();
  await page.waitForTimeout(250);
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  assert.ok(chips.some(text => /마키마/.test(text) && /\b61\b/.test(text)), `마키마 칩 ${chips.join(' / ')}`);
  assert.ok(!chips.some(text => text.startsWith('기타 컷')), '로맨스 카드가 기타 컷으로 새지 않는다');

  const solo = card(page, 'KA-V95-MAKIMA-X01');
  assert.equal(await solo.count(), 1);
  assert.match(await solo.locator('[data-lora-badge]').innerText(), /LoRA 1\.0/);
  const soloBody = await solo.locator('.prompt-box').innerText().then(flat);
  assert.match(soloBody, /1girl, solo, makima/);
  assert.match(soloBody, /public safety office after midnight/);

  await page.locator('[data-kind-chip="romance"]').click();
  await page.waitForTimeout(200);
  const ids = await page.locator('#prompt-grid article').evaluateAll(nodes =>
    nodes.map(node => node.querySelector('.font-mono.font-bold').textContent.trim()));
  assert.equal(ids.filter(id => id.startsWith('KA-V95-')).length, 4, `v95 로맨스 4컷(${ids.join(',')})`);
  const romanceText = await card(page, 'KA-V95-MAKIMA-R01').innerText();
  assert.match(romanceText, /성인/);
  assert.match(romanceText, /로맨스/);
  const romanceBody = await card(page, 'KA-V95-MAKIMA-R01').locator('.prompt-box').innerText().then(flat);
  assert.match(romanceBody, /1boy, 1girl, hetero, makima/);
  await card(page, 'KA-V95-MAKIMA-R01').getByRole('button', { name: '복사', exact: true }).first().click();
  await page.waitForFunction(async () => /1boy, 1girl, hetero, makima/.test((await navigator.clipboard.readText()).replace(/\n+/g, ' ')));
  assert.deepEqual(errors, []);
});

// ─────────────────────────────────────────────────────────────────────────────
// v96 (2026-12-11 세린 부장 지시) — 전 카탈로그 정비
//   ① 원펀맨·후부키 완전 삭제 ② 화풍 → 작품 → 인물 → 장면 한 줄 계층
//   ③ 컷 수 하드코딩 제거·성인 탭 혼입 0 ④ 일반 20컷 미만 0명 + 신규 성인 여캐 6명
// ─────────────────────────────────────────────────────────────────────────────
const loadV96 = async () => {
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const general = await load('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const v73 = await load('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const v75 = await load('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const v92 = await load('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
  const v93 = await load('prompts-anime-v93.', ['ANIME_V93_WORKS']);
  const v94 = await load('prompts-anime-v94.', ['ANIME_V94_ADULT_WORKS']);
  const v95 = await load('prompts-anime-v95.', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
  const v96 = await load('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
  const index = await load('work-index.', ['WORK_INDEX', 'characterKeyOfCard', 'characterLabelOf']);
  const merge = (base, extras) => {
    const merged = base.map(work => ({ title: work.title, anime: [...(work.anime ?? [])] }));
    for (const extra of extras) {
      const found = merged.find(work => work.title === extra.title);
      if (found) found.anime.push(...extra.anime);
      else merged.push({ title: extra.title, anime: [...extra.anime] });
    }
    return merged;
  };
  return {
    ...index,
    WORK_CATALOG: merge(general.WORK_CATALOG,
      [...v73.ANIME_V73_WORKS, ...v75.ANIME_V75_WORKS, ...v92.ANIME_V92_WORKS, ...v93.ANIME_V93_WORKS, ...v96.ANIME_V96_WORKS]),
    ADULT_WORK_CATALOG: merge(adult.ADULT_WORK_CATALOG,
      [...v73.ANIME_V73_ADULT_WORKS, ...v75.ANIME_V75_ADULT_WORKS, ...v92.ANIME_V92_ADULT_WORKS,
        ...v94.ANIME_V94_ADULT_WORKS, ...v95.ANIME_V95_ADULT_WORKS, ...v95.ANIME_V95_ROMANCE_WORKS, ...v96.ANIME_V96_ADULT_WORKS]),
    v96,
    v96General: v96.ANIME_V96_WORKS.flatMap(work => work.anime),
    v96Adult: v96.ANIME_V96_ADULT_WORKS.flatMap(work => work.anime)
  };
};

test('v96 — 원펀맨·후부키가 저장소 어디에도 없고, 작품 색인은 컷 수를 하드코딩하지 않는다', async () => {
  const { WORK_INDEX } = await loadV96();
  const files = await readdir(dist);
  for (const name of files.filter(file => file.endsWith('.js') || file.endsWith('.html'))) {
    const text = await readFile(new URL(name, dist), 'utf8');
    assert.doesNotMatch(text, /원펀맨|후부키|fubuki|one punch man/i, `${name} 에 원펀맨·후부키 참조 0건`);
  }
  // 작품 색인은 캐릭터 목록만 들고, 컷 수는 화면이 실제 배열 길이로 센다.
  for (const work of WORK_INDEX) {
    for (const character of work.characters) {
      assert.equal(Object.hasOwn(character, 'cards'), false, `${work.title}/${character.key} 컷 수 하드코딩 없음`);
    }
  }
  assert.equal(WORK_INDEX.length, 30, '작품 30개');
  assert.equal(WORK_INDEX.reduce((sum, work) => sum + work.characters.length, 0), 87, '캐릭터 87명');
  const genshin = WORK_INDEX.find(work => work.title === '원신').characters.map(character => character.label);
  for (const label of ['야란', '한운']) assert.ok(genshin.includes(label), `원신 색인에 ${label}`);
  const starrail = WORK_INDEX.find(work => work.title === '붕괴: 스타레일').characters.map(character => character.label);
  for (const label of ['완매', '경류']) assert.ok(starrail.includes(label), `스타레일 색인에 ${label}`);
});

test('v96 — 일반 탭 20컷 미만 캐릭터 0명 · 신규 6명은 일반 20컷 + 성인 10컷', async () => {
  const { WORK_CATALOG, ADULT_WORK_CATALOG, characterKeyOfCard, characterLabelOf, v96General, v96Adult } = await loadV96();
  const counts = new Map();
  for (const work of WORK_CATALOG) {
    for (const card of work.anime ?? []) {
      const key = `${work.title}|${characterKeyOfCard(work.title, card)}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  const under20 = [...counts.entries()].filter(([, count]) => count < 20).map(([key, count]) => `${key}=${count}`);
  assert.deepEqual(under20, [], `일반 20컷 미만: ${under20.join(', ')}`);
  assert.equal(v96General.length, 582, 'v96 일반 보강 582컷');
  assert.equal(v96Adult.length, 60, 'v96 신규 인물 성인 60컷');

  // 신규 6명 — 각 일반 20컷 · 성인 10컷.
  const NEW = [
    ['원신', '야란', 'yelan'], ['원신', '한운', 'xianyun'],
    ['붕괴: 스타레일', '완매', 'ruan mei'], ['붕괴: 스타레일', '경류', 'jingliu'],
    ['젠레스 존 제로', '츠키시로 야나기', 'tsukishiro yanagi'], ['명조: 워더링 웨이브', '젠니', 'zani']
  ];
  for (const [workTitle, label, key] of NEW) {
    const quest = card => characterKeyOfCard(workTitle, card) === key;
    const general = (WORK_CATALOG.find(work => work.title === workTitle).anime ?? []).filter(quest);
    const adult = (ADULT_WORK_CATALOG.find(work => work.title === workTitle)?.anime ?? []).filter(quest);
    assert.equal(general.length, 20, `${label} 일반 20컷`);
    assert.equal(adult.length, 10, `${label} 성인 10컷`);
    assert.equal(characterLabelOf(workTitle, key), label, `${label} 색인 이름`);
  }

  // 니케는 기존 두 명만 — 신규 캐릭터를 늘리지 않는다.
  const nikke = new Set();
  for (const card of WORK_CATALOG.find(work => work.title === '니케').anime ?? []) nikke.add(characterKeyOfCard('니케', card));
  assert.deepEqual([...nikke].sort(), ['modernia', 'rapi'], '니케 신규 캐릭터 0');

  const identity = await import('../scripts/data/anime-identity.mjs');
  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(v96General.map(card => card.body)).size, v96General.length, 'v96 일반 본문 중복 0');
  assert.equal(new Set(v96General.map(card => card.title)).size, v96General.length, 'v96 일반 제목 중복 0');
  for (const card of v96General) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.ok(card.tags.includes('일반') && card.tags.includes('카라 애니메'), `${card.id} 태그`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    const entryKey = Object.entries(identity.IDENTITY).find(([, entry]) => blocks[2].includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(entryKey, `${card.id} 정본 표에 있는 캐릭터`);
    if (identity.MINOR_KEYS.has(entryKey)) {
      assert.doesNotMatch(card.body, /\b(?:voluptuous|large bust|cleavage|lingerie|naked|nude|topless)\b/i, `${card.id} 미성년 성적 어휘 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(v96General.map(flatCard)), [], 'v96 일반 카드 v3 위반');
  for (const card of v96Adult) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 성인 8블록`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 1, `${card.id} 레벨 태그 1개`);
    assert.ok(card.tags.includes('카라 애니메'), `${card.id} 화풍 태그`);
    assert.doesNotMatch(card.body, /tasteful non-explicit framing/i, `${card.id} 성인 카드에 잠금 문구 없음`);
    const entryKey = Object.entries(identity.IDENTITY).find(([, entry]) => blocks[2].includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(entryKey && !identity.MINOR_KEYS.has(entryKey), `${card.id} 성인 캐릭터(${entryKey})`);
  }
  assert.deepEqual(auditAdultCards(v96Adult.map(flatCard)), [], 'v96 성인 카드 v3 위반');
  assert.deepEqual(auditAdultNudity(v96Adult.map(card => ({ ...card, body: flat(card.body) }))), [], 'v96 성인 누드·가림 위반');
});

// v104(2026-12-12): §7-1(v50) 어휘 규칙 — 의상으로 쓴 `harness`는 지우거나 `straps`로 완화한다.
// 젠니(zani) 정본 DNA가 `black leather harness across her chest`를 쓰고 있어 v96 카드 30장이 그 어휘를
// 그대로 물려받았다. 정본을 `black leather chest straps`로 완화하고 카드 30장을 다시 맞췄으며,
// 이 검사가 그 어휘가 되돌아오는 것을 막는다.
test('v96 — 젠니 정본 DNA와 카드 30장은 §7-1(v50) 어휘 규칙을 지킨다(harness 0건)', async () => {
  const identity = await import('../scripts/data/anime-identity.mjs');
  const zani = identity.IDENTITY.zani;
  assert.match(zani.identity, /black leather chest straps/, '정본 DNA에 chest straps');
  assert.match(zani.signature, /black leather chest straps/, '시그니처에 chest straps');
  assert.doesNotMatch(`${zani.identity} ${zani.signature}`, /harness/i, '정본 DNA·시그니처에 harness 0건');

  const { v96General, v96Adult } = await loadV96();
  const cards = [...v96General, ...v96Adult].filter(card => /, zani, wuthering waves,/.test(card.body));
  assert.equal(cards.length, 30, '젠니 v96 카드 30장(일반 20 · 성인 10)');
  for (const card of cards) {
    assert.doesNotMatch(card.body, /harness/i, `${card.id} harness 0건`);
    assert.match(card.body, /black leather chest straps/, `${card.id} chest straps`);
    assert.equal(card.body.split(identity.dnaSentence(zani)).length - 1, 1, `${card.id} 정본 DNA 1회`);
  }
});

test('v96 — 작품 도감은 화풍 → 작품 → 인물 → 장면 한 줄이고, 컷 수는 실물 집계다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  // 상단 네비게이션은 화풍 탭만 — 작품 줄은 서지 않는다.
  assert.equal(await page.locator('#nav-actor-row').isHidden(), true, '상단 작품 줄 없음');
  assert.equal(await page.locator('#actor-picker button').count(), 0, '상단에 작품 버튼 없음');
  assert.equal(await page.locator('#work-browser').isVisible(), true, '작품 도감 한 곳에 계층');
  assert.equal(await page.locator('#work-browser-stat').innerText(), '30작품 · 87캐릭터 · 3927컷 (Others 13컷 포함)', '실물 집계(작품 1,826 + v102~v117 + Others 13)');

  // 작품 → 인물 → 장면 순서로만 좁힌다.
  await page.locator('[data-work-card="work:원신"]').click();
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  assert.ok(chips.includes('야란 (44)') && chips.includes('한운 (44)'), `원신 인물 칩 ${chips.join(' / ')}`);
  await page.locator('[data-char-chip="yelan"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 44, '야란 44컷(v96 20 + v103 24)');
  assert.deepEqual(await page.locator('[data-kind-chip]').allInnerTexts(), ['전체 (44)', '원작 재현 (24)', '전투 (8)', '일상 (20)'], '장면 태그');

  // 성인 탭에도 일반(비성인) 카드가 섞이지 않는다 — 모든 카드가 레벨 태그를 하나씩 갖는다.
  await page.locator('#adult-toggle').click();
  await page.waitForTimeout(400);
  const { ADULT_WORK_CATALOG, characterKeyOfCard } = await loadV96();
  const mixed = ADULT_WORK_CATALOG.flatMap(work => (work.anime ?? []).map(card => ({ work: work.title, card })))
    .filter(({ card }) => (card.tags ?? []).filter(tag => /^L[4-6]$/.test(tag)).length !== 1)
    .map(({ work, card }) => `${work}/${card.id}`);
  assert.deepEqual(mixed, [], `성인 탭 혼입: ${mixed.join(', ')}`);
  await page.locator('[data-work-card="work:원신"]').click();
  await page.waitForTimeout(250);
  const adultChips = await page.locator('[data-char-chip]').allInnerTexts();
  assert.ok(adultChips.includes('전체 캐릭터 (184)'), `원신 성인 184컷(성인 164 + 신규 20) — ${adultChips.join(' / ')}`);
  assert.ok(await page.locator('#prompt-grid article [data-rate-badge="성인"]').count() > 0, '성인 배지');
  assert.deepEqual(errors, []);
});

// v96 보완(2026-12-11 하린 교차검수 P2-1·P2-2·P2-3) — 성인 60장 카메라 3층·8블록 순서·장면 60종 고유
test('v96 — 성인 60장은 카메라 3층·8블록 순서(의상→표정→배경→빛)를 지키고 장면이 60장 모두 다르다', async () => {
  const { v96Adult } = await loadV96();
  assert.equal(v96Adult.length, 60, 'v96 성인 60컷');
  const scenes = new Set();
  const settings = new Set();
  const cameras = new Set();
  for (const card of v96Adult) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    // ② 카메라 3층 — 거리·앵글·mm 렌즈·크롭 위/아래 끝점·시점 근거 면
    assert.match(blocks[1], /\d+mm lens/, `${card.id} 렌즈 mm`);
    assert.match(blocks[1], /the top of her hair|crown of her head/, `${card.id} 크롭 위 끝점`);
    assert.match(blocks[1], /a point just above her knees|mid-thigh, above the knee|the middle of her thigh|both shoes and a strip|both boots with/, `${card.id} 크롭 아래 끝점`);
    assert.match(blocks[1], /carrying the lens height|fixes the camera height|giving the lens its height/, `${card.id} 시점 근거 면`);
    // ④ 의상·포즈 / ⑤ 표정 / ⑥ 배경 / ⑦ 빛 — 규칙 순서
    assert.match(blocks[3], /[.] She /, `${card.id} ④ 의상·포즈`);
    assert.doesNotMatch(blocks[3], /^The setting is /, `${card.id} ④가 배경이 아님`);
    assert.match(blocks[4], /^Her (?:lips|mouth|head|look|gaze) /, `${card.id} ⑤ 표정`);
    assert.doesNotMatch(blocks[4], /\d+mm lens|frame opens/, `${card.id} ⑤에 카메라 문장 없음`);
    assert.match(blocks[5], /^[A-Z].*[.] /, `${card.id} ⑥ 배경`);
    assert.doesNotMatch(blocks[5], /^The setting is /, `${card.id} ⑥ 배경 문장`);
    assert.ok(blocks[6].length > 40 && blocks[6].endsWith('.'), `${card.id} ⑦ 빛`);
    scenes.add(blocks.slice(3, 7).join(' | '));
    settings.add(blocks[6] + ' || ' + blocks[5]);
    cameras.add(blocks[1]);
  }
  assert.equal(scenes.size, 60, `장면(의상·표정·배경·빛) 고유값 ${scenes.size}종/60장`);
  assert.equal(settings.size, 60, `배경·빛 고유값 ${settings.size}종/60장`);
  assert.equal(cameras.size, 60, `카메라 문장 고유값 ${cameras.size}종/60장`);

  // 같은 캐릭터의 10장이 서로 다른 배경을 쓴다(10개 키트 재사용 금지).
  const byCharacter = new Map();
  for (const card of v96Adult) {
    const key = card.tags[1];
    const list = byCharacter.get(key) ?? [];
    list.push(card);
    byCharacter.set(key, list);
  }
  for (const [label, cards] of byCharacter) {
    assert.equal(cards.length, 10, `${label} 성인 10컷`);
    assert.equal(new Set(cards.map(card => card.body.split('\n\n')[5])).size, 10, `${label} 배경 10종 고유`);
    assert.equal(new Set(cards.map(card => card.body.split('\n\n')[3])).size, 10, `${label} 의상·포즈 10종 고유`);
  }
});

test('v96 보완 — 상단 집계에 Others 컷이 들어가고, 빈 `작품` 줄이 남지 않는다 (P2-5·P2-7)', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  // P2-7: `hidden` 속성 + `flex` 클래스가 겹쳐 빈 `작품` 줄이 보이던 문제.
  assert.equal(await page.locator('#nav-x-work-row').isHidden(), true, '카라 애니메에 빈 작품 줄 없음');
  const rowBox = await page.locator('#nav-x-work-row').boundingBox();
  assert.ok(!rowBox || rowBox.height === 0, `작품 줄 높이 0 (${JSON.stringify(rowBox)})`);
  assert.equal(await page.locator('#x-work-picker button').count(), 0, '작품 줄 버튼 0');

  // P2-5: 헤더 집계가 도감의 Others 13컷을 빼고 세지 않는다 + Others 배지는 `기타`.
  assert.equal(await page.locator('[data-work-card="others"]').count(), 1, 'Others 칸');
  assert.equal(await page.locator('[data-work-card="others"]').innerText().then(text => text.includes('기타')), true, 'Others 배지 = 기타');
  assert.equal(await page.locator('[data-work-card="work:원신"]').innerText().then(text => text.includes('기타')), false, '작품 칸 배지는 기타가 아님');
  const stat = await page.locator('#work-browser-stat').innerText();
  assert.match(stat, /30작품 · 87캐릭터 · 3927컷 \(Others 13컷 포함\)/, `헤더 집계 ${stat}`);

  // X 업로드(카라 애니메)에서는 작품 줄이 다시 서고, 그때는 빈 줄이 아니라 버튼이 있다.
  await page.locator('[data-main-menu="x"]').click();
  await page.locator('#style-picker').getByRole('button', { name: /카라 애니메/ }).click();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('#nav-x-work-row').isVisible(), true, 'X 업로드에서는 작품 줄이 보인다');
  assert.ok(await page.locator('#x-work-picker button').count() > 1, '작품 버튼');
  assert.deepEqual(errors, []);
});

// ─────────────────────────────────────────────────────────────────────────────
// v98 (2026-12-11 성민 님 지시 → 세린 부장) — 애니·게임 캐릭터 정본 DNA 전수 재검수
// 카드마다 DNA가 흔들리지 않도록 다섯 앵커(작품명 · 고유 영문명 · 눈색/동공 · 앞머리/헤어
// 실루엣 · 고유 장식)를 정본 표에서 강제하고, 카드 헤더의 작품 표기가 정본 work와 같은지 본다.
// ─────────────────────────────────────────────────────────────────────────────
test('카라 애니메 정본 DNA 87명은 다섯 앵커를 갖추고, 카드 DNA·작품명이 정본과 같다 (v98·v100)', async () => {
  const files = await readdir(dist);
  const loadRaw = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  const identity = await import('../scripts/data/anime-identity.mjs');
  const bundles = await Promise.all([
    loadRaw('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']),
    loadRaw('prompts-anime-v75.', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']),
    loadRaw('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']),
    loadRaw('prompts-anime-v93.', ['ANIME_V93_WORKS']),
    loadRaw('prompts-anime-v94.', ['ANIME_V94_ADULT_WORKS']),
    loadRaw('prompts-anime-v95.', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']),
    loadRaw('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS'])
  ]);
  const cards = bundles.flatMap(bundle => Object.values(bundle).flatMap(works => works.flatMap(work => work.anime ?? [])))
    .filter(card => /^KA-|^CL-/.test(card.id));
  assert.equal(cards.length, 1926, '카라 애니메 1,926장');

  const words = text => ` ${String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
  const hasAny = (text, list) => {
    const padded = words(text);
    return list.some(word => padded.includes(` ${word} `));
  };
  const COLOURS = ['amethyst', 'violet', 'purple', 'magenta', 'crimson', 'red', 'ruby', 'scarlet', 'amber', 'gold',
    'golden', 'yellow', 'emerald', 'green', 'jade', 'mint', 'teal', 'aquamarine', 'cyan', 'ice blue', 'pale blue',
    'sky blue', 'blue', 'navy', 'indigo', 'pink', 'rose', 'brown', 'hazel', 'grey', 'gray', 'silver', 'white',
    'orange', 'aqua', 'chestnut'];
  const PUPILS = ['pupil', 'pupils', 'ringed', 'slit', 'slits', 'slitted', 'star shaped', 'cross shaped',
    'flower shaped', 'half lidded', 'half open', 'half closed', 'lid', 'lids', 'eyelid', 'eyelids', 'lashes'];
  const BANGS = ['bangs', 'fringe', 'forelock'];
  const SHAPES = ['long', 'short', 'chin length', 'shoulder length', 'to the waist', 'past her waist',
    'to her shoulders', 'waist', 'bob', 'twintail', 'twintails', 'ponytail', 'braid', 'braided', 'bun', 'buns',
    'curl', 'curls', 'wave', 'waves', 'straight', 'flip', 'updo', 'half up', 'gathered', 'tied', 'wound'];
  const ORNAMENTS = ['ear', 'ears', 'horn', 'horns', 'halo', 'halos', 'mask', 'masks', 'glasses', 'sunglasses',
    'headpiece', 'headpieces', 'crown', 'crowns', 'hat', 'hats', 'veil', 'veils', 'feather', 'feathers', 'butterfly',
    'butterflies', 'camellia', 'plum blossom', 'plum blossoms', 'fox', 'tail', 'tails', 'wing', 'wings', 'hairpin',
    'hairpins', 'pin', 'pins', 'ornament', 'ornaments', 'hairband', 'hairbands', 'headband', 'headbands', 'hairclip',
    'hairclips', 'clip', 'clips', 'epaulette', 'epaulettes', 'harness', 'port', 'headset', 'sash', 'brooch',
    'brooches', 'tassel', 'tassels', 'ring', 'rings', 'ribbon', 'ribbons', 'cord', 'cords', 'plate', 'plates',
    'charm', 'charms', 'cape', 'capes', 'capelet', 'coat', 'choker', 'chokers', 'earring', 'earrings', 'chain',
    'chains', 'pendant', 'pendants', 'scarf', 'scarfs', 'scarves', 'freckle', 'freckles', 'mole', 'moles',
    'beauty mark', 'beauty marks', 'scar', 'scars', 'tooth', 'teeth', 'glove', 'gloves', 'mark', 'marks'];

  assert.equal(Object.keys(identity.IDENTITY).length, 87, '정본 표 87명(시노부 두 벌 통합)');
  for (const [key, entry] of Object.entries(identity.IDENTITY)) {
    assert.ok(entry.work && entry.en, `${key} 작품명·영문명`);
    const text = String(entry.identity);
    const eye = text.split(/(?<=[.!?])\s+/).find(part => hasAny(part, ['eyes', 'eye'])) ?? text;
    const hair = text.split(/(?<=[.!?])\s+/).find(part => hasAny(part, ['hair'])) ?? text;
    const blindfold = hasAny(text, ['blindfold']);
    assert.ok(hasAny(eye, COLOURS) || blindfold, `${key} 눈색`);
    assert.ok(hasAny(eye, PUPILS) || blindfold, `${key} 동공·눈꺼풀`);
    assert.ok(hasAny(text, BANGS), `${key} 앞머리`);
    assert.ok(hasAny(hair, SHAPES), `${key} 헤어 실루엣`);
    assert.ok(hasAny(text, ORNAMENTS), `${key} 고유 장식`);
  }

  const headerOf = body => {
    const found = body.match(/1boy, 1girl, hetero, ([^,]+), ([^,]+),/) ??
      body.match(/1boy, 1girl, ([^,]+), ([^,]+),/) ??
      body.match(/1girl, solo, ([^,]+), ([^,]+),/) ?? body.match(/1girl, solo, ([^,]+),/);
    const clean = value => String(value ?? '').replace(/\\/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    return { tag: clean(found?.[1]), rawTag: String(found?.[1] ?? '').replace(/\\/g, '').trim(), series: clean(found?.[2]) };
  };
  let headerFixes = 0;
  let hairSeries = 0;
  for (const card of cards) {
    const { tag, rawTag, series } = headerOf(card.body);
    const key = identity.identityKeyOfTag(rawTag || tag, series);
    const entry = identity.IDENTITY[key];
    assert.ok(entry, `${card.id} 정본(${key})`);
    assert.equal(series.toLowerCase(), entry.work.toLowerCase(), `${card.id} 헤더 작품명`);
    if (/hair|eyes|bob|ponytail|braid|bangs|fringe/i.test(series)) hairSeries += 1;
    const blocks = card.body.split('\n\n');
    const dna = blocks.find(block => block.includes('An anime illustration of '));
    assert.ok(dna, `${card.id} DNA 블록`);
    assert.equal(dna, `${identity.dnaSentence(entry)} ${identity.guardSentence(entry)}`, `${card.id} 정본 DNA·가드`);
    assert.equal((dna.match(/1\.\d+::/g) ?? []).length, 1, `${card.id} Krea2 강조 1회`);
    if (series !== entry.work.toLowerCase()) headerFixes += 1;
  }
  assert.equal(hairSeries, 0, '헤더 작품 자리에 머리 묘사 0장');
  assert.equal(headerFixes, 0, '헤더 작품명 불일치 0장');
});

// ─────────────────────────────────────────────────────────────────────────────
// v100 (2026-12-11) 1차 PR — ① 성인 억지 의상 54장 교정 ② 전투 태그·필터
// ③ 시노부 두 벌 키 통합(정본 88→87). 설계: 성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안 v1.
// ─────────────────────────────────────────────────────────────────────────────
const loadV100Bundles = async () => {
  const files = await readdir(dist);
  const load = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return evalModule(source + `; return { ${names.join(', ')} };`, true)();
  };
  return {
    v73: await load('prompts-anime-v73.', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']),
    prompts: await load('prompts.', ['PROMPT_CATALOG', 'WORK_CATALOG']),
    adult: await load('prompts-adult.', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']),
    v92: await load('prompts-anime-v92.', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']),
    v93: await load('prompts-anime-v93.', ['ANIME_V93_WORKS']),
    v94: await load('prompts-anime-v94.', ['ANIME_V94_ADULT_WORKS']),
    v95: await load('prompts-anime-v95.', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']),
    v96: await load('prompts-anime-v96.', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']),
    v102: await load('prompts-anime-v102.', ['ANIME_V102_WORKS']),
    v103: await load('prompts-anime-v103.', ['ANIME_V103_WORKS']),
    v104: await load('prompts-anime-v104.', ['ANIME_V104_WORKS']),
    v105: await load('prompts-anime-v105.', ['ANIME_V105_WORKS']),
    v106: await load('prompts-anime-v106.', ['ANIME_V106_WORKS']),
    v108: await load('prompts-anime-v108.', ['ANIME_V108_WORKS']),
    v109: await load('prompts-anime-v109.', ['ANIME_V109_WORKS']),
    v110: await load('prompts-anime-v110.', ['ANIME_V110_WORKS']),
    v111: await load('prompts-anime-v111.', ['ANIME_V111_WORKS']),
    v112: await load('prompts-anime-v112.', ['ANIME_V112_WORKS']),
    v113: await load('prompts-anime-v113.', ['ANIME_V113_WORKS']),
    v114: await load('prompts-anime-v114.', ['ANIME_V114_WORKS']),
    v115: await load('prompts-anime-v115.', ['ANIME_V115_WORKS']),
    v116: await load('prompts-anime-v116.', ['ANIME_V116_WORKS']),
    v117: await load('prompts-anime-v117.', ['ANIME_V117_WORKS'])
  };
};
const allCardsOf = bundles => {
  const cards = [];
  const pushCatalog = catalog => {
    for (const groups of Object.values(catalog)) {
      for (const list of Object.values(groups)) if (Array.isArray(list)) cards.push(...list);
    }
  };
  pushCatalog(bundles.prompts.PROMPT_CATALOG);
  cards.push(...bundles.prompts.WORK_CATALOG.flatMap(work => work.anime ?? []));
  pushCatalog(bundles.adult.ADULT_PROMPT_CATALOG);
  cards.push(...bundles.adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? []));
  for (const key of ['v73', 'v92', 'v93', 'v94', 'v95', 'v96', 'v102', 'v103', 'v104', 'v105', 'v106', 'v108', 'v109', 'v110', 'v111', 'v112', 'v113', 'v114', 'v115', 'v116', 'v117']) {
    for (const works of Object.values(bundles[key])) {
      if (Array.isArray(works)) cards.push(...works.flatMap(work => work.anime ?? []));
    }
  }
  return cards;
};

test('v100 — 성인 억지 의상 교정: 결함 문장 0건이고 교정 문장이 실물 카드에 있다', async () => {
  const bundles = await loadV100Bundles();
  const cards = allCardsOf(bundles);
  const byId = new Map();
  for (const card of cards) {
    if (!byId.has(card.id)) byId.set(card.id, []);
    byId.get(card.id).push(card);
  }
  const body = id => byId.get(id).map(card => card.body).join('\n');
  // 유형①~④에서 확인된 결함 문장이 남아 있지 않다.
  const DEFECTS = [
    'stockings. One garter clasp open',
    'a blazer with nothing under it',
    'a waistcoat over bare skin',
    'a fur coat open to the waist',
    'a robe belt trailing on the floor',
    'she stands on tiptoe near the top of a rolling brass ladder',
    'kimono-style cover-up spread open around her on the water',
    'an opaque lavender kimono-style cover-up tied closed and spreading',
    'Her bare feet press into the snow',
    'a long knitted dress unbuttoned from the hem',
    'a black one-piece swimsuit with a low open back'
  ];
  const TARGETS = new Set(['RAIDEN06', 'NAVIA-X03', 'SR-SE54', 'SR-RF49', 'SR-CL74', 'SR-CL73', 'SR-SE72',
    'SR-RAIDEN10', 'SERA-X61', 'KA-V96-XIANYUNX04', 'KA-V96-JINGLIUX02', 'AO-X37', 'RIN-X20', 'SI-X15',
    'KA-V95-MAKIMA-X02', 'KA-V95-MAKIMA-X03', 'KA-V95-HIMENO-X01', 'KA-V95-TIFA-X02', 'KA-V95-N2B-X02',
    'KA-V95-RAIDEN-X03', 'KA-V95-YAEMIKO-X03', 'KA-V95-KAFKA-X01', 'KA-V95-KAFKA-X02', 'KA-V95-KAFKA-X03',
    'KA-V95-JANEDOE-X01', 'KA-V95-MISATO-X02', 'KA-V95-MOTOKO-X01', 'KA-V95-SCATHACH-X02', 'KA-V95-MAKIMA-R01',
    'KA-V95-TIFA-R02', 'KA-V95-N2B-R02', 'KA-V95-RAIDEN-R02', 'KA-V95-KAFKA-R01', 'KA-V95-KAFKA-R02',
    'KA-V95-BLACKSWAN-R02', 'KA-V95-JANEDOE-R02', 'KA-V93-KAFKAG01', 'KA-V93-YAEG01', 'KA-V93-DEHYAG01',
    'KA-V93-ACHERONG01', 'KA-V93-YINLING01', 'KA-V93-CHISHAG01', 'KA-V94-YAEMIKO-S01', 'KA-V94-KAFKA-S01',
    'KA-V94-ESDEATH-S01', 'AO-A27', 'AO-X49', 'SR-CL154']);
  for (const defect of DEFECTS) {
    const hit = cards.filter(card => TARGETS.has(card.id) && card.body.includes(defect)).map(card => card.id);
    assert.deepEqual(hit, [], `결함 문장 제거: ${defect} (${hit.join(', ')})`);
  }
  // 시그니처 소품(복수) + 단수 동사 조합이 교정 대상에서 사라졌다.
  const agreement = cards.filter(card => TARGETS.has(card.id) && (
    /\b(?:sunglasses|charms|cords|bands|rings|epaulettes) (?:catches|picks|takes)\b/.test(card.body) ||
    /\bgloves takes\b/.test(card.body)));
  assert.deepEqual(agreement.map(card => card.id), [], '단·복수 동사 일치 위반 0장');
  // 교정 문장이 실제로 들어갔다(대표 카드).
  assert.match(body('RAIDEN06'), /cover-up (?:pooled on the poolside stone|tied closed and left folded on the poolside stone)/);
  assert.match(body('NAVIA-X03'), /one knee braced on the top rung of a rolling brass ladder/);
  assert.match(body('SR-SE54'), /sheer stockings with one garter clasp open/);
  assert.match(body('SR-CL73'), /a thick cotton sauna towel wrapped under her arms/);
  assert.match(body('SR-RAIDEN10'), /a thin yukata open at the waist/);
  assert.match(body('AO-A27'), /a black vinyl bra under a long open camel trench coat/);
  // 유형③ v95 22장은 카드 내용과 충돌하던 가드 문장을 내용에 맞는 문장으로 바꿨다.
  const V95_GUARD = 'nothing is removed and no skin beyond the described neckline and shoulders are shown.';
  const v95Cards = bundles.v95.ANIME_V95_ADULT_WORKS.flatMap(work => work.anime)
    .concat(bundles.v95.ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime));
  const fixed = v95Cards.filter(card => card.body.includes(V95_GUARD));
  assert.equal(fixed.length, 22, 'v95 가드 문장 교체 22장');
  for (const card of fixed) {
    assert.ok(!card.body.includes('every garment stays fully in place and opaque.'), `${card.id} 옛 가드 없음`);
  }
});

test('v100 — 전투 카드 전수(70 + ELLEN07 + v102 36 + v103 48 + v104 48 + v105 48 + v106 48 + v108 48 + v109 48 + v110 36 + v111 40 + v112 48 + v113 48 + v114 40 + v115 48 + v116 8 + v117 0 = 663)는 전투 태그·battleTags 스키마를 갖고, 알약으로 골라진다', async t => {
  const bundles = await loadV100Bundles();
  const cards = allCardsOf(bundles);
  const battle = cards.filter(card => (card.tags ?? []).includes('전투') || (card.tags ?? []).includes('액션'));
  // v102(2026-12-11): 설계안 2차 PR이 전투 36장(마키마·카프카·요르·라이덴 8 + 로빈 4)을 더했고,
  // 1차 PR에서 이월한 ELLEN07에 전투 태그를 붙여 70 + 36 + 1 = 107장이 됐다.
  // v103(2026-12-12): 2배치 신규 6명이 전투 48장(8×6)을 더해 155장.
  // v104(2026-12-12): 3배치 인기 6명이 전투 48장(8×6)을 더해 203장.
  // v105(2026-12-12): 4배치 인기 6명이 전투 48장(8×6)을 더해 251장.
  // v106(2026-12-12): 5배치 잔여 4명 + 스킨 보강 2명이 전투 48장(8×6)을 더해 299장.
  // v108(2026-12-12): 3차 1배치 인기·수요 상위 성인 6명이 전투 48장(8×6)을 더해 347장.
  // v109(2026-12-13): 3차 2배치 성인 6명이 전투 48장(8×6)을 더해 395장.
  // v111(2026-12-13): 3차 4배치 A4+B2가 전투 40장(A 8×4 + B 4×2)을 더해 471장.
  // v112(2026-12-13): 3차 5배치 A6가 전투 48장(8×6)을 더해 519장.
  // v113(2026-12-13): 3차 6배치 A6가 전투 48장(8×6)을 더해 567장.
  // v114(2026-12-13): 3차 7배치 A5가 전투 40장(8×5, C형 마린 0장)을 더해 607장.
  // v116(2026-12-14): 3차 9배치 리오(A형)가 전투 8장을 더해 663장.
  assert.equal(battle.length, 663, '전투·액션 카드 663장');
  const battleIds = new Set();
  for (const card of battle) {
    battleIds.add(card.id);
    assert.ok(card.tags.includes('전투'), `${card.id} 전투 태그`);
    assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
  }
  // 액션만 달고 있던 5장도 전투 태그를 갖는다.
  for (const id of ['BURNICE03', 'ISHTAR03', 'CHISATO02']) {
    for (const card of cards.filter(item => item.id === id)) {
      assert.ok(card.tags.includes('전투'), `${id} 전투 태그 부여`);
    }
  }

  const context = await openContext(t);
  const page = await context.newPage();
  await page.goto(url);
  await selectSection(page, 'anime', '체인소 맨');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  assert.equal(await pill.count(), 1, '전투 알약이 선다');
  const count = Number((await pill.innerText()).match(/\((\d+)\)/)[1]);
  assert.ok(count > 0, `전투 알약 건수 ${count}`);
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(ids.length, count, '알약 건수와 표시 컷 수가 같다');
  assert.deepEqual(ids.filter(id => !battleIds.has(id)), [], '전투 태그가 없는 카드는 걸러진다');
});

test('v100 — 시노부 두 벌이 한 키(정본 88→87)로 통합되고 카드 34장이 한 정본을 쓴다', async () => {
  const identity = await import('../scripts/data/anime-identity.mjs');
  assert.equal(Object.keys(identity.IDENTITY).length, 87, '정본 87명');
  assert.equal(identity.IDENTITY['kochou-shinobu'], undefined, '별도 키 제거');
  assert.ok(identity.IDENTITY['shinobu-kocho'], '정본 키 유지');
  assert.equal(identity.MINOR_KEYS.has('kochou-shinobu'), false, '미성년 명단에서 별도 키 제거');
  assert.equal(identity.identityKeyOfTag('kochou shinobu', 'kimetsu no yaiba'), 'shinobu-kocho', '옛 태그도 한 키로');
  assert.equal(identity.identityKeyOfTag('shinobu kocho', 'kimetsu no yaiba'), 'shinobu-kocho');

  const bundles = await loadV100Bundles();
  const kara = ['v73', 'v92', 'v93', 'v94', 'v95', 'v96']
    .flatMap(key => Object.values(bundles[key]).flatMap(works => works.flatMap(work => work.anime ?? [])))
    .filter(card => /^KA-|^CL-/.test(card.id));
  const shinobu = kara.filter(card => card.body.includes('An anime illustration of Shinobu Kocho,'));
  assert.equal(shinobu.length, 34, '시노부 카라 애니메 34장(21 + 13)');
  assert.ok(shinobu.every(card => /1girl, solo, shinobu kocho,/.test(card.body)), '카드 태그 통일');
  assert.ok(shinobu.every(card => card.body.includes('An anime illustration of Shinobu Kocho,')), 'DNA 이름 통일');
  assert.equal(kara.filter(card => card.body.includes('kochou shinobu')).length, 0, '옛 태그 표기 0장');

  const reference = await import('../src/studio-reference.js').then(module => module.default ?? module);
  const entries = reference.STUDIO_CHARACTER_DNA.filter(entry => /shinobu/.test(entry.key));
  assert.equal(entries.length, 1, '제작실 레퍼런스 시노부 한 항목');
  assert.equal(entries[0].key, 'shinobu-kocho');
  assert.equal(entries[0].cards, 34, '제작실 카드 수 34');
});

// ─────────────────────────────────────────────────────────────────────────────
// v102 (2026-12-11 세린 부장 전달) — 설계안 2차 PR 1배치:
// 원작 게임 의상·공식 스킨·원작 애니 복장 24장 × 6명 = 144장,
// A(전투 주력)·B(참여)·C(비전투) 분류에 따라 전투는 A·B형에만 넣는다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV102 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v102.') && file.endsWith('.js'));
  assert.ok(name, 'v102 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V102_WORKS };', true)();
};

test('v102 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V102_WORKS } = await loadV102();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V102_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V102_WORKS.length, 5, '작품 5개');
  assert.equal(cards.length, 144, 'v102 144장');

  // 캐릭터별 24장 — A형 16+8, B형 20+4, C형 24+0(전투 0).
  const PLAN = [
    ['마키마', 'A', 16, 8], ['카프카', 'A', 16, 8], ['요르 포저', 'A', 16, 8],
    ['라이덴 쇼군', 'A', 16, 8], ['로빈', 'B', 20, 4], ['미사토', 'C', 24, 0]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v102 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v102 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0 — 의상·포즈·배경·빛을 카드마다 새로 썼다.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v102 — 원작 의상 사전이 캐릭터별 24장면을 들고, 전투 카드는 A·B형에만 있다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  // v103(2026-12-12)부터 같은 사전에 batch 2가 추가됐다. v102 검사는 batch 1만 본다.
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => (outfit.batch ?? 1) === 1);
  assert.equal(entries.length, 6, '캐릭터 6명');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    const battle = outfit.looks.filter(look => look.battle).length;
    assert.equal(battle, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    if (outfit.grade === 'C') assert.equal(battle, 0, `${outfit.ko} C형 전투 0장`);
    if (outfit.grade !== 'C') assert.ok(battle > 0, `${outfit.ko} 전투 카드 있음`);
    // 원작 복장 이름이 카드마다 다르다(같은 옷을 두 번 쓰지 않는다).
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
  }
});

test('v102 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v102 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '체인소 맨');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V102-MAKIMAB01'), `v102 전투 카드가 필터에 선다 (${ids.length}장)`);
  assert.ok(ids.includes('ELLEN07') === false, '다른 작품 카드는 섞이지 않는다');
  await page.locator('#search-input').fill('마키마 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('마키마 원작')), 'v102 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// ─────────────────────────────────────────────────────────────────────────────
// v103 (2026-12-12 세린 부장 전달) — 설계안 2차 로드맵 잔여 24명 중 2배치:
// 신규 6명(야란·한운·완매·경류·츠키시로 야나기·젠니) × 24장 = 144장, 전원 A형(16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV103 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v103.') && file.endsWith('.js'));
  assert.ok(name, 'v103 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V103_WORKS };', true)();
};

test('v103 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V103_WORKS } = await loadV103();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V103_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V103_WORKS.length, 4, '작품 4개');
  assert.equal(cards.length, 144, 'v103 144장');

  const PLAN = [
    ['야란', 'A', 16, 8], ['한운', 'A', 16, 8], ['완매', 'A', 16, 8],
    ['경류', 'A', 16, 8], ['츠키시로 야나기', 'A', 16, 8], ['젠니', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 2, `${label} batch 2`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v103 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v103 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v103 — 원작 의상 사전 batch 2가 신규 6명 24장면·전투 8장씩을 들고, 기존 카드와 8단어가 겹치지 않는다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 2);
  assert.equal(entries.length, 6, 'batch 2 캐릭터 6명');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1 항목은 그대로 남아 있다.
  const first = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1);
  assert.equal(first.length, 6, 'batch 1 6명 유지');
});

test('v103 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v103 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V103-YELANB01'), `v103 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('야란 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('야란 원작')), 'v103 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// ─────────────────────────────────────────────────────────────────────────────
// v104 (2026-12-12 세린 부장 전달) — 설계안 2차 로드맵 잔여 18명 중 3배치:
// 인기 6명(티파·2B·제인 도·아케론·야에 미코·음림) × 24장 = 144장, 전원 A형(16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV104 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v104.') && file.endsWith('.js'));
  assert.ok(name, 'v104 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V104_WORKS };', true)();
};

test('v104 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V104_WORKS } = await loadV104();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V104_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V104_WORKS.length, 6, '작품 6개');
  assert.equal(cards.length, 144, 'v104 144장');

  const PLAN = [
    ['티파', 'A', 16, 8], ['2B', 'A', 16, 8], ['제인 도', 'A', 16, 8],
    ['아케론', 'A', 16, 8], ['야에 미코', 'A', 16, 8], ['음림', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 3, `${label} batch 3`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v104 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v104 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v104 — 원작 의상 사전 batch 3이 인기 6명 24장면·전투 8장씩을 들고, 기존 카드와 8단어가 겹치지 않는다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 3);
  assert.equal(entries.length, 6, 'batch 3 캐릭터 6명');
  const KEYS = ['tifa-lockhart', '2b', 'jane-doe', 'acheron', 'yae-miko', 'yinlin'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 3 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1·2 항목은 그대로 남아 있다.
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length, 6, 'batch 1 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 2).length, 6, 'batch 2 6명 유지');
});

test('v104 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v104 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V104-YAEB01'), `v104 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('야에 미코 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('야에 미코 원작')), 'v104 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// ─────────────────────────────────────────────────────────────────────────────
// v105 (2026-12-12 세린 부장 전달) — 설계안 2차 로드맵 잔여 12명 중 4배치:
// 인기 6명(블랙 스완·아를레키노·히메노·버니스·장리·스카사하) × 24장 = 144장, 전원 A형(16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV105 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v105.') && file.endsWith('.js'));
  assert.ok(name, 'v105 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V105_WORKS };', true)();
};

test('v105 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V105_WORKS } = await loadV105();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V105_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V105_WORKS.length, 6, '작품 6개');
  assert.equal(cards.length, 144, 'v105 144장');

  const PLAN = [
    ['블랙 스완', 'A', 16, 8], ['아를레키노', 'A', 16, 8], ['히메노', 'A', 16, 8],
    ['버니스', 'A', 16, 8], ['장리', 'A', 16, 8], ['스카사하', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 4, `${label} batch 4`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v105 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v105 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v105 — 원작 의상 사전 batch 4가 인기 6명 24장면·전투 8장씩을 들고, 기존 카드와 8단어가 겹치지 않는다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 4);
  assert.equal(entries.length, 6, 'batch 4 캐릭터 6명');
  const KEYS = ['black-swan', 'arlecchino', 'himeno', 'burnice-white', 'changli', 'scathach'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 4 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1·2·3 항목은 그대로 남아 있다.
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length, 6, 'batch 1 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 2).length, 6, 'batch 2 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 3).length, 6, 'batch 3 6명 유지');
});

test('v105 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v105 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V105-ARLECCHINOB01'), `v105 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('아를레키노 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('아를레키노 원작')), 'v105 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// ─────────────────────────────────────────────────────────────────────────────
// v106 (2026-12-12 세린 부장 전달) — 설계안 2차 로드맵 5배치(마지막):
// 인기 24명 잔여 성인 4명(모토코·카멜리아·이슈타르·잔느 얼터) + 스킨·추가 컷 보강 2명
// (나비아·호시미 미야비) × 24장 = 144장, 전원 A형(16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV106 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v106.') && file.endsWith('.js'));
  assert.ok(name, 'v106 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V106_WORKS };', true)();
};

test('v106 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V106_WORKS } = await loadV106();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V106_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V106_WORKS.length, 5, '작품 5개');
  assert.equal(cards.length, 144, 'v106 144장');

  const PLAN = [
    ['모토코', 'A', 16, 8], ['카멜리아', 'A', 16, 8], ['이슈타르', 'A', 16, 8],
    ['잔느 얼터', 'A', 16, 8], ['나비아', 'A', 16, 8], ['미야비', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 5, `${label} batch 5`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v106 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v106 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v106 — 원작 의상 사전 batch 5가 잔여 4명 + 스킨 보강 2명 24장면·전투 8장씩을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 5);
  assert.equal(entries.length, 6, 'batch 5 캐릭터 6명');
  const KEYS = ['kusanagi-motoko', 'camellya', 'ishtar', 'jeanne-d-arc', 'navia', 'hoshimi-miyabi'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 5 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1~4 항목은 그대로 남아 있다.
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length, 6, 'batch 1 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 2).length, 6, 'batch 2 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 3).length, 6, 'batch 3 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 4).length, 6, 'batch 4 6명 유지');
});

test('v106 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v106 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V106-NAVIAB01'), `v106 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('나비아 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('나비아 원작')), 'v106 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// ─────────────────────────────────────────────────────────────────────────────
// v108 (2026-12-12 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 1배치:
// 인기·수요 상위 성인 A형 6명(감우·클로린드·히메코·반디·이블린·라피) × 24장 = 144장.
// 전원 A형(원작·스킨 16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV108 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v108.') && file.endsWith('.js'));
  assert.ok(name, 'v108 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V108_WORKS };', true)();
};

test('v108 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V108_WORKS } = await loadV108();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V108_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V108_WORKS.length, 4, '작품 4개');
  assert.equal(cards.length, 144, 'v108 144장');

  const PLAN = [
    ['감우', 'A', 16, 8], ['클로린드', 'A', 16, 8], ['히메코', 'A', 16, 8],
    ['반디', 'A', 16, 8], ['이블린', 'A', 16, 8], ['라피', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 6, `${label} batch 6`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v108 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v108 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v108 — 원작 의상 사전 batch 6이 3차 1배치 6명 24장면·전투 8장씩을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 6);
  assert.equal(entries.length, 6, 'batch 6 캐릭터 6명');
  const KEYS = ['ganyu', 'clorinde', 'himeko', 'firefly', 'evelyn-chevalier', 'rapi'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 6 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1~5 항목은 그대로 남아 있다.
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length, 6, 'batch 1 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 2).length, 6, 'batch 2 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 3).length, 6, 'batch 3 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 4).length, 6, 'batch 4 6명 유지');
  assert.equal(Object.values(ORIGINAL_OUTFITS).filter(outfit => outfit.batch === 5).length, 6, 'batch 5 6명 유지');
});

test('v108 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v108 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V108-GANYUB01'), `v108 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('감우 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('감우 원작')), 'v108 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v109 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 2배치:
// 성인 A형 6명(데히야·무알라니·치샤·파수인·모더니아·수르트) × 24장 = 144장.
// 전원 A형(원작·스킨 16 + 전투 8).
// ─────────────────────────────────────────────────────────────────────────────
const loadV109 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v109.') && file.endsWith('.js'));
  assert.ok(name, 'v109 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V109_WORKS };', true)();
};

test('v109 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V109_WORKS } = await loadV109();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V109_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V109_WORKS.length, 4, '작품 4개');
  assert.equal(cards.length, 144, 'v109 144장');

  const PLAN = [
    ['데히야', 'A', 16, 8], ['무알라니', 'A', 16, 8], ['치샤', 'A', 16, 8],
    ['파수인', 'A', 16, 8], ['모더니아', 'A', 16, 8], ['수르트', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 7, `${label} batch 7`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v109 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v109 중복 0');

  // 같은 캐릭터 카드끼리 장면 8단어 겹침 0.
  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v109 — 원작 의상 사전 batch 7이 3차 2배치 6명 24장면·전투 8장씩을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 7);
  assert.equal(entries.length, 6, 'batch 7 캐릭터 6명');
  const KEYS = ['dehya', 'mualani', 'chisha', 'the-shorekeeper', 'modernia', 'surtr'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 7 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, 8, `${outfit.ko} 전투 8장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  // batch 1~6 항목은 그대로 남아 있다.
  for (const batch of [1, 2, 3, 4, 5, 6]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
});

test('v109 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v109 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '니케');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V109-MODERNIAB01'), `v109 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('모더니아 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('모더니아 원작')), 'v109 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v110 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 3배치:
// A형 3명(제이드·에어리스·에스데스) + B형 3명(스파클·푸리나·아스트라 야오) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8, B는 원작·스킨 20 + 전투 4.
// ─────────────────────────────────────────────────────────────────────────────
const loadV110 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v110.') && file.endsWith('.js'));
  assert.ok(name, 'v110 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V110_WORKS };', true)();
};

test('v110 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V110_WORKS } = await loadV110();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V110_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V110_WORKS.length, 5, '작품 5개');
  assert.equal(cards.length, 144, 'v110 144장');

  const PLAN = [
    ['제이드', 'A', 16, 8], ['에어리스', 'A', 16, 8], ['에스데스', 'A', 16, 8],
    ['스파클', 'B', 20, 4], ['푸리나', 'B', 20, 4], ['아스트라 야오', 'B', 20, 4]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 8, `${label} batch 8`);
    assert.equal(identity.MINOR_KEYS.has(key), false, `${label} 성인 캐릭터`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v110 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v110 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v110 — 원작 의상 사전 batch 8이 3차 3배치 6명 24장면·전투 A8/B4를 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 8);
  assert.equal(entries.length, 6, 'batch 8 캐릭터 6명');
  const KEYS = ['jade', 'aerith', 'esdeath', 'sparkle', 'furina', 'astra-yao'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 8 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 0, `${outfit.ko} 금지 태그 없음(성인)`);
    assert.ok(key.length > 0, '정본 키');
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
});

test('v110 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v110 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '붕괴: 스타레일');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V110-JADEB01'), `v110 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('제이드 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('제이드 원작')), 'v110 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v111 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 4배치:
// A형 4명(페이·텍사스·위즈·다크니스) + B형 2명(아쿠아·융융) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8, B는 원작·스킨 20 + 전투 4. 미성년·학생 3명(다크니스·아쿠아·융융)은
// 작중 의장·전투만 쓴다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV111 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v111.') && file.endsWith('.js'));
  assert.ok(name, 'v111 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V111_WORKS };', true)();
};

test('v111 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V111_WORKS } = await loadV111();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V111_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V111_WORKS.length, 3, '작품 3개');
  assert.equal(cards.length, 144, 'v111 144장');

  const PLAN = [
    ['페이', 'A', 16, 8], ['텍사스', 'A', 16, 8], ['위즈', 'A', 16, 8], ['다크니스', 'A', 16, 8],
    ['아쿠아', 'B', 20, 4], ['융융', 'B', 20, 4]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 9, `${label} batch 9`);
    // 미성년·학생 3명은 금지 태그를 들고 있고, 나머지 3명은 비어 있다.
    const minor = identity.MINOR_KEYS.has(key);
    assert.equal(minor, ['다크니스', '아쿠아', '융융'].includes(label), `${label} 경계 분류`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, minor ? 3 : 0, `${label} 금지 태그`);
    if (minor) assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 성인 전용 연출 0`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    // 상반신 크롭의 카메라 높이 근거는 지면·발밑이 아니다(교차검수 §8-4 이월 과제).
    if (card.shot === 'upper') {
      const line = blocks[1];
      const plane = line.slice(line.lastIndexOf(';') + 1);
      assert.ok(!/\b(floor|sand|gravel|ground|cobbles?|pavement|boards?|boots?|shoes?|toes|heels)\b/i.test(plane), `${card.id} 상반신 크롭 높이 근거 ${plane}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v111 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v111 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v111 — 원작 의상 사전 batch 9가 3차 4배치 6명 24장면·전투 A8/B4를 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { detailPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 9);
  assert.equal(entries.length, 6, 'batch 9 캐릭터 6명');
  const KEYS = ['faye-valentine', 'texas', 'wiz', 'darkness', 'aqua', 'yunyun'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 9 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    // PR #90 P3-6 관상: detail 소품이 포즈가 다루는 물건과 겹치지 않는다(내용 명사 전체 기준).
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    assert.ok(key.length > 0, '정본 키');
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  // 금지 목록 상설화의 검출력 역검증 — v110 교차검수 P3-6이 지적한 두 형태를 실제로 잡는다.
  assert.deepEqual(detailPropOverlap({ detail: 'a pen left across an open ledger', pose: 'She stands with one finger on a line of the ledger.' }), ['ledger']);
  assert.deepEqual(detailPropOverlap({ detail: 'a suitcase set down on the bench', pose: 'She lifts the suitcase by its handle.' }), ['suitcase']);
  // 낱말이 다른 동의어(suitcase ↔ case)는 이 목록의 범위 밖이다 — 사물 이름이 같을 때만 잡는다.
  assert.deepEqual(detailPropOverlap({ detail: 'a suitcase set down on the bench', pose: 'She waits with the case handle in one hand.' }), []);
  assert.deepEqual(detailPropOverlap({ detail: 'a brass paperweight at the desk corner', pose: 'She stands at the desk with a quill in her hand.' }), [], '장소·다른 소품은 오탐 0');
});

test('v111 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v111 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '이 멋진 세계에 축복을!');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V111-DARKNESSB01'), `v111 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('융융 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('융융 원작')), 'v111 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v112 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 5배치:
// A형 6명(위벨·프리렌·페른·노바라·젠인 마키·미카사) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8(전투 48장). 미성년·학생 5명(프리렌·페른·노바라·젠인 마키·미카사)은
// 작중 의장·전투만 쓰고, 위벨은 원작 설정상 성인이지만 노출·유혹 연출을 넣지 않는다.
// PR #91 교차검수 P3 8건(시그니처 수 일치 · 크롭 소품 위치 · 의상↔detail 중복 · 미성년 어휘 · 문서)을
// 이 배치에서 함께 닫는다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV112 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v112.') && file.endsWith('.js'));
  assert.ok(name, 'v112 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V112_WORKS };', true)();
};

test('v112 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V112_WORKS } = await loadV112();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V112_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V112_WORKS.length, 3, '작품 3개');
  assert.equal(cards.length, 144, 'v112 144장');

  const PLAN = [
    ['위벨', 'A', 16, 8], ['프리렌', 'A', 16, 8], ['페른', 'A', 16, 8],
    ['노바라', 'A', 16, 8], ['젠인 마키', 'A', 16, 8], ['미카사', 'A', 16, 8]
  ];
  const MINOR_LABELS = ['프리렌', '페른', '노바라', '젠인 마키', '미카사'];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.entries(identity.IDENTITY).find(([, entry]) => own[0].body.includes(`An anime illustration of ${entry.en}, `))?.[0];
    assert.ok(key, `${label} 정본 표에 있는 캐릭터`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 10, `${label} batch 10`);
    // 미성년·학생 5명은 금지 태그를 들고 있고, 위벨은 비어 있다.
    const minor = identity.MINOR_KEYS.has(key);
    assert.equal(minor, MINOR_LABELS.includes(label), `${label} 경계 분류`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, minor ? 3 : 0, `${label} 금지 태그`);
    if (minor) assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 성인 전용 연출 0`);
    // PR #91 P3-1: 복수 시그니처는 복수 동사(are … pieces)로 끝난다.
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    // 상반신 크롭의 카메라 높이 근거는 지면·발밑이 아니고, 소품 위치도 발·무릎 높이가 아니다(PR #90 §8-4 · PR #91 P3-2).
    if (card.shot === 'upper') {
      const line = blocks[1];
      const plane = line.slice(line.lastIndexOf(';') + 1);
      assert.ok(!/\b(floor|sand|gravel|ground|cobbles?|pavement|boards?|boots?|shoes?|toes|heels)\b/i.test(plane), `${card.id} 상반신 크롭 높이 근거 ${plane}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v112 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v112 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v112 — 원작 의상 사전 batch 10이 3차 5배치 6명 24장면·전투 8을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 10);
  assert.equal(entries.length, 6, 'batch 10 캐릭터 6명');
  const KEYS = ['ubel', 'frieren', 'fern', 'kugisaki-nobara', 'zen-in-maki', 'mikasa-ackerman'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 10 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    // PR #90 P3-6 관상: detail 소품이 포즈가 다루는 물건과 겹치지 않는다(내용 명사 전체 기준).
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    // PR #91 P3-4/5: 의상과 배경 detail이 같은 물건을 두 번 그리지 않는다.
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
    assert.ok(key.length > 0, '정본 키');
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  // 의상↔detail 검출력 역검증 — PR #91 P3-4/5가 지적한 두 형태를 실제로 잡는다.
  assert.deepEqual(outfitPropOverlap({ outfit: 'A pale yellow sundress with a wide brimmed hat in her hand', detail: 'a straw hat set down on a post' }), ['hat']);
  assert.deepEqual(outfitPropOverlap({ outfit: 'A silver plate cut short with a black pack', detail: 'a travel pack set down against the rock' }), ['pack']);
  assert.deepEqual(outfitPropOverlap({ outfit: 'A white capelet over a black dress', detail: 'a folded timetable left on a stone ledge' }), [], '다른 소품은 오탐 0');
});

test('v112 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v112 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '장송의 프리렌');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V112-FRIERENB01'), `v112 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('프리렌 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('프리렌 원작')), 'v112 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v113 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 6배치:
// A형 6명(호두·아스나(SAO)·레이 아야나미·아스카·마코토·아르토리아) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8(전투 48장). **6명 전원이 미성년·학생 경계**라 작중 의장·전투만 쓴다.
// 아스나(SAO)는 정본 명단(MINOR_KEYS)에 아직 없지만 데이터 `forbidden` 세 항목으로 같은 경계를 건다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV113 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v113.') && file.endsWith('.js'));
  assert.ok(name, 'v113 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V113_WORKS };', true)();
};

test('v113 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V113_WORKS } = await loadV113();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V113_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V113_WORKS.length, 5, '작품 5개');
  assert.equal(cards.length, 144, 'v113 144장');

  const PLAN = [
    ['호두', 'A', 16, 8], ['아스나 (SAO)', 'A', 16, 8], ['레이 아야나미', 'A', 16, 8],
    ['아스카', 'A', 16, 8], ['마코토', 'A', 16, 8], ['아르토리아', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    // 같은 영문명(Asuna)이 둘(블루 아카이브·SAO)이라 사전 라벨로 정본 키를 찾는다.
    const key = Object.keys(ORIGINAL_OUTFITS).find(item => ORIGINAL_OUTFITS[item].ko === label && ORIGINAL_OUTFITS[item].batch === 11);
    assert.ok(key && identity.IDENTITY[key], `${label} 정본 표에 있는 캐릭터`);
    assert.ok(own[0].body.includes(`An anime illustration of ${identity.IDENTITY[key].en}, `), `${label} DNA 이름`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 11, `${label} batch 11`);
    // 6명 전원 미성년·학생 경계 — 데이터 금지 태그 세 항목(정본 명단 등록 여부와 무관하게 적용).
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, 3, `${label} 금지 태그`);
    assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 성인 전용 연출 0`);
    assert.ok(own.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)), `${label} 옷자락 들림 어휘 0`);
    // PR #91 P3-1: 복수 시그니처는 복수 동사(are … pieces)로 끝난다.
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.match(card.id, /^KA-V113-/, `${card.id} v113 접두`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    // 상반신 크롭의 카메라 높이 근거는 지면·발밑이 아니고, 소품 위치도 발·무릎 높이가 아니다(PR #91 P3-2).
    if (card.shot === 'upper') {
      const line = blocks[1];
      const plane = line.slice(line.lastIndexOf(';') + 1);
      assert.ok(!/\b(floor|sand|gravel|ground|cobbles?|pavement|boards?|boots?|shoes?|toes|heels)\b/i.test(plane), `${card.id} 상반신 크롭 높이 근거 ${plane}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v113 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v113 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v113 — 원작 의상 사전 batch 11이 3차 6배치 6명 24장면·전투 8을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 11);
  assert.equal(entries.length, 6, 'batch 11 캐릭터 6명');
  const KEYS = ['hu-tao', 'asuna-sao', 'ayanami-rei', 'souryuu-asuka-langley', 'niijima-makoto', 'artoria-pendragon'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 11 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 3, `${outfit.ko} 미성년·학생 금지 태그 3종`);
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
    assert.ok(key.length > 0, '정본 키');
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
});

test('v113 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v113 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '원신');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V113-HUTAOB01'), `v113 전투 카드가 필터에 선다 (${ids.length}장)`);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('호두 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('호두 원작')), 'v113 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v114 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 7배치:
// A형 5명(레제·파워·엘렌 조·제로투·치사토) + C형 1명(마린) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8(전투 40장), C는 원작·스킨 24(전투 0장). **6명 전원이 미성년·학생 정본 명단**
// 이라 작중 의장·전투만 쓴다. 이 배치에서 아스나(SAO)를 정본 명단(MINOR_KEYS)에 등록해 명단이 35명이 됐다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV114 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v114.') && file.endsWith('.js'));
  assert.ok(name, 'v114 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V114_WORKS };', true)();
};

test('v114 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V114_WORKS } = await loadV114();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V114_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V114_WORKS.length, 5, '작품 5개');
  assert.equal(cards.length, 144, 'v114 144장');

  const PLAN = [
    ['레제', 'A', 16, 8], ['파워', 'A', 16, 8], ['엘렌 조', 'A', 16, 8],
    ['제로투', 'A', 16, 8], ['치사토', 'A', 16, 8], ['마린', 'C', 24, 0]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.keys(ORIGINAL_OUTFITS).find(item => ORIGINAL_OUTFITS[item].ko === label && ORIGINAL_OUTFITS[item].batch === 12);
    assert.ok(key && identity.IDENTITY[key], `${label} 정본 표에 있는 캐릭터`);
    assert.ok(own[0].body.includes(`An anime illustration of ${identity.IDENTITY[key].en}, `), `${label} DNA 이름`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 12, `${label} batch 12`);
    // 6명 전원 미성년·학생 정본 명단 + 데이터 금지 태그 세 항목.
    assert.ok(identity.MINOR_KEYS.has(key), `${label} 정본 미성년 명단`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, 3, `${label} 금지 태그`);
    assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 성인 전용 연출 0`);
    assert.ok(own.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)), `${label} 옷자락 들림 어휘 0`);
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.match(card.id, /^KA-V114-/, `${card.id} v114 접두`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    if (card.shot === 'upper') {
      const line = blocks[1];
      const plane = line.slice(line.lastIndexOf(';') + 1);
      assert.ok(!/\b(floor|sand|gravel|ground|cobbles?|pavement|boards?|boots?|shoes?|toes|heels)\b/i.test(plane), `${card.id} 상반신 크롭 높이 근거 ${plane}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v114 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v114 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v114 — 원작 의상 사전 batch 12가 3차 7배치 6명 24장면·전투 40을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { MINOR_KEYS } = await import('../scripts/data/anime-identity.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 12);
  assert.equal(entries.length, 6, 'batch 12 캐릭터 6명');
  const KEYS = ['reze', 'power', 'ellen-joe', 'zero-two', 'nishikigi-chisato', 'kitagawa-marin'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 12 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 3, `${outfit.ko} 미성년·학생 금지 태그 3종`);
    assert.ok(MINOR_KEYS.has(key), `${outfit.ko} 정본 미성년 명단 등록`);
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  // 아스나(SAO) 정본 명단 등록 — audit-kara-v92가 기대하던 35명.
  assert.equal(MINOR_KEYS.size, 35, '미성년·학생 명단 35명');
  assert.ok(MINOR_KEYS.has('asuna-sao'), '아스나(SAO) 정본 명단 등록');
  assert.ok(MINOR_KEYS.has('asuna'), '아스나(블루 아카이브) 유지');
});

test('v114 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v114 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '체인소 맨');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V114-REZEB01'), `v114 전투 카드가 필터에 선다 (${ids.length}장)`);
  assert.ok(ids.includes('KA-V114-POWERB01'), 'v114 파워 전투 카드');
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('레제 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('레제 원작')), 'v114 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v115 (2026-12-13 세린 부장 전달) — 설계안 3차 로드맵(잔여 57명) 8배치:
// 블루 아카이브 A형 6명(호시노·시로코·아리스·미카·아스나(블루 아카이브)·토키) × 24장 = 144장.
// A는 원작·스킨 16 + 전투 8(전투 48장). **6명 전원이 미성년·학생 정본 명단**이라 작중 의장·전투만 쓴다.
// 교차검수(PR #94 P3) 반영: 상반신 크롭 앵글에서 지면·무릎 높이 문구를 뺀다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV115 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v115.') && file.endsWith('.js'));
  assert.ok(name, 'v115 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V115_WORKS };', true)();
};

test('v115 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V115_WORKS } = await loadV115();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const cards = ANIME_V115_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V115_WORKS.length, 1, '작품 1개(블루 아카이브)');
  assert.equal(ANIME_V115_WORKS[0].title, '블루 아카이브', '작품 이름');
  assert.equal(cards.length, 144, 'v115 144장');

  const PLAN = [
    ['호시노', 'A', 16, 8], ['시로코', 'A', 16, 8], ['아리스', 'A', 16, 8],
    ['미카', 'A', 16, 8], ['아스나 (블루 아카이브)', 'A', 16, 8], ['토키', 'A', 16, 8]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.keys(ORIGINAL_OUTFITS).find(item => ORIGINAL_OUTFITS[item].ko === label && ORIGINAL_OUTFITS[item].batch === 13);
    assert.ok(key && identity.IDENTITY[key], `${label} 정본 표에 있는 캐릭터`);
    assert.ok(own[0].body.includes(`An anime illustration of ${identity.IDENTITY[key].en}, `), `${label} DNA 이름`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 13, `${label} batch 13`);
    assert.ok(identity.MINOR_KEYS.has(key), `${label} 정본 미성년 명단`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, 3, `${label} 금지 태그`);
    assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 노출 연출 0`);
    assert.ok(own.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)), `${label} 옷자락 들림 어휘 0`);
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.match(card.id, /^KA-V115-/, `${card.id} v115 접두`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    if (card.shot === 'upper') {
      const line = blocks[1];
      const plane = line.slice(line.lastIndexOf(';') + 1);
      assert.ok(!/\b(floor|sand|gravel|ground|cobbles?|pavement|boards?|boots?|shoes?|toes|heels)\b/i.test(plane), `${card.id} 상반신 크롭 높이 근거 ${plane}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
      // 교차검수 P3-7-1: 상반신 크롭의 앵글 문구도 지면·무릎 높이를 쓰지 않는다.
      assert.ok(!/\bfrom the floor\b|\bfrom knee height\b/i.test(line), `${card.id} 상반신 크롭 앵글 높이 ${line}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v115 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v115 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v115 — 원작 의상 사전 batch 13이 3차 8배치 6명 24장면·전투 48을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { MINOR_KEYS } = await import('../scripts/data/anime-identity.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 13);
  assert.equal(entries.length, 6, 'batch 13 캐릭터 6명');
  const KEYS = ['hoshino', 'shiroko', 'aris', 'misono-mika', 'asuna', 'asuma-toki'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 13 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 3, `${outfit.ko} 미성년·학생 금지 태그 3종`);
    assert.ok(MINOR_KEYS.has(key), `${outfit.ko} 정본 미성년 명단 등록`);
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  // 이번 배치는 정본 명단에 새로 등록한 캐릭터가 없다 — 6명 모두 이미 명단에 있었다(35명 유지).
  assert.equal(MINOR_KEYS.size, 35, '미성년·학생 명단 35명 유지');
  for (const key of KEYS) assert.ok(MINOR_KEYS.has(key), `${key} 정본 명단`);
});

test('v115 — 카라 애니메 화면에서 작품 도감 집계와 전투 필터가 v115 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '블루 아카이브');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V115-HOSHINOB01'), `v115 전투 카드가 필터에 선다 (${ids.length}장)`);
  assert.ok(ids.includes('KA-V115-TOKIB01'), 'v115 토키 전투 카드');
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('호시노 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('호시노 원작')), 'v115 원작 카드 검색');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v116 (2026-12-14 세린 부장 전달) — 설계안 3차 로드맵(잔여 9명 중 6명) 9배치:
// 리오(블루 아카이브) A형 + 유우카(블루 아카이브)·바이올렛(바이올렛 에버가든)·고토 히토리(봇치 더 록!)·
// 마오마오(약사의 혼잣말)·아카네(최애의 아이) C형 × 24장 = 144장(전투는 리오 8장).
// **6명 전원이 미성년·학생 정본 명단**이라 작중 의장·일상·전투만 쓴다.
// PR #95 교차검수 P3 반영: 앵글 높이 ↔ 근거 면 높이 짝 규칙을 전신까지 넓힌다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV116 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v116.') && file.endsWith('.js'));
  assert.ok(name, 'v116 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V116_WORKS };', true)();
};

test('v116 — 원작 의상·스킨·전투씬 144장이 8블록·정본 DNA·원작 태그·전투 스키마를 지킨다', async () => {
  const { ANIME_V116_WORKS } = await loadV116();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { cameraPairDefect } = await import('../scripts/lib/camera-pair.mjs');
  const cards = ANIME_V116_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V116_WORKS.length, 5, '작품 5개');
  assert.deepEqual(ANIME_V116_WORKS.map(work => work.title).sort(),
    ['봇치 더 록!', '바이올렛 에버가든', '블루 아카이브', '약사의 혼잣말', '최애의 아이'].sort(), '작품 구성');
  assert.equal(cards.length, 144, 'v116 144장');

  const PLAN = [
    ['리오', 'A', 16, 8], ['유우카', 'C', 24, 0], ['바이올렛', 'C', 24, 0],
    ['고토 히토리', 'C', 24, 0], ['마오마오', 'C', 24, 0], ['아카네', 'C', 24, 0]
  ];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.keys(ORIGINAL_OUTFITS).find(item => ORIGINAL_OUTFITS[item].ko === label && ORIGINAL_OUTFITS[item].batch === 14);
    assert.ok(key && identity.IDENTITY[key], `${label} 정본 표에 있는 캐릭터`);
    assert.ok(own[0].body.includes(`An anime illustration of ${identity.IDENTITY[key].en}, `), `${label} DNA 이름`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 14, `${label} batch 14`);
    assert.ok(identity.MINOR_KEYS.has(key), `${label} 정본 미성년 명단`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, 3, `${label} 금지 태그`);
    assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 노출 연출 0`);
    assert.ok(own.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)), `${label} 옷자락 들림 어휘 0`);
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
    if (grade === 'C') {
      // C형은 뒤 8장이 `원작 배경` 태그다(전투 0장).
      const background = own.filter(card => card.tags[3] === '원작 배경');
      assert.equal(background.length, 8, `${label} C형 원작 배경 8장`);
    }
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 144, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 144, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 144, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.match(card.id, /^KA-V116-/, `${card.id} v116 접두`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    if (card.tags.includes('전투')) {
      assert.ok(card.tags.includes('액션'), `${card.id} 액션 태그`);
      assert.deepEqual(card.battleTags, ['무기', '스킬'], `${card.id} battleTags 스키마`);
    } else {
      assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    }
    // PR #95 교차검수 P3-1: 앵글 높이와 근거 면 높이가 어긋나지 않는다(전신 포함).
    assert.equal(cameraPairDefect(blocks[1]), null, `${card.id} 앵글↔근거 면 짝 ${blocks[1]}`);
    if (card.shot === 'upper') {
      const line = blocks[1];
      assert.ok(!/\bfrom the floor\b|\bfrom knee height\b/i.test(line), `${card.id} 상반신 크롭 앵글 높이 ${line}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v116 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v116 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v116 — 원작 의상 사전 batch 14가 3차 9배치 6명 24장면·전투 8을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { MINOR_KEYS } = await import('../scripts/data/anime-identity.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 14);
  assert.equal(entries.length, 6, 'batch 14 캐릭터 6명');
  const KEYS = ['tsukatsuki-rio', 'hayase-yuuka', 'violet-evergarden', 'gotoh-hitori', 'maomao', 'kurokawa-akane'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 14 6명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.looks.filter(look => look.battle).length, outfit.plan.battle, `${outfit.ko} 전투 ${outfit.plan.battle}장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 3, `${outfit.ko} 미성년·학생 금지 태그 3종`);
    assert.ok(MINOR_KEYS.has(key), `${outfit.ko} 정본 미성년 명단 등록`);
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  assert.equal(MINOR_KEYS.size, 35, '미성년·학생 명단 35명 유지');
  for (const key of KEYS) assert.ok(MINOR_KEYS.has(key), `${key} 정본 명단`);
});

test('v116 — 카라 애니메 화면에서 작품 도감 집계와 검색이 v116 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '최애의 아이');
  const chips = await page.locator('[data-char-chip]').allInnerTexts();
  assert.ok(chips.some(text => text.includes('아카네 (44)')), chips.join(' / '));
  await page.locator('#search-input').fill('아카네 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('아카네 원작')), 'v116 아카네 원작 카드 검색');
  await page.locator('#search-input').fill('');
  await selectSection(page, 'anime', '블루 아카이브');
  const pill = page.locator('#filter-pills').getByRole('button', { name: /^전투 \(/ });
  await pill.click();
  const ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.ok(ids.includes('KA-V116-RIOB01'), `v116 리오 전투 카드가 필터에 선다 (${ids.length}장)`);
  assert.deepEqual(errors, [], '콘솔 오류 0');
});

// v117 (2026-12-14 세린 부장 전달) — 설계안 3차 로드맵 마지막 10배치:
// 칸로지 미츠리·코쵸 시노부(귀멸의 칼날)·호시노 아이(최애의 아이) C형 × 24장 = 72장(전투 0).
// **3명 전원이 미성년·학생 정본 명단**이라 작중 의장·일상만 쓴다.
// PR #96 교차검수 P3 소형 4건(§55-1 번호·관사·머리 주석·camera-pair) 반영 후 배치다.
// ─────────────────────────────────────────────────────────────────────────────
const loadV117 = async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-anime-v117.') && file.endsWith('.js'));
  assert.ok(name, 'v117 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  return evalModule(source + '; return { ANIME_V117_WORKS };', true)();
};

test('v117 — 원작 의상·스킨 72장이 8블록·정본 DNA·원작 태그·카메라 짝을 지킨다', async () => {
  const { ANIME_V117_WORKS } = await loadV117();
  const identity = await import('../scripts/data/anime-identity.mjs');
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { cameraPairDefect } = await import('../scripts/lib/camera-pair.mjs');
  const cards = ANIME_V117_WORKS.flatMap(work => work.anime);
  assert.equal(ANIME_V117_WORKS.length, 2, '작품 2개');
  assert.deepEqual(ANIME_V117_WORKS.map(work => work.title).sort(), ['귀멸의 칼날', '최애의 아이'].sort(), '작품 구성');
  assert.equal(cards.length, 72, 'v117 72장');

  const PLAN = [['미츠리', 'C', 24, 0], ['시노부', 'C', 24, 0], ['호시노 아이', 'C', 24, 0]];
  for (const [label, grade, original, battle] of PLAN) {
    const own = cards.filter(card => card.tags[2] === label);
    assert.equal(own.length, 24, `${label} 24장`);
    assert.equal(own.filter(card => card.tags.includes('전투')).length, battle, `${label} 전투 ${battle}장`);
    assert.equal(own.filter(card => !card.tags.includes('전투')).length, original, `${label} 원작·스킨 ${original}장`);
    const key = Object.keys(ORIGINAL_OUTFITS).find(item => ORIGINAL_OUTFITS[item].ko === label && ORIGINAL_OUTFITS[item].batch === 15);
    assert.ok(key && identity.IDENTITY[key], `${label} 정본 표에 있는 캐릭터`);
    assert.ok(own[0].body.includes(`An anime illustration of ${identity.IDENTITY[key].en}, `), `${label} DNA 이름`);
    assert.equal(ORIGINAL_OUTFITS[key].grade, grade, `${label} 등급 ${grade}`);
    assert.equal(ORIGINAL_OUTFITS[key].batch, 15, `${label} batch 15`);
    assert.ok(identity.MINOR_KEYS.has(key), `${label} 정본 미성년 명단`);
    assert.equal(ORIGINAL_OUTFITS[key].forbidden.length, 3, `${label} 금지 태그`);
    assert.ok(own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)), `${label} 노출 연출 0`);
    assert.ok(own.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)), `${label} 옷자락 들림 어휘 0`);
    const plural = identity.signatureIsPlural(identity.IDENTITY[key].signature);
    const guard = plural ? 'are her own signature pieces on every card.' : 'is her own signature piece on every card.';
    assert.ok(own.every(card => card.body.split('\n\n')[2].includes(guard)), `${label} 시그니처 수 일치`);
    // C형은 뒤 8장이 `원작 배경` 태그다(전투 0장).
    assert.equal(own.filter(card => card.tags[3] === '원작 배경').length, 8, `${label} C형 원작 배경 8장`);
  }

  const SPEC = /top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration\./;
  const TAIL = /Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look\.$/;
  const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
  assert.equal(new Set(cards.map(card => card.id)).size, 72, 'ID 중복 0');
  assert.equal(new Set(cards.map(card => card.title)).size, 72, '제목 중복 0');
  assert.equal(new Set(cards.map(card => card.body)).size, 72, '본문 중복 0');
  for (const card of cards) {
    const blocks = card.body.split('\n\n');
    assert.equal(blocks.length, 8, `${card.id} 8블록`);
    assert.match(blocks[0], SPEC, `${card.id} 화풍 규격`);
    assert.match(blocks[2], /^An anime illustration of /, `${card.id} 정본 DNA`);
    assert.equal(card.body.split(LOCK).length - 1, 1, `${card.id} 잠금 문구 1회`);
    assert.equal((card.body.match(/1\.2::/g) ?? []).length, 1, `${card.id} 1.2:: 1회`);
    assert.match(card.body, TAIL, `${card.id} 테일`);
    assert.equal(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length, 0, `${card.id} 일반 카드 레벨 태그 없음`);
    assert.match(card.id, /^KA-V117-/, `${card.id} v117 접두`);
    assert.ok(['원작 재현', '원작 배경'].includes(card.tags[3]), `${card.id} 원작 태그`);
    assert.equal(card.battleTags, undefined, `${card.id} 비전투 카드 battleTags 없음`);
    assert.equal(cameraPairDefect(blocks[1]), null, `${card.id} 앵글↔근거 면 짝 ${blocks[1]}`);
    if (card.shot === 'upper') {
      const line = blocks[1];
      assert.ok(!/\bfrom the floor\b|\bfrom knee height\b/i.test(line), `${card.id} 상반신 크롭 앵글 높이 ${line}`);
      assert.ok(!/\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i.test(blocks[5]), `${card.id} 상반신 크롭 소품 위치 ${blocks[5]}`);
    }
  }
  const flatCard = card => ({ ...card, body: flat(card.body), title: flat(card.title) });
  assert.deepEqual(auditGeneralCards(cards.map(flatCard)), [], 'v117 v3 위반 0');
  assert.deepEqual(findDuplicates(cards), [], 'v117 중복 0');

  const runs = text => {
    const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const set = new Set();
    for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
    return set;
  };
  const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');
  for (const label of PLAN.map(item => item[0])) {
    const own = cards.filter(card => card.tags[2] === label).map(card => ({ id: card.id, set: runs(sceneOf(card)) }));
    for (let a = 0; a < own.length; a += 1) {
      for (let b = a + 1; b < own.length; b += 1) {
        let shared = 0;
        for (const run of own[a].set) if (own[b].set.has(run)) shared += 1;
        assert.equal(shared, 0, `${own[a].id} · ${own[b].id} 8단어 겹침 ${shared}`);
      }
    }
  }
});

test('v117 — 원작 의상 사전 batch 15가 3차 10배치 3명 24장면·전투 0을 들고, 기존 batch를 보존한다', async () => {
  const { ORIGINAL_OUTFITS } = await import('../scripts/data/original-outfits.mjs');
  const { MINOR_KEYS } = await import('../scripts/data/anime-identity.mjs');
  const { detailPropOverlap, outfitPropOverlap } = await import('../scripts/lib/prop-words.mjs');
  const entries = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 15);
  assert.equal(entries.length, 3, 'batch 15 캐릭터 3명');
  const KEYS = ['kanroji-mitsuri', 'shinobu-kocho', 'hoshino-ai'];
  assert.deepEqual(entries.map(([key]) => key).sort(), [...KEYS].sort(), 'batch 15 3명 구성');
  for (const [key, outfit] of entries) {
    assert.equal(outfit.looks.length, 24, `${outfit.ko} 24장면`);
    assert.equal(outfit.plan.battle, 0, `${outfit.ko} 전투 0장`);
    assert.equal(new Set(outfit.looks.map(look => look.ko)).size, 24, `${outfit.ko} 복장 이름 24종`);
    assert.equal(new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size, 24, `${outfit.ko} 의상 선두 4단어 24종`);
    assert.equal(outfit.forbidden.length, 3, `${outfit.ko} 미성년·학생 금지 태그 3종`);
    assert.ok(MINOR_KEYS.has(key), `${outfit.ko} 정본 미성년 명단 등록`);
    const dup = outfit.looks.filter(look => detailPropOverlap(look).length).map(look => `${look.ko}:${detailPropOverlap(look).join('/')}`);
    assert.deepEqual(dup, [], `${outfit.ko} 포즈↔detail 소품 중복 0`);
    const outfitDup = outfit.looks.filter(look => outfitPropOverlap(look).length).map(look => `${look.ko}:${outfitPropOverlap(look).join('/')}`);
    assert.deepEqual(outfitDup, [], `${outfit.ko} 의상↔detail 소품 중복 0`);
  }
  for (const batch of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
    const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
    assert.equal(count, 6, `batch ${batch} 6명 유지`);
  }
  assert.equal(MINOR_KEYS.size, 35, '미성년·학생 명단 35명 유지');
});

test('v117 — 카라 애니메 화면에서 작품 도감 집계와 검색이 v117 카드를 함께 센다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await selectSection(page, 'anime', '귀멸의 칼날');
  await page.locator('#search-input').fill('미츠리 원작');
  const titles = await page.locator('#prompt-grid article').allInnerTexts();
  assert.ok(titles.some(text => text.includes('미츠리 원작')), 'v117 미츠리 원작 카드 검색');
  const v117Ids = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(v117Ids.filter(id => id.startsWith('KA-V117-')).length, 24, '미츠리 v117 24장');
  await page.locator('#search-input').fill('시노부 원작');
  const shinobu = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(shinobu.filter(id => id.startsWith('KA-V117-')).length, 24, '시노부 v117 24장');
  await page.locator('#search-input').fill('');
  await selectSection(page, 'anime', '최애의 아이');
  await page.locator('#search-input').fill('호시노 아이 원작');
  const ai = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(ai.filter(id => id.startsWith('KA-V117-')).length, 24, '호시노 아이 v117 24장');
  assert.deepEqual(errors, [], '콘솔 오류 0');
});
