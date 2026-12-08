import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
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
// 일반(전연령) 카드 꼬리에는 목선 가드가 붙는다(v3 최종 재점검). 꼬리 검사기는 이를 선택적으로 허용한다.
const NECK = 'Modest neckline with the chest fully covered, no visible cleavage.';
const escapeRe = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const neckTail = re => {
  const src = re.source.replace(/\$$/, '');
  const suffix = /\\\.$/.test(src) ? `(?: ${escapeRe(NECK)})?$` : `(?:\\. ${escapeRe(NECK)})?$`;
  return new RegExp(src + suffix, re.flags);
};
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

// 2026-12-08: 세린 전용 카탈로그 파일을 없애고 853장을 성인 카탈로그에 그대로 합쳤다.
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
    sera: 'semi-realistic anime fashion editorial of an early 20s cool chic adult woman with long straight pale platinum-blonde hair reaching mid-back, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist',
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
    './styles.hash.css', './prompts.hash.js', './prompts-adult.hash.js', './prompts-wallpaper.hash.js', './prompts-upload.hash.js', './app.hash.js'
  ]);
  assert.equal(await page.locator('#prompt-grid').evaluate(el => getComputedStyle(el).display), 'grid');
  assert.equal(await page.locator('#add-prompt-modal').isVisible(), false);
  assert.equal(await page.locator('#prompt-grid article').count(), 170);
  assert.equal(await page.locator('[data-convert-toggle]').count(), 0);
  assert.match(await card(page, 'N01').locator('.prompt-box').innerText(), /^NijiSIS, masterpiece, very aesthetic, .*shoulder-length to collarbone-length/);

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
    const prompt = await card(page, id).locator('.prompt-box').innerText();
    assert.match(prompt, /^NijiSIS,/);
    assert.match(prompt, camera);
  }
  await page.locator('#filter-pills').getByRole('button', { name: '하이앵글', exact: true }).click();
  assert.match(await card(page, 'RIN33').locator('.prompt-box').innerText(), /wall-mounted rack of wrenches.*above her eye line and tilted gently down.*below both black lace-up boots/);
  assert.match(await card(page, 'RIN31').locator('.prompt-box').innerText(), /above her eye line and tilted gently down.*open top of the workbench.*both black lace-up boots planted on the floor/);
  await page.locator('#filter-pills').getByRole('button', { name: '로우앵글', exact: true }).click();
  assert.match(await card(page, 'RIN32').locator('.prompt-box').innerText(), /underside of a steel beam/);

  await selectSection(page, 'semireal', /SERA \(반실사/);
  await page.locator('#filter-pills').getByRole('button', { name: '전신', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 82);
  for (const [id, framing] of [
    ['N01', /on a raised step, above her eye line and tilted gently down.*level band behind her shoulders.*below both heels/],
    ['C14', /looks gently up from one side.*underside of the nearest concrete beam.*beneath both boots/],
    ['N17', /above her seated eye line and tilts gently down.*bench's front edge and the floor beneath both heels/]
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
    '공각기동대', '약사의 혼잣말', '카우보이 비밥', '주술회전', '명일방주', '소드 아트 온라인', '페르소나 5', '파이널 판타지 VII', '명조: 워더링 웨이브', '이 멋진 세계에 축복을!', '원펀맨'
  ];

  // 시네마틱 반실사는 비워둔 상태 검증
  await selectSection(page, 'cinematic', /^Others/);
  const picker = page.getByRole('group', { name: '작품', exact: true });
  assert.deepEqual(await picker.getByRole('button').allTextContents(), ['Others']);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  assert.equal(await page.locator('#prompt-grid article').count(), 0);

  // 애니 일러스트 (Anima) 전체 28개 작품 + Others 13컷 검증
  const animeSignature = /^masterpiece, best quality, very aesthetic, 1girl, solo,.*top-tier 2D anime illustration/;
  const k2Signature = /^anime illustration of .+\. -3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature(?:, -[a-z0-9 ]+)*$/;
  await selectSection(page, 'anime', /^Others/);
  assert.deepEqual(await picker.getByRole('button').allTextContents(), ['Others', ...allTargetTitles]);
  assert.equal(await page.locator('#active-section-title').innerText(), 'Others');
  const animeOtherIds = ['ANIME01', 'ANIME02', 'ANIME03', 'ANIME04', 'ANIME05', 'ANIME06', 'ANIME07', 'ANIME08', 'ANIME09', 'ANIME10', 'ANIME11', 'ANIME12', 'ANIME13'];
  assert.equal(await page.locator('#prompt-grid article').count(), animeOtherIds.length);
  for (const id of animeOtherIds) {
    const prompt = await card(page, id).locator('.prompt-box').innerText();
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
      body: node.querySelector('.prompt-box p').textContent
    })));
    const bodies = cards.map(item => item.body);
    const expectedCount = { FRIEREN: 22, REZE: 37, ELLEN: 31, FIREFLY: 49 }[character] ?? 10;
    assert.equal(bodies.length, expectedCount);
    assert.equal(new Set(bodies).size, expectedCount);
    for (const { id, body } of cards) {
      if (id.startsWith('K2-')) assert.match(body, k2Signature, id);
      else assert.match(body, animeSignature, id);
    }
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
  assert.match(recipe, /krea2_anime_tuned_turbo_fp8_scaled\.safetensors/);
  assert.match(recipe, /qwen3vl_4b_fp8_scaled\.safetensors/);
  assert.match(recipe, /qwen_image_vae\.safetensors/);
  assert.match(recipe, /fixed shift 1\.15/);
  assert.match(recipe, /8 steps · CFG 1\.0 · euler \/ simple/);
  assert.match(recipe, /anime illustration of/);
  assert.match(recipe, /화질미감강화_마스터피스 \(0\.5\)/);
  assert.match(recipe, /감성색감_멜랑콜리 \(0\.3\)/);
  assert.match(recipe, /마스터피스 0\.5 단독/);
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

  const positive = await firstCard.locator('.prompt-box').innerText();
  await firstCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, positive);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'TXT 저장' }).click()
  ]);
  const exported = await readFile(await download.path(), 'utf8');
  assert.match(exported, /^# 애니메 \(Krea 2 Anime-tuned\) - 붕괴: 스타레일 \(49개\)/);
  assert.ok(!exported.includes('## 네거티브 프롬프트'));
  assert.ok(exported.includes(positive));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.match(await page.locator('#mobile-active-label').innerText(), /애니메 \(Krea 2 Anime-tuned\) · 붕괴: 스타레일/);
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
    ['원펀맨', '후부키', 'K2-FUBUKI01', /Fubuki from One Punch Man/],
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
      const body = await card(page, id).locator('.prompt-box').innerText();
      assert.match(body, k2Signature, id);
      assert.match(body, dna, id);
      assert.doesNotMatch(body, /^masterpiece|NijiSIS|top-tier 2D anime illustration/, id);
      assert.match(await card(page, id).innerText(), /애니메그림/);
      await card(page, id).getByRole('button', { name: '복사', exact: true }).click();
      await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
      await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
    }
  };

  await checkBatch(batch.slice(0, 5));

  await page.locator('#adult-toggle').click();
  await checkBatch(batch.slice(5));
  assert.equal(await page.locator('#actor-picker').getByRole('button', { name: '원펀맨', exact: true }).count(), 1, '세린 후부키 성인 카드로 원펀맨 작품이 성인 모드에 생긴다');
  await page.locator('#adult-toggle').click();
  await checkBatch(batch.slice(0, 1));
});

test('카라2-애니메 협업 TASK-03 성인 10장이 X01 뒤에 붙고 태그·필터·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-adult 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_WORK_CATALOG } = new Function(source + '; return { ADULT_WORK_CATALOG };')();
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
  assert.equal(ADULT_WORK_CATALOG.length, 18, '성인 작품은 17개 + 원펀맨 = 18개');
  assert.equal(allWorkIds.length, 525, '성인 작품 카드는 기존 343장 + 애니메 182장(14 캐릭터 × 13) = 525장');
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
      assert.doesNotMatch(cardData.body, /^masterpiece|NijiSIS|top-tier 2D anime illustration/, cardData.id);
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
      const body = await card(page, id).locator('.prompt-box').innerText();
      assert.match(await card(page, id).innerText(), new RegExp(kind), `${id} 태그 표시`);
      assert.match(await card(page, id).innerText(), /애니메그림/, id);
      await card(page, id).getByRole('button', { name: '복사', exact: true }).click();
      await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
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
  assert.equal(await cards.count(), 65);
  assert.equal(await page.locator('#active-style-badge').innerText(), '반실사 (다크니스)');
  assert.match(await page.locator('#recipe-title').innerText(), /Krea 2 다크니스/);
  assert.equal(await page.locator('#recipe-enhance-badge').isVisible(), false);
  const bodies = await cards.locator('.prompt-box p').allTextContents();
  for (const body of bodies.filter(text => !text.startsWith('NijiSIS'))) {
    assert.match(body, /^masterpiece, very aesthetic, semi-realistic anime fashion illustration\. Sena is a 24-year-old.*gold sunburst hair clip/);
  }
  assert.equal(bodies.filter(text => text.startsWith('NijiSIS')).length, 10);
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
  assert.match(await readFile(await download.path(), 'utf8'), /^# 반실사 \(다크니스\) - sena \(65개\)/);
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
  assert.equal(adultIds.length, 181);
  assert(adultIds.every(id => /^(SA\d{2}|SERA-X\d{2}|SR-SE\d{2})$/.test(id)));
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'anime', 'colorline', 'rofan', 'upload']
  );
  const adultBody = await card(page, 'SA45').locator('.prompt-box').innerText();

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

test('성인 카탈로그에 합류한 853장은 화풍별 234·224·182·150·63장이며 형식·금지어·태그·중복 규칙을 지킨다', async () => {
  const files = await readdir(dist);
  assert.equal(files.some(file => file.startsWith('prompts-serin.')), false, '세린 전용 번들은 더 이상 배포하지 않는다');
  const name = files.find(file => file.startsWith('prompts-adult.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-adult 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG } = new Function(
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
  const counts = { semireal: 234, prettyline: 224, anime: 182, colorline: 150, rofan: 63 };
  const groupCounts = {
    semireal: { sera: 77, rin: 80, sena: 77 },
    prettyline: { noa: 85, vera: 81, kira: 58 },
    colorline: { hayun: 77, dain: 73 },
    rofan: { eve: 31, noel: 32 }
  };
  assert.equal(Object.hasOwn(SR_PROMPT_CATALOG, 'lineart'), false, '카라선화는 일반 모드 일상 전용');
  assert.equal(Object.hasOwn(SR_PROMPT_CATALOG.colorline, 'makima'), false, '기성 애니 캐릭터는 색연필선화에 없다');
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.prettyline).sort(), ['kira', 'noa', 'vera'], '예쁜선화는 노아·베라·키라');
  assert.equal(Object.keys(SR_PROMPT_CATALOG.anime).length, 14, '애니메는 성인 캐릭터 14명');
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
  assert.equal(cards.length, 853);
  assert.equal(new Set(cards.map(card => card.id)).size, 853);
  assert.equal(new Set(cards.map(card => card.body)).size, 853);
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
  const actMinimums = { semireal: 100, prettyline: 100, anime: 85, colorline: 100 };
  for (const [style, minimum] of Object.entries(actMinimums)) {
    const act = cards.filter(card => card.style === style && card.tags.includes('행위묘사')).length;
    assert.ok(act >= minimum, `${style} 행위묘사 ${act}장 (${minimum}장 이상)`);
  }
  assert.equal(cards.filter(card => card.style === 'anime' && card.tags.includes('행위묘사')).length, 91, '애니메 행위묘사 91장');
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
    'acheron', 'evelyn', 'fubuki', 'jane', 'kafka', 'makima', 'misato',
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
  assert.equal(await page.locator('#prompt-grid article').count(), 181, '성인 세라 = 기존 104 + 세린 77');
  assert.deepEqual(
    await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value)),
    ['semireal', 'lineart', 'prettyline', 'anime', 'colorline', 'rofan', 'upload'],
    '성인 모드에 색연필선화·로판웹툰체가 통합된다'
  );
  assert.deepEqual(
    await page.locator('#actor-picker button').allInnerTexts(),
    ['SERA (반실사 MAIN OC)', 'RIN (린)', 'SENA (세나)', 'Others (반실사)']
  );

  for (const [name, count] of [[/SERA/, 181], [/린/, 132], [/세나/, 127]]) {
    await page.locator('#actor-picker').getByRole('button', { name }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), count, `${name} 성인 통합`);
  }
  await page.locator('#actor-picker').getByRole('button', { name: /SERA/ }).click();

  // 세린 성인 카드는 성인 모드에서 바로 보이고 그대로 복사된다.
  await page.locator('#search-input').fill('SR-SE01');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const first = page.locator('#prompt-grid article').first();
  const body = await first.locator('.prompt-box').innerText();
  assert.match(body, /^NijiSIS, masterpiece, very aesthetic, semi-realistic anime/);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
  await page.locator('#clear-search-btn').click();

  // 색연필선화·로판웹툰체 성인 카드
  await page.locator('#style-picker button[value="colorline"]').click();
  assert.deepEqual(await page.locator('#actor-picker button').allInnerTexts(), ['다인 (DAIN)', '하윤 (HAYUN)']);
  await page.locator('#actor-picker').getByRole('button', { name: /다인/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 73);
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 77);

  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 31);
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 32);

  // 애니메 성인 작품에도 세린 13컷이 같은 작품으로 합쳐진다.
  await page.locator('#style-picker button[value="anime"]').click();
  const works = await page.locator('#actor-picker button').allInnerTexts();
  assert.equal(works.length, 18, '기존 17작품 + 원펀맨');
  assert.ok(works.includes('원펀맨'));
  await page.locator('#actor-picker').getByRole('button', { name: '체인소 맨' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 53, '기존 27 + 세린 마키마·레제 26');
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
  assert.equal(await page.locator('#prompt-grid article').count(), 77);
  const colorIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(new Set(colorIds).size, 77);
  assert.ok(colorIds.every(id => id.startsWith('SR-CL')));
  const colorBodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts();
  assert.ok(colorBodies.every(body => /^Colorful Line Art, /.test(body)));
  const colorRecipe = await page.locator('#recipe-grid').innerText();
  assert.ok(colorRecipe.includes('Colorful_Line_Art_Krea2'));
  assert.ok(colorRecipe.includes('0.00 ~ 0.30'));
  assert.ok(colorRecipe.includes('0.80 ~ 1.00'));
  assert.match(colorRecipe, /Clip Skip 2/);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const firstColor = page.locator('#prompt-grid article').first();
  const firstColorBody = await firstColor.locator('.prompt-box').innerText();
  await firstColor.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, firstColorBody);

  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#active-style-badge').innerText(), '로판웹툰체');
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#prompt-grid article').count(), 31);
  const rofanIds = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.equal(new Set(rofanIds).size, 31);
  assert.ok(rofanIds.every(id => id.startsWith('SR-RF')));
  const rofanBodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts();
  assert.ok(rofanBodies.every(body => /^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /.test(body)));
  const rofanRecipe = await page.locator('#recipe-grid').innerText();
  assert.ok(rofanRecipe.includes('irt_5433 style Krea2 v1 EP8'));
  assert.ok(rofanRecipe.includes('0.8 ~ 1.0'));
  assert.ok(rofanRecipe.includes('Shift 6.0'));
  assert.ok(rofanRecipe.includes('@irt_5433, irt_5433 style'));
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const firstRofan = page.locator('#prompt-grid article').first();
  const firstRofanBody = await firstRofan.locator('.prompt-box').innerText();
  await firstRofan.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, firstRofanBody);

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
  assert.match(exported, /^# 색연필선화 - hayun \(77개\)/);
  assert.ok(exported.includes('### [SR-CL01]'));
  assert.ok(!exported.includes('## 네거티브 프롬프트'));

  await page.reload();
  assert.equal(await page.locator('#style-picker button[value="colorline"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 77);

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
    return new Function(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const header = /^@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, /;
  const tail = /, soft rofan manhwa rendering with warm gradient tones, clean expressive linework(?:\. Modest neckline with the chest fully covered, no visible cleavage\.)?$/;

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
  const generalBody = await generalFirst.locator('.prompt-box').innerText();
  await generalFirst.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);

  // 성인 모드: 로판 63장이 세린 카드와 함께 보이고 SR-RF60도 바로 찾는다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '노엘 (NOEL)');
  assert.equal(await page.locator('#prompt-grid article').count(), 32);
  await page.locator('#search-input').fill('SR-RF60');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultLast = page.locator('#prompt-grid article').first();
  const adultLastBody = await adultLast.locator('.prompt-box').innerText();
  await adultLast.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultLastBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-05 예쁜선화 10장이 일반 5장·세린 224장으로 통합되고 태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes(
    'Framed from her waist up at a long indoor archery range'
  ));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);
  await page.locator('#clear-search-btn').click();

  // 성인 모드: 예쁜선화 베라에 세린 카드가 통합되고 SR-PV86도 바로 찾는다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="prettyline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /베라/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '베라 (VERA)');
  assert.equal(await page.locator('#prompt-grid article').count(), 133);
  await page.locator('#search-input').fill('SR-PV86');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('clinging across her chest'));
  assert.ok(!adultBody.includes('hangs from her hips'));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-06 색연필선화 20장이 일반 35장·세린 150장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  assert.equal(Object.values(PROMPT_CATALOG.colorline).flat().length, 35, '일반 색연필 35장');
  const generalCards = [...generalDain.slice(-6), ...generalHayun];
  for (const item of generalCards) {
    const who = item.tags.includes('HAYUN') ? 'hayun' : 'dain';
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.ok(item.body.includes(lock) && item.body.includes(tail), `${item.id} 테일·잠금 문구`);
    assert.ok(item.body.includes(who === 'hayun' ? 'coral-orange' : 'slate-blue'), `${item.id} 포인트 컬러`);
    assert.ok(item.body.includes(SR_DNA.colorline[who]), `${item.id} DNA`);
    assert.equal(item.body.split('loose colored pencil contour lines').length - 1, 1, `${item.id} 테일 1회`);
    assert.equal(item.body.split(lock).length - 1, 1, `${item.id} 잠금 문구 1회`);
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
    assert.match(byId[id].body, /narrow white adhesive bandage strip/, `${id} 반창고 한 줄`);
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
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes('A close view across an optician'));
  assert.ok(generalBody.includes(lock));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);

  // 성인 모드: 색연필선화 다인 73 · 하윤 77이 통합되고 신규 카드가 복사된다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="colorline"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /다인/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '다인 (DAIN)');
  assert.equal(await page.locator('#prompt-grid article').count(), 73);
  await page.locator('#actor-picker').getByRole('button', { name: /하윤/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 77);
  await page.locator('#search-input').fill('SR-CL206');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('narrow white adhesive bandage strip set straight across her bust'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-07 반실사 20장이 일반 412장·세린 234장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
    assert.equal(item.body.split(lock).length - 1, 1, `${item.id} 잠금 문구 1회`);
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
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 853, '세린 총 853장');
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
  for (const id of ['SR-SN78', 'SR-SN79', 'SR-SR79']) assert.match(byId[id].body, /narrow white adhesive bandage strip/, `${id} 반창고 한 줄`);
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
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes(lock));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);
  await selectSection(page, 'semireal', 'RIN (린)');
  assert.equal(await page.locator('#prompt-grid article').count(), 67);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-8, -2), generalRin);

  // 성인 모드: 반실사 세나 127 · 린 132 끝에 세린 카드가 붙고 복사된다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="semireal"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /SENA \(세나\)/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 127);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), adultSena);
  await page.locator('#actor-picker').getByRole('button', { name: /RIN \(린\)/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 132);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), adultRin);
  await page.locator('#search-input').fill('SR-SR78');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('satin bra covering her bust'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-08 카라선화 20장이 일반 634장·성인 lineart 321장으로 통합되고 가림·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { ADULT_PROMPT_CATALOG } = await loadBundle('prompts-adult.', ['ADULT_PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights, ';
  const lock = 'tasteful non-explicit framing, every garment stays fully in place and opaque';
  const dna = {
    AO: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette',
    SION: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette',
    MINTY: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build'
  };
  const accents = {
    AO: 'limited pop-art palette with explosive cobalt-blue accents',
    SION: 'limited pop-art palette with explosive electric-cyan accents',
    MINTY: 'limited pop-art palette with explosive seafoam-mint accents'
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
    assert.ok(item.body.includes(`${lock}, ${accents[who]}`), `${item.id} 잠금 문구·시그니처 테일`);
    assert.ok(item.body.endsWith('.'), `${item.id} 마침표`);
    assert.equal(item.body.split(lock).length - 1, 1, `${item.id} 잠금 문구 1회`);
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
  assert.equal(ADULT_PROMPT_CATALOG.lineart.ao.length, 93, '성인 카라선화 아오 93장');
  assert.equal(ADULT_PROMPT_CATALOG.lineart.sion.length, 89, '성인 카라선화 시온 89장');
  assert.equal(ADULT_PROMPT_CATALOG.lineart.minty.length, 69, '성인 카라선화 민티 69장(MN-A31 이관)');
  assert.equal(Object.values(ADULT_PROMPT_CATALOG.lineart).flat().length, 321, '성인 카라선화 321장');
  assert.equal(Object.values(ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).filter(card => !SR_ID.test(card.id)).length, 731, '기존 성인 카탈로그 731장');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.ao.slice(-3).map(card => card.id), adultAo, '성인 아오 배열 순서');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.sion.slice(-3).map(card => card.id), adultSion, '성인 시온 배열 순서');
  assert.deepEqual(ADULT_PROMPT_CATALOG.lineart.minty.slice(-2).map(card => card.id), adultMinty, '성인 민티 배열 순서');
  const adultCards = [
    ...ADULT_PROMPT_CATALOG.lineart.ao.slice(-3),
    ...ADULT_PROMPT_CATALOG.lineart.sion.slice(-3),
    ...ADULT_PROMPT_CATALOG.lineart.minty.slice(-2)
  ];
  for (const item of adultCards) {
    const who = Object.keys(adultTag).find(key => item.tags.includes(adultTag[key]));
    assert.ok(who, `${item.id} 캐릭터 태그`);
    assert.ok(item.body.startsWith(head), `${item.id} 헤더`);
    assert.equal(item.body.split(dna[who]).length - 1, 1, `${item.id} DNA 1회`);
    assert.ok(item.body.includes(`, ${accents[who]} `), `${item.id} 시그니처 테일`);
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
    assert.match(byId[id].body, /sheer (?:black|mint) lace bra covering her chest/, `${id} 시스루 레이스 브라`);
  }
  assert.match(byId['SI-X44'].body, /black satin bra covering her bust/, 'SI-X44 새틴 브라');
  for (const id of ['AO-X47', 'SI-X45', 'MN-X37']) assert.match(byId[id].body, /narrow white adhesive bandage strip/, `${id} 반창고 한 줄`);
  assert.match(byId['AO-X47'].body, /one forearm laid across her chest covering her bust/, 'AO-X47 팔뚝 가림');
  assert.match(byId['SI-X45'].body, /rubber apron laced over it with its bib covering her chest/, 'SI-X45 고무 앞치마');
  assert.match(byId['MN-X37'].body, /both arms folded over her chest covering her bust/, 'MN-X37 양팔 포갬');
  assert.match(byId['AO-X48'].body, /her front kept from sight behind the steel hull/, 'AO-X48 뒤태 전용');
  assert.match(byId['SI-X46'].body, /her front facing the canal gates/, 'SI-X46 뒤태 전용');
  for (const id of ['AO-X48', 'SI-X46']) assert.match(byId[id].body, /(?:bare|rounded) buttocks/, `${id} 뒤태 노출 묘사`);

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
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes(lock));
  assert.ok(generalBody.includes('spiral stairs inside a clock tower'));
  await generalCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);
  await selectSection(page, 'lineart', /시온/);
  assert.equal(await page.locator('#prompt-grid article').count(), 178);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), generalSion);
  await selectSection(page, 'lineart', /민티/);
  assert.equal(await page.locator('#prompt-grid article').count(), 188);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-4), generalMinty);

  // 성인 모드: 카라선화 아오 93 · 시온 89 · 민티 69, 배열 끝 카드가 보이고 복사된다
  await page.locator('#adult-toggle').click();
  await selectSection(page, 'lineart', /아오/);
  assert.equal(await page.locator('#active-section-title').innerText(), '아오 (AO)');
  assert.equal(await page.locator('#prompt-grid article').count(), 93);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-3), adultAo);
  await selectSection(page, 'lineart', /시온/);
  assert.equal(await page.locator('#prompt-grid article').count(), 89);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-3), adultSion);
  await selectSection(page, 'lineart', /민티/);
  assert.equal(await page.locator('#prompt-grid article').count(), 69);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-2), adultMinty);
  await selectSection(page, 'lineart', /아오/);
  await page.locator('#search-input').fill('AO-X46');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = page.locator('#prompt-grid article').first();
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('lace bra covering her chest'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await page.locator('#clear-search-btn').click();
  assert.deepEqual(errors, []);
});

test('협업 TASK-09 애니메 20장이 일반 462장·성인 343장으로 통합되고 캡션·가림·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  assert.equal(WORK_CATALOG.length, 28, '일반 작품은 28개 그대로');
  assert.equal(WORK_CATALOG.flatMap(work => work.anime).length, 462, '일반 작품 카드 440 → 462');
  assert.equal(ADULT_WORK_CATALOG.length, 18, '성인 작품은 17개 + 원펀맨 = 18개');
  assert.equal(ADULT_WORK_CATALOG.flatMap(work => work.anime).length, 525, '성인 작품 카드 343 + 애니메 182 = 525');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 853, '세린 카탈로그 853장 그대로');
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

  // 일반 모드: 애니메 체인소 맨 37컷, 새 레제 필터, TASK-09 6장이 캡션과 함께 보인다
  await selectSection(page, 'anime', '체인소 맨');
  assert.equal(await page.locator('#prompt-grid article').count(), 37);
  const chainsawShown = await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts();
  assert.deepEqual(chainsawShown.slice(chainsawShown.indexOf('K2-MAKIMA04'), chainsawShown.indexOf('K2-MAKIMA04') + 6),
    ['K2-MAKIMA04', 'K2-MAKIMA05', 'K2-MAKIMA06', 'K2-REZE04', 'K2-REZE05', 'K2-REZE06']);
  const pills = page.locator('#filter-pills');
  await pills.getByRole('button', { name: '마키마', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 9, '마키마 일반 9컷');
  await pills.getByRole('button', { name: '레제', exact: true }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 3, '레제 신규 필터 3컷');
  await pills.getByRole('button', { name: /^전체 \(37\)$/ }).click();
  const generalCard = card(page, 'K2-MAKIMA04');
  assert.equal(await generalCard.getByText('학습 캡션 초안').count(), 1);
  assert.equal(await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).count(), 1);
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes(lock));
  await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);
  await generalCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['K2-MAKIMA04']);
  await selectSection(page, 'anime', '귀멸의 칼날');
  assert.equal(await page.locator('#prompt-grid article').count(), 14);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-3), ['K2-SHINOBU06', 'K2-SHINOBU07', 'K2-SHINOBU08']);
  await selectSection(page, 'anime', '신세기 에반게리온');
  assert.equal(await page.locator('#prompt-grid article').count(), 22);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-3), ['K2-MISATO02', 'K2-MISATO03', 'K2-MISATO04']);

  // 성인 모드: 체인소 맨 27 · 신세기 에반게리온 18 · 젠레스 존 제로 20, 배열 끝 카드에 캡션 블록과 복사 라벨
  await page.locator('#adult-toggle').click();
  await selectSection(page, 'anime', '체인소 맨');
  assert.equal(await page.locator('#prompt-grid article').count(), 53);
  await page.locator('#search-input').fill('K2-MAKIMA-X04');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = card(page, 'K2-REZE-X05');
  await page.locator('#clear-search-btn').click();
  assert.equal(await adultCard.getByText('학습 캡션 초안').count(), 1);
  assert.equal(await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).count(), 1);
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('seen strictly from behind'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await adultCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['K2-REZE-X05']);
  await selectSection(page, 'anime', '신세기 에반게리온');
  assert.equal(await page.locator('#prompt-grid article').count(), 31);
  await page.locator('#search-input').fill('K2-MISATO-X10');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();
  await selectSection(page, 'anime', '젠레스 존 제로');
  assert.equal(await page.locator('#prompt-grid article').count(), 46);
  assert.deepEqual(errors, []);
});

test('협업 TASK-13·14 애니메 22장이 작품 배열 끝에 붙고 캡션·태그·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
    '요르 포저': 'Yor Forger from Spy x Family, a graceful adult woman in her late twenties, her long straight black hair falling past her shoulder blades, soft side-swept bangs and deep red eyes',
    '후부키': 'Fubuki from One Punch Man, a composed adult woman in her late twenties with a short dark-green bob ending at her jaw, straight-cut bangs and sharp green eyes, no long ponytail and no trailing hair ribbons'
  };
  const works = {
    '히메노': '체인소 맨',
    '히메코': '붕괴: 스타레일',
    '요르 포저': '스파이 패밀리',
    '후부키': '원펀맨'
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
    'K2-YOR05': '저녁은 이걸로 하면 되겠지. 뭐가 들어 있는지 나도 몰라.',
    'K2-FUBUKI02': 'B급이라고 얕보면, 나중에 후회할걸.',
    'K2-FUBUKI03': '이 높이에서 보면, 다들 작아 보여.',
    'K2-FUBUKI04': '뜨거워… 괜찮아. 계속 먹을 거야.',
    'K2-FUBUKI05': '신호 바뀌면 건너. 그때까진 아무 생각도 안 해.'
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
    ['K2-YOR05', '요르 포저', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '요르', '스파이 패밀리', '강변', '산책로', '해질녘']],
    ['K2-FUBUKI02', '후부키', 'upper', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '후부키', '원펀맨', '협회라운지', '휴대폰', '한낮']],
    ['K2-FUBUKI03', '후부키', 'full', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '후부키', '원펀맨', '옥상', '난간', '밤']],
    ['K2-FUBUKI04', '후부키', 'closeup', '2:3 (832×1248)', ['일반', '애니메그림', '일상 화보', '후부키', '원펀맨', '라멘집', '카운터', '밤']],
    ['K2-FUBUKI05', '후부키', 'wide', '3:2 (1248×832)', ['일반', '애니메그림', '일상 화보', '후부키', '원펀맨', '횡단보도', '새벽', '신호등']]
  ];
  const workOf = title => {
    const work = WORK_CATALOG.find(item => item.title === title);
    assert.ok(work, `${title} 작품이 있어야 한다`);
    return work;
  };
  const cardOf = id => WORK_CATALOG.flatMap(work => work.anime).find(item => item.id === id);

  // ---- 수량: 일반 작품 440 → 462, 작품 수·성인·세린 카탈로그는 그대로 ----
  assert.equal(WORK_CATALOG.length, 28, '일반 작품은 28개 그대로');
  assert.equal(WORK_CATALOG.flatMap(work => work.anime).length, 462, '일반 작품 카드 440 → 462');
  assert.equal(workOf('체인소 맨').anime.length, 37, '체인소 맨 30 → 37');
  assert.equal(workOf('붕괴: 스타레일').anime.length, 49, '붕괴: 스타레일 42 → 49');
  assert.equal(workOf('스파이 패밀리').anime.length, 15, '스파이 패밀리 11 → 15');
  assert.equal(workOf('원펀맨').anime.length, 5, '원펀맨 1 → 5');
  assert.equal(ADULT_WORK_CATALOG.flatMap(work => work.anime).length, 525, '성인 작품 카드 343 + 애니메 182 = 525');
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 853, '세린 카탈로그 853장 그대로');

  // ---- 배열 끝 순서 ----
  assert.deepEqual(workOf('체인소 맨').anime.slice(-7).map(item => item.id),
    ['K2-HIMENO01', 'K2-HIMENO02', 'K2-HIMENO03', 'K2-HIMENO04', 'K2-HIMENO05', 'K2-HIMENO06', 'K2-HIMENO07'], '체인소 맨 배열 끝 히메노 7장');
  assert.deepEqual(workOf('붕괴: 스타레일').anime.slice(-7).map(item => item.id),
    ['K2-HIMEKO01', 'K2-HIMEKO02', 'K2-HIMEKO03', 'K2-HIMEKO04', 'K2-HIMEKO05', 'K2-HIMEKO06', 'K2-HIMEKO07'], '붕괴: 스타레일 배열 끝 히메코 7장');
  assert.deepEqual(workOf('스파이 패밀리').anime.slice(-4).map(item => item.id),
    ['K2-YOR02', 'K2-YOR03', 'K2-YOR04', 'K2-YOR05'], '스파이 패밀리 배열 끝 요르 4장');
  assert.deepEqual(workOf('원펀맨').anime.slice(-4).map(item => item.id),
    ['K2-FUBUKI02', 'K2-FUBUKI03', 'K2-FUBUKI04', 'K2-FUBUKI05'], '원펀맨 배열 끝 후부키 4장');

  // ---- 22장 규격·캡션 ----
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
  assert.equal(Object.keys(captions).length, 22, 'captions 기대값 22장');
  assert.equal(new Set(Object.values(captions)).size, 22, 'caption 서로 다름');

  // ---- 중복 0건: ID·본문 ----
  const newIds = rows.map(row => row[0]);
  assert.equal(new Set(newIds).size, 22, '신규 22장 ID 유일');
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
    ['체인소 맨', 37, ['K2-HIMENO01', 'K2-HIMENO02', 'K2-HIMENO03', 'K2-HIMENO04', 'K2-HIMENO05', 'K2-HIMENO06', 'K2-HIMENO07'], [['히메노', 7]]],
    ['붕괴: 스타레일', 49, ['K2-HIMEKO01', 'K2-HIMEKO02', 'K2-HIMEKO03', 'K2-HIMEKO04', 'K2-HIMEKO05', 'K2-HIMEKO06', 'K2-HIMEKO07'], [['히메코', 7]]],
    ['스파이 패밀리', 15, ['K2-YOR02', 'K2-YOR03', 'K2-YOR04', 'K2-YOR05'], [['요르 포저', 15]]],
    ['원펀맨', 5, ['K2-FUBUKI02', 'K2-FUBUKI03', 'K2-FUBUKI04', 'K2-FUBUKI05'], [['후부키', 5]]]
  ]) {
    await selectSection(page, 'anime', title);
    assert.equal(await page.locator('#prompt-grid article').count(), count, `${title} ${count}컷`);
    assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-lastIds.length), lastIds, `${title} 배열 끝`);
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
  const himenoBody = await himenoCard.locator('.prompt-box').innerText();
  assert.ok(himenoBody.includes(lock));
  await himenoCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, himenoBody);
  await himenoCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['K2-HIMENO01']);
  await selectSection(page, 'anime', '원펀맨');
  const fubukiCard = card(page, 'K2-FUBUKI05');
  const fubukiBody = await fubukiCard.locator('.prompt-box').innerText();
  await fubukiCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, fubukiBody);
  await fubukiCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['K2-FUBUKI05']);
  assert.deepEqual(errors, []);
});

test('협업 TASK-10 로판웹툰체 20장이 일반 17장·세린 63장으로 통합되고 캡션·가림·복사가 맞는다', async t => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);

  const head = '@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ';
  const tail = ', soft rofan manhwa rendering with warm gradient tones, clean expressive linework';
  const tailWithNeck = `${tail}. ${NECK}`;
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
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 853, '세린 카탈로그 853장');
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
    assert.ok(item.body.endsWith(tail) || item.body.endsWith(tailWithNeck), `${id} 화풍 테일`);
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
  const generalBody = await generalCard.locator('.prompt-box').innerText();
  assert.ok(generalBody.includes(lock));
  await generalCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, generalBody);
  await generalCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['SR-RF61']);
  await page.locator('#clear-search-btn').click();
  await page.locator('#actor-picker').getByRole('button', { name: /노엘/ }).click();
  assert.equal(await page.locator('#active-section-desc').innerText(), '플래티넘 실버 컬 · 회록 눈 · 로판웹툰체 일상 8컷');
  assert.equal(await page.locator('#prompt-grid article').count(), 8);
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-6),
    ['SR-RF62', 'SR-RF64', 'SR-RF66', 'SR-RF68', 'SR-RF70', 'SR-RF72']);

  // 성인 모드: 로판 이브 31 · 노엘 32에 세린 카드가 통합되고 새 뒤태 카드도 캡션과 함께 복사된다
  await page.locator('#adult-toggle').click();
  await page.locator('#style-picker button[value="rofan"]').click();
  await page.locator('#actor-picker').getByRole('button', { name: /이브/ }).click();
  assert.equal(await page.locator('#active-section-title').innerText(), '이브 (EVE)');
  assert.equal(await page.locator('#prompt-grid article').count(), 31);
  await page.locator('#search-input').fill('SR-RF79');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  const adultCard = card(page, 'SR-RF79');
  assert.equal(await adultCard.getByText('학습 캡션 초안').count(), 1);
  assert.ok((await adultCard.innerText()).includes(captions['SR-RF79']));
  const adultBody = await adultCard.locator('.prompt-box').innerText();
  assert.ok(adultBody.includes('seen strictly from behind'));
  assert.ok(!adultBody.includes(lock));
  await adultCard.getByRole('button', { name: '프롬프트 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, adultBody);
  await adultCard.getByRole('button', { name: '캡션 복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, captions['SR-RF79']);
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
  assert.equal(await page.locator('#prompt-grid article').count(), 181);
  assert.deepEqual(errors, []);
});

test('성인 카탈로그의 오픈 가먼트·벗은 컷에는 물리적 가림 장치가 있다', async () => {
  const files = await readdir(dist);
  const readBundle = async (prefix, variables) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `dist에 ${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + '; return {' + variables.join(', ') + '};')();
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
  const bodies = await page.locator('#prompt-grid article .prompt-box').allInnerTexts();
  for (const body of bodies) {
    assert.match(body, neckTail(/^Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with .+[,.] tasteful non-explicit framing, every garment stays fully in place and opaque, shot on a phone camera at natural depth of field with honest grain and real skin texture, no studio lighting, no fake bokeh, no beauty retouch\.$/));
    assert.doesNotMatch(body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i);
  }
  const recipe = await page.locator('#recipe-grid').innerText();
  assert.match(recipe, /krea2_turbo_1\.0\.safetensors/);
  assert.match(recipe, /RawGirl \[Krea2\] v3\.0/);
  assert.equal(await page.locator('#recipe-negative').isVisible(), false);
  const first = page.locator('#prompt-grid article').first();
  const body = await first.locator('.prompt-box').innerText();
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);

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

  const header = neckTail(/^Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with .+[,.] tasteful non-explicit framing, every garment stays fully in place and opaque, shot on a phone camera at natural depth of field with honest grain and real skin texture, no studio lighting, no fake bokeh, no beauty retouch\.$/);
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
    const body = await target.locator('.prompt-box').innerText();
    assert.match(body, header, id);
    assert.match(body, scene, id);
    assert.doesNotMatch(body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, id);
    await target.getByRole('button', { name: '복사', exact: true }).click();
    await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);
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
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  assert.equal(checked.noa, 85 + 67 + 52);
  assert.equal(checked.vera, 81 + 55 + 52);
  assert.equal(checked.kira, 58 + 22 + 20, '키라는 세린 58 · 일반 22 · 성인 카라선화 20');
  const veraDna = serin.SR_DNA.prettyline.vera;
  assert.doesNotMatch(veraDna, /gold/i, '베라 DNA에 금색 체인 금지');
  assert.match(veraDna, /fine silver chain necklace/);
});

test('색연필선화 일반 모드에 애니·게임 캐릭터 4명 20장이 들어오고 성인 카탈로그에는 없다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
  };
  const { PROMPT_CATALOG } = await loadBundle('prompts.', ['PROMPT_CATALOG']);
  const { SR_PROMPT_CATALOG } = await loadSr(loadBundle);
  const colorline = PROMPT_CATALOG.colorline;
  assert.deepEqual(Object.keys(colorline), ['dain', 'hayun', 'makima', 'reze', 'shiroko', 'jane']);
  assert.equal(colorline.dain.length, 9);
  assert.equal(colorline.hayun.length, 6);
  const header = /^Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background\. /;
  const tail = /tasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading\.(?: Modest neckline with the chest fully covered, no visible cleavage\.)?$/;
  for (const character of ['makima', 'reze', 'shiroko', 'jane']) {
    const list = colorline[character];
    assert.equal(list.length, 5, `${character} 5장`);
    for (const card of list) {
      assert.match(card.body, header, card.id);
      assert.match(card.body, tail, card.id);
      assert.ok(card.tags.includes('일반'), card.id);
      assert.ok(!card.serin, card.id);
      assert.equal(card.category, '일상 화보', card.id);
      assert.doesNotMatch(card.body, /\b(?:nude|naked|lingerie|topless|braless|nipples?|bikini|swimsuit)\b/i, card.id);
    }
  }
  assert.equal(new Set(Object.values(colorline).flat().map(card => card.body)).size, 35, '색연필 일반 35장 본문 중복 없음');
  // 성인 카탈로그의 색연필선화는 여전히 오리지널(하윤·다인)만 쓴다.
  assert.deepEqual(Object.keys(SR_PROMPT_CATALOG.colorline).sort(), ['dain', 'hayun']);
  const dainDna = SR_PROMPT_CATALOG.colorline.dain[0].body;
  assert.match(dainDna, /delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner/);
  assert.match(dainDna, /clear luminous skin, sleek glossy jet-black chin-length bob with a soft undercut/);
  assert.doesNotMatch(dainDna.replace('clean bare skin, no tattoos, no skin markings', ''), /tattoo/i);
  assert.doesNotMatch(dainDna, /pouty|freckles/i);
});

test('로판웹툰체 이브는 고양이 귀·과체중 표현 없이 슬림 체형과 아몬드형 눈을 쓴다', async () => {
  const files = await readdir(dist);
  const readBundle = async (prefix, variables) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `dist에 ${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + '; return {' + variables.join(', ') + '};')();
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
    return new Function(source + '; return {' + variables.join(', ') + '};')();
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
  for (const card of PROMPT_CATALOG.colorline.jane) {
    assert.match(card.body, /chin-length (?:ash-pink hair|dark grey bob hair) ending at her jaw, no long ponytail, no trailing hair ribbons/, card.id);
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
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  assert.equal(Object.values(SR_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat()).length, 853, '세린 카탈로그 853장 그대로');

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
  const senaBody = await senaCard.locator('.prompt-box').innerText();
  assert.ok(senaBody.includes(lock));
  await senaCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, senaBody);

  await selectSection(page, 'semireal', 'RIN (린)');
  assert.equal(await page.locator('#prompt-grid article').count(), 67, '린 67컷');
  assert.deepEqual((await page.locator('#prompt-grid article .font-mono.font-bold').allInnerTexts()).slice(-2), ['RIN40', 'RIN41'], '린 배열 끝 카드');
  const rinCard = card(page, 'RIN41');
  const rinBody = await rinCard.locator('.prompt-box').innerText();
  await rinCard.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, rinBody);
  assert.deepEqual(errors, []);
});

test('화보·배경화면 카탈로그는 100% 오리지널 OC 40장 · 3규격 · 금지어 0건이다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-wallpaper.') && file.endsWith('.js'));
  assert.ok(name, 'prompts-wallpaper 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES } = new Function(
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
  const { WALLPAPER_CATALOG, WALLPAPER_CHARACTERS, WALLPAPER_PURPOSES, WALLPAPER_ADULT_CATALOG, WALLPAPER_ADULT_CHARACTERS } = new Function(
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
      assert.match(card.body, /soft rofan manhwa rendering with warm gradient tones, clean expressive linework\.(?: Modest neckline with the chest fully covered, no visible cleavage\.)?$/, `${card.id} 로판 테일`);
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
  const { WALLPAPER_CATALOG } = new Function(source + '; return { WALLPAPER_CATALOG };')();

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
  assert.equal(await page.locator('#prompt-grid article').first().locator('.prompt-box').innerText().then(text => text.startsWith('NijiSIS, masterpiece, very aesthetic,')), true);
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
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, WALLPAPER_CATALOG.lineart.ao[0].body);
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
  const { WALLPAPER_ADULT_CATALOG } = new Function(source + '; return { WALLPAPER_ADULT_CATALOG };')();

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
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, WALLPAPER_ADULT_CATALOG.semireal.sera[0].body);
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
    return new Function(source + `; return { ${names.join(', ')} };`)();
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
  assert.equal(adultCards.length, 1927, '성인 카탈로그 = 기존 1,074 + SR 853');
  assert.equal(baseAdultCards.length, 1074);
  assert.equal(serinCards.length, 853);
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

test('업로드용 탭은 [용도 · 화풍 · LoRA 강도] 제목 규칙과 포스타입 12컷+맛보기 1컷을 보여준다', async t => {
  // 1) 데이터 검사 — dist 번들에서 업로드용 카탈로그를 직접 읽는다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, UPLOAD_CHARACTERS, UPLOAD_LORA_STRENGTH } = new Function(
    source + '; return { UPLOAD_PROMPT_CATALOG, UPLOAD_CHARACTERS, UPLOAD_LORA_STRENGTH };'
  )();

  assert.deepEqual(Object.keys(UPLOAD_PROMPT_CATALOG), ['postype', 'crack', 'x'], '용도 세 묶음 — 포스타입 · 크랙 · X');
  const cards = UPLOAD_PROMPT_CATALOG.postype;
  // v69: 기존 13컷(유료 12 + 맛보기 1)에 17+ 4컷 · 성인 8컷을 더해 25컷.
  assert.equal(cards.length, 25, '유료 12컷 + 맛보기 1컷 + 17+ 4컷 + 성인 8컷');
  assert.equal(UPLOAD_CHARACTERS.postype.title, '포스타입 업로드용');
  assert.equal(new Set(cards.map(card => card.id)).size, 25, '업로드용 카드 ID 중복 0');
  assert.ok(cards.every(card => /^UP-PS(?:\d{2}|-[TA]\d{2})$/.test(card.id)), '업로드용 ID는 UP-PS 두 자리 또는 UP-PS-T##·A##');
  assert.equal(cards.filter(card => card.tags.includes('맛보기')).length, 1, '맛보기 1컷');
  assert.equal(cards.filter(card => card.category === '실사').length, 10, '실사 09~12 + 17+ 2 + 성인 4');
  assert.equal(cards.filter(card => card.category === '반실사').length, 15, '반실사 00~08 + 17+ 2 + 성인 4');
  const teen17 = cards.filter(card => card.tags.includes('17+'));
  const adult = cards.filter(card => card.adult === true);
  assert.equal(teen17.length, 4, '포스타입 17+ 4컷');
  assert.equal(adult.length, 8, '포스타입 성인 8컷');
  assert.ok(adult.every(card => card.tags.includes('성인') && card.tags.some(tag => /^L[45]$/.test(tag))), '성인 카드는 성인 태그 + L4/L5');
  assert.ok(teen17.every(card => !card.adult && !card.tags.includes('성인')), '17+ 카드는 성인(19+)이 아니다');

  // 화풍별 LoRA 강도는 CHECKPOINT_LORA_MATCHING.md §1의 기본값만 쓴다.
  assert.deepEqual(Object.keys(UPLOAD_LORA_STRENGTH).sort(), [
    '로판웹툰체', '반실사', '색연필선화', '실사', '애니메', '예쁜선화', '카라선화'
  ].sort());
  const notation = /^\[(포스타입|X|크랙) · (반실사|실사|카라선화|예쁜선화|색연필선화|로판웹툰체|애니메) · LoRA (\d\.\d)\] /;
  for (const item of cards) {
    const match = item.title.match(notation);
    assert.ok(match, `${item.id} 제목은 [용도 · 화풍 · LoRA 강도] 규칙을 지킨다: ${item.title}`);
    assert.equal(match[1], '포스타입', `${item.id} 용도 표기`);
    assert.equal(item.category, match[2], `${item.id} 화풍 표기와 category 일치`);
    assert.equal(match[3], UPLOAD_LORA_STRENGTH[match[2]], `${item.id} LoRA 강도는 화풍별 기본값`);
    assert.equal(item.ratio, '2:3 (1024×1536)', `${item.id} 규격 2:3`);
    assert.ok(['upper', 'full', 'closeup'].includes(item.shot), `${item.id} 샷 값`);
    assert.doesNotMatch(item.body, ADULT_GENITAL_FORBIDDEN, `${item.id} 성기·유륜 어휘 0건`);
    assert.ok(item.description.length > 40, `${item.id} 포인트 설명`);
    // 성인(19+) 카드만 잠금·목선 문구를 쓰지 않는다(란제리·시트·수건으로 가림).
    if (!item.adult) {
      assert.match(item.body, /Tasteful non-explicit framing, every garment stays fully in place and opaque\./, `${item.id} 잠금 문구`);
      assert.match(item.body, /Modest neckline with the chest fully covered, no visible cleavage\./, `${item.id} 목선 가림 문구`);
      assert.doesNotMatch(item.body, GENERAL_FORBIDDEN, `${item.id} 일반 카탈로그 금지어 0건`);
    } else {
      assert.match(item.body, /(covering her chest|covering her bust|hides everything below|drawn up over|wrapped from under her arms|tucked firmly|thighs cover her bust)/, `${item.id} 성인 카드 물리적 가림 묘사`);
    }
  }
  // 본문은 포스타입 생성 시트와 같은 문장이어야 한다(첫 문장·마무리 문장으로 고정).
  assert.match(cards[0].body, /^Semi-realistic fashion editorial illustration with fine skin texture and soft film grain\./);
  assert.match(cards.find(card => card.id === 'UP-PS09').body, /^Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f\/4/);

  // 2) 화면 검사 — 일반 모드에서 탭이 열리고, 복사·필터·검색이 동작한다.
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  assert.equal(await page.locator('#style-picker button[value="upload"]').innerText(), '업로드용');
  await page.locator('#style-picker button[value="upload"]').click();
  assert.equal(await page.locator('#actor-picker-label').innerText(), '용도');
  assert.deepEqual(await page.locator('#actor-picker button').allInnerTexts(), ['포스타입 업로드용 · 25', '크랙 업로드용 · 108', 'X 업로드용 · 51']);
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.match(await page.locator('#active-section-title').innerText(), /포스타입 업로드용/);

  const first = page.locator('#prompt-grid article').first();
  assert.equal(await first.locator('.font-mono.font-bold').innerText(), 'UP-PS00');
  // 포인트·팁 원문의 마크다운 기호(**·`)는 화면에서 걷어 낸다
  const note = await first.locator('p').first().innerText();
  assert.ok(note.length > 40, '카드 설명이 보인다');
  assert.doesNotMatch(note, /[`*]/, '설명에 마크다운 기호가 남지 않는다');
  assert.match(await first.locator('h4').innerText(), /^\[포스타입 · 반실사 · LoRA 1\.3\] 00 · 맛보기/);
  const body = await first.locator('.prompt-box').innerText();
  assert.ok(body.startsWith('Semi-realistic fashion editorial illustration'), '업로드용 카드는 화풍 접두사를 덧붙이지 않는다');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await first.getByRole('button', { name: '복사', exact: true }).click();
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, body);

  // 17+ · 성인(19+) 알약이 함께 서고, 처음부터 두 묶음이 같이 보인다.
  assert.deepEqual(await page.locator('#filter-pills button').allInnerTexts(), [
    '전체 (25)', '17+ (4)', '성인 19+ (8)', '유혹구도 (12)', '클로즈업', '상반신·무릎', '전신', '반실사', '실사'
  ]);
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4);
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 8);
  await page.locator('#filter-pills').getByRole('button', { name: '성인 19+ (8)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 8);
  await page.locator('#filter-pills').getByRole('button', { name: '17+ (4)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  await page.locator('#filter-pills').getByRole('button', { name: '전체 (25)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 화풍(category) 필터 알약
  await page.locator('#filter-pills').getByRole('button', { name: /^실사/, exact: false }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 10);
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 검색은 제목의 용도·화풍 표기를 포함해 찾는다
  await page.locator('#search-input').fill('볼더링');
  assert.equal(await page.locator('#prompt-grid article').count(), 1);
  await page.locator('#clear-search-btn').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 성인 포함 스위치를 꺼도 업로드용 탭은 용도 탭으로 남고, 성인(19+)만 빠진다
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#adult-toggle').innerText(), '성인 포함 OFF');
  assert.ok(
    (await page.locator('#style-picker button').evaluateAll(nodes => nodes.map(node => node.value))).includes('upload'),
    '성인 포함 스위치와 무관하게 업로드용 탭이 있다'
  );
  await page.locator('#prompt-grid article').first().waitFor();
  assert.equal(await page.locator('#prompt-grid article').count(), 17, '성인 8컷이 빠지고 17+ 4컷은 남는다');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 0);
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4);
  await page.locator('#adult-toggle').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 25);

  // 세린 필터가 없어져도 업로드용 탭은 두 모드에 모두 남는다.
  assert.equal(await page.locator('#serin-toggle').count(), 0);
  assert.equal(await page.locator('#style-picker button[value="upload"]').count(), 1);
  assert.deepEqual(errors, []);
});

test('크랙·X 업로드용은 {{img::}} 슬롯 78컷 + 엔딩 12컷 + 17+·성인 신작과 X 51컷을 매뉴얼 v3 문법·수위로 수록한다', async t => {
  // 1) 데이터 검사 — dist 번들의 업로드용 카탈로그를 직접 읽는다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const {
    UPLOAD_PROMPT_CATALOG, UPLOAD_LORA_STRENGTH,
    SEMI_HEAD, SEMI_TAIL, ROFAN_HEAD, ROFAN_TAIL, LINE_HEAD, PRETTY_HEAD, COLOR_HEAD, COLOR_TAIL, PRETTY_TAIL,
    X_NOBLE_DNA, X_LINE_DNA, X_PRETTY_DNA, X_COLOR_DNA, X_ANIME_DNA,
    B_DNA, B_HOODIE, B_OFFICE, B_WEDDING, B_HAYUN, B_MINJAE, B_DOHYUN,
    C_YULIAN, C_MIRA, C_SOFIA, C_BERN, C_ISABEL, C_LOCK, CZ_ISABEL_DNA
  } = new Function(
    source + '; return { UPLOAD_PROMPT_CATALOG, UPLOAD_LORA_STRENGTH, SEMI_HEAD, SEMI_TAIL, ROFAN_HEAD, ROFAN_TAIL, LINE_HEAD, PRETTY_HEAD, COLOR_HEAD, COLOR_TAIL, PRETTY_TAIL, X_NOBLE_DNA, X_LINE_DNA, X_PRETTY_DNA, X_COLOR_DNA, X_ANIME_DNA, B_DNA, B_HOODIE, B_OFFICE, B_WEDDING, B_HAYUN, B_MINJAE, B_DOHYUN, C_YULIAN, C_MIRA, C_SOFIA, C_BERN, C_ISABEL, C_LOCK, CZ_ISABEL_DNA };'
  )();

  const crack = UPLOAD_PROMPT_CATALOG.crack;
  const x = UPLOAD_PROMPT_CATALOG.x;
  // v69: 크랙 90 + 17+ 6 + 성인 12 = 108, X 31 + 17+ 8 + 성인 12 = 51.
  assert.equal(crack.length, 108, 'B안 36 + C안 42 + 엔딩 12 + 17+ 6 + 성인 12');
  assert.equal(x.length, 51, '기존 31 + 17+ 8 + 성인 12');

  // ID 규칙 — 작품·컷 번호를 그대로 담는다.
  assert.ok(crack.every(card => /^UP-CR-(?:[BC]\d{2}|[BC]E\d{2}|[TA]\d{2})$/.test(card.id)), '크랙 ID는 UP-CR-B##·C## (엔딩 BE##·CE##) 또는 17+ T##·성인 A##');
  assert.ok(x.every(card => /^UP-X(?:\d{2}|-(?:SR|IN|T|A)\d{2})$/.test(card.id)), 'X ID는 UP-X## · UP-X-SR##·IN## · 17+ T## · 성인 A##');
  assert.equal(new Set([...crack, ...x].map(card => card.id)).size, 159, '업로드용 새 카드 ID 중복 0');

  // 17+ · 성인(19+) 묶음이 세 용도 모두에 있다.
  const crack17 = crack.filter(card => card.tags.includes('17+'));
  const crackAdult = crack.filter(card => card.adult === true);
  const x17 = x.filter(card => card.tags.includes('17+'));
  const xAdult = x.filter(card => card.adult === true);
  assert.equal(crack17.length, 6, '크랙 17+ 6컷');
  assert.equal(crackAdult.length, 12, '크랙 성인 12컷');
  assert.equal(x17.length, 8, 'X 17+ 8컷');
  assert.equal(xAdult.length, 12, 'X 성인 12컷');
  assert.ok([...crackAdult, ...xAdult].every(card => card.tags.includes('성인') && card.tags.some(tag => /^L[45]$/.test(tag))), '성인 카드는 성인 태그 + L4/L5');
  // 크랙 신작은 엔딩 이미지와 같은 2:3 세로(1,005×1,490) 크롭 금지 규격이다.
  for (const card of [...crack17, ...crackAdult]) {
    assert.equal(card.ratio, '2:3 (1,005×1,490)', `${card.id} 크랙 신작 규격`);
    assert.match(card.description, /1,005×1,490/, `${card.id} 설명에 규격`);
    assert.match(card.description, /크롭 금지/, `${card.id} 설명에 크롭 금지`);
  }

  const workB = crack.filter(card => /^UP-CR-B\d{2}$/.test(card.id));
  const workC = crack.filter(card => /^UP-CR-C\d{2}$/.test(card.id));
  const endings = crack.filter(card => /^UP-CR-[BC]E\d{2}$/.test(card.id));
  assert.equal(workB.length, 36, 'B안 프롤로그 7 + 인챗 29');
  assert.equal(workC.length, 42, 'C안 프롤로그 8 + 인챗 34');

  // 2) `{{img::}}` 슬롯 전량 — 원문 슬롯 이름이 카드마다 태그로 하나씩 붙는다.
  const bSlots = ['서아린만화_골목','서아린만화_계약서','서아린만화_펜','서아린만화_반지하','서아린만화_열쇠','서아린만화_빈방','서아린만화_계약서가방','서아린_무표정','서아린_째려봄','서아린_어이없음','서아린_미소','서아린_가짜미소','서아린_당황','서아린_눈물참음','서아린_잠든','서아린_젖은','서아린사무실_무표정','서아린사무실_짜증','서아린사무실_미소','서아린예식장_무표정','서아린예식장_당황','서아린예식장_미소','하윤_웃음','하윤_추궁','하윤_울음','민재_웃음','민재_당황','도윤_미소','도윤_냉소','골목_밤','방_반지하','사무실_편집부','예식장_홀','방_원룸','소품_계약서','소품_팔찌'];
  const cSlots = ['영지만화_장부','영지만화_미라','영지만화_성벽','영지만화_붕괴','영지만화_난민','영지만화_열쇠','영지만화_응접실','영지만화_이자벨','율리안_무표정','율리안_경계','율리안_미안','율리안_결의','율리안_미소','율리안_부상','미라_무표정','미라_의심','미라_한숨','미라_냉소','미라_당황','소피아_무표정','소피아_비웃음','소피아_호기심','소피아_지루함','소피아_진지','소피아_미소','베른_웃음','베른_계산','베른_곤란','이자벨_무표정','이자벨_비웃음','이자벨_호의','영지_성벽','영지_회계실','영지_시장','영지_들판','영지_곡창','영지_창고','영지_전장','영지_영주관','소품_장부','소품_도면','소품_인장'];
  const slotOf = card => card.tags.find(tag => bSlots.includes(tag) || cSlots.includes(tag));
  assert.deepEqual(workB.map(slotOf), bSlots, 'B안 슬롯 36개를 문서 순서대로 한 번씩');
  assert.deepEqual(workC.map(slotOf), cSlots, 'C안 슬롯 42개를 문서 순서대로 한 번씩(③-3 성벽 재사용 1컷 제외)');

  // 3) 제목·용도·화풍·LoRA·규격
  assert.ok(workB.every(card => card.title.startsWith('[크랙 · 반실사 · LoRA 1.3] 여사친 ')), 'B안 제목은 [크랙 · 반실사 · LoRA 1.3] 여사친');
  assert.ok(workC.every(card => card.title.startsWith('[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 ')), 'C안 제목은 [크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지');
  assert.ok(x.every(card => card.title.startsWith('[X · ')), 'X 제목은 [X · 화풍 · LoRA 강도]');
  const notation = /^\[(포스타입|X|크랙) · (반실사|실사|카라선화|예쁜선화|색연필선화|로판웹툰체|애니메) · LoRA (\d\.\d)\] /;
  for (const card of [...crack, ...x]) {
    const match = card.title.match(notation);
    assert.ok(match, `${card.id} 제목 표기`);
    assert.equal(card.category, match[2], `${card.id} 화풍 표기와 category 일치`);
    assert.equal(match[3], UPLOAD_LORA_STRENGTH[match[2]], `${card.id} LoRA 강도는 화풍별 기본값`);
    assert.ok(card.tags.includes('업로드용'), `${card.id} 업로드용 태그`);
    assert.ok(['upper', 'full', 'closeup', 'wide'].includes(card.shot), `${card.id} 샷 값`);
    assert.equal(new Set(card.tags).size, card.tags.length, `${card.id} 태그 중복 없음`);
    assert.ok(card.description.length > 40, `${card.id} 사용 팁`);
  }
  assert.ok([...workB, ...workC].every(card => card.tags.includes('크랙') && card.ratio === '1:1 (1024×1024)'), '크랙 {{img::}} 슬롯은 1:1 중앙 안전영역');
  assert.ok(endings.every(card => card.tags.includes('크랙') && card.ratio === '2:3 (1,005×1,490)'), '크랙 엔딩은 2:3 세로(1,005×1,490) 크롭 금지');
  assert.ok(x.every(card => card.tags.includes('X') && card.ratio === '2:3 (1024×1536)'), 'X는 2:3 세로');

  // 4) 수위 — 크랙은 SAFE 원고, X는 합의선(은근한 상황·뒷모습·역바니걸까지, 유두·성기 노출 금지)
  for (const card of [...crack, ...x]) {
    assert.doesNotMatch(card.body, ADULT_GENITAL_FORBIDDEN, `${card.id} 성기·유륜 어휘 0건`);
    assert.doesNotMatch(card.body, /\b(?:nude|naked|topless|bottomless|no bra)\b/i, `${card.id} X·크랙에는 직접 노출 어휘를 쓰지 않는다`);
    if (card.adult) {
      assert.match(card.body, /(covering her chest|covering her bust|hides everything below|drawn up over|wrapped from under her arms|tucked firmly|thighs cover her bust|pressed tight together)/, `${card.id} 성인 카드 물리적 가림 묘사`);
    } else {
      assert.doesNotMatch(card.body, GENERAL_FORBIDDEN, `${card.id} 일반 금지어 0건`);
    }
  }
  // 전연령 카드만 추상 잠금 문구를 쓴다. 17세급 4장은 §7-10대로 긍정 가림 묘사만 두고 L4/L5 + 유혹구도로 표기한다.
  for (const card of [...crack, ...x].filter(item => item.tags.includes('전연령'))) {
    assert.match(card.body, /Tasteful non-explicit framing, every garment stays fully in place and opaque\./, `${card.id} 잠금 문구`);
  }
  const minorCards = x.filter(card => card.tags.includes('17세급'));
  assert.equal(minorCards.length, 4, 'X 반실사·실사 16장 중 17세급 4장');
  for (const card of minorCards) {
    assert.equal(card.tags.filter(tag => /^L[45]$/.test(tag)).length, 1, `${card.id} 17세급 L4/L5 태그 1개`);
    assert.ok(card.tags.includes('유혹구도'), `${card.id} 유혹구도 태그`);
    assert.deepEqual(auditAdultNudity([card]), [], `${card.id} 가림 검수 위반 0`);
  }

  // 5) X 기법 — 7.5등신 비율 가드, 입체 구도, 글자 배제
  for (const card of x) {
    if (card.shot === 'full' || card.shot === 'wide') {
      assert.match(card.body, /7\.5 heads tall/, `${card.id} 7.5등신 비율 가드`);
      assert.match(card.body, /natural head size/, `${card.id} 머리 확대 방지`);
    }
    assert.match(card.body, /no text|-text|No lettering appears anywhere in the frame\./, `${card.id} 글자 배제`);
    assert.match(card.body, /camera|the lens|frame/i, `${card.id} 카메라 문장`);
  }
  assert.deepEqual(
    ['반실사', '실사', '로판웹툰체', '카라선화', '예쁜선화', '색연필선화', '애니메'].map(style => x.filter(card => card.category === style).length),
    [18, 19, 6, 3, 2, 2, 1],
    'X 화풍 구성 반실사 18·실사 19·로판 6·카라 3·예쁜 2·색연필 2·애니 1'
  );
  assert.ok(x.some(card => card.body.includes('bunnygirl')), '역바니걸 허용선 1컷');
  assert.ok(x.some(card => card.body.includes('from behind') || card.body.includes('back to the viewer')), '뒷모습 전체 노출 1컷');

  // 6) 장면 중복 — DNA·화풍 헤더·테일·잠금 문구를 걷어 낸 뒤 8단어 겹침과 90자 공통 구절을 본다.
  const strip = card => {
    let text = card.body;
    for (const fixed of [SEMI_HEAD, SEMI_TAIL, ROFAN_HEAD, ROFAN_TAIL, LINE_HEAD, PRETTY_HEAD, COLOR_HEAD, COLOR_TAIL, PRETTY_TAIL, X_NOBLE_DNA, X_LINE_DNA, X_PRETTY_DNA, X_COLOR_DNA, X_ANIME_DNA, B_DNA, B_HOODIE, B_OFFICE, B_WEDDING, B_HAYUN, B_MINJAE, B_DOHYUN, C_YULIAN, C_MIRA, C_SOFIA, C_BERN, C_ISABEL, C_LOCK, CZ_ISABEL_DNA]) {
      text = text.split(fixed).join(' ');
    }
    // X 카드의 인물 소개(DNA)는 화풍별로 일부러 고정한다 — 장면 문장만 겹침을 본다.
    text = text.replace(/(?:A 24-year-old noblewoman|An early-20s woman|A young woman|A woman in her mid-20s)[\s\S]*?(?=\b(?:She|The|Full|Framed|Shot|Seen)\b)/g, ' ');
    // X 반실사·실사 12장의 화풍 선언과 규칙이 강제하는 가드(잠금·목선·no text·비율)도 고정 문구라 겹침 비교에서 뺀다.
    text = text.replace(/^(?:Semi-realistic anime fashion editorial|Photorealistic (?:editorial|beauty editorial) photograph)[^.]*\./i, ' ');
    text = text.replace(/Tasteful non-explicit framing, every garment stays fully in place and opaque\./gi, ' ');
    text = text.replace(/Modest neckline with the chest fully covered, no visible cleavage\./gi, ' ');
    text = text.replace(/No lettering appears anywhere in the frame\./gi, ' ');
    text = text.replace(/Her proportions are 7\.5 heads tall with a natural head size\./gi, ' ');
    return text.toLowerCase().replace(/no text\.|-text|masterpiece, very aesthetic, zidiusArt\.?/g, ' ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  };
  const shingles = words => {
    const set = new Set();
    for (let index = 0; index + 8 <= words.length; index += 1) set.add(words.slice(index, index + 8).join(' '));
    return set;
  };
  for (const list of [crack, x]) {
    const items = list.map(card => ({ id: card.id, words: strip(card) }));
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
  }

  // 7) 화면 검사 — 용도 섹션·화풍 필터·검색
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.locator('#style-picker button[value="upload"]').click();
  assert.deepEqual(await page.locator('#actor-picker button').allInnerTexts(), [
    '포스타입 업로드용 · 25', '크랙 업로드용 · 108', 'X 업로드용 · 51'
  ]);

  await page.locator('#actor-picker').getByRole('button', { name: '크랙 업로드용 · 108' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷(슬롯 78 + 엔딩 12 + 17+ 6 + 성인 12)');
  assert.match(await page.locator('#active-section-title').innerText(), /크랙 업로드용/);
  const first = page.locator('#prompt-grid article').first();
  assert.equal(await first.locator('.font-mono.font-bold').innerText(), 'UP-CR-B01');
  assert.match(await first.locator('h4').innerText(), /^\[크랙 · 반실사 · LoRA 1\.3\] 여사친 B01/);

  await page.locator('#filter-pills').getByRole('button', { name: /^로판웹툰체/ }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 57, 'C안 42컷 + 엔딩 6컷 + 17+ 3컷 + 성인 6컷');
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('율리안');
  assert.equal(await page.locator('#prompt-grid article').count(), 6, '율리안 표정 6컷');
  await page.locator('#clear-search-btn').click();

  await page.locator('#actor-picker').getByRole('button', { name: 'X 업로드용 · 51' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 51, 'X 51컷');
  for (const [label, count] of [['반실사', 18], ['실사', 19], ['로판웹툰체', 6], ['카라선화', 3], ['예쁜선화', 2], ['색연필선화', 2], ['애니메', 1]]) {
    await page.locator('#filter-pills').getByRole('button', { name: new RegExp(`^${label}`) }).click();
    assert.equal(await page.locator('#prompt-grid article').count(), count, `X ${label} ${count}컷`);
  }
  assert.deepEqual(errors, []);
});

test('크랙 엔딩 12컷은 1,005×1,490 크롭 금지 규격과 엔딩 구도 가이드를 지킨다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, B_DNA, C_YULIAN, C_MIRA, C_ISABEL } = new Function(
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
    assert.ok(card.tags.includes('엔딩') && card.tags.includes('업로드용'), `${card.id} 엔딩·업로드용 태그`);
    assert.match(card.body, /No lettering appears anywhere in the frame\./, `${card.id} 글자 배제`);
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

test('전체 프롬프트 카탈로그는 v3 최종 재점검에서 위반 0건이다', async () => {
  const files = await readdir(dist);
  const loadBundle = async (prefix, names) => {
    const name = files.find(file => file.startsWith(prefix) && file.endsWith('.js'));
    assert.ok(name, `${prefix} 번들이 있어야 한다`);
    const source = await readFile(new URL(name, dist), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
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

  const general = [...groups(prompts.PROMPT_CATALOG), ...works(prompts.WORK_CATALOG), ...groups(wallpaper.WALLPAPER_CATALOG)];
  const adultCards = [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG)];
  const uploadCards = Object.values(upload.UPLOAD_PROMPT_CATALOG).flat();

  assert.equal(general.length, 1867, '일반 1,867장');
  assert.equal(adultCards.length, 1939, '성인 1,939장');
  assert.equal(uploadCards.length, 184, '업로드용 184장(기존 134 + 17+ 18 + 성인 32)');

  assert.deepEqual(auditGeneralCards(general), [], '일반 카드 v3 위반');
  assert.deepEqual(auditAdultCards(adultCards), [], '성인 카드 v3 위반');
  assert.deepEqual(auditAdultCards(uploadCards, { levels: false }), [], '업로드 카드 v3 위반');
  assert.deepEqual(auditAdultNudity(adultCards), [], '성인 누드·가림 위반');
  assert.deepEqual(findDuplicates(general), [], '일반 ID·본문·제목 중복');
  assert.deepEqual(findDuplicates(adultCards), [], '성인 ID·본문·제목 중복');
});

test('상단 5대 메뉴가 데스크톱·모바일에서 겹침·잘림·두 줄 없이 한 줄로 서고 각 화면을 바로 연다', async t => {
  const context = await openContext(t);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);

  const menu = page.locator('#main-menu [data-main-menu]');
  assert.deepEqual(
    await menu.evaluateAll(nodes => nodes.map(node => node.dataset.mainMenu)),
    ['wallpaper', 'crack', 'postype', 'x', 'adult'],
    '배경화면 화보용 · 크랙 업로드용 · 포스타입 · X 업로드 · 성인 순서'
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
    assert.equal(boxes.length, 5);
    for (const box of boxes) {
      assert.ok(box.left >= 0 && box.right <= viewport.width + 0.5, `${viewport.width}px ${box.id} 화면 밖으로 나가지 않는다`);
      assert.ok(box.width >= 44 && box.height >= 28, `${viewport.width}px ${box.id} 누를 수 있는 크기`);
      assert.equal(box.clipped, false, `${viewport.width}px ${box.id} 글자 잘림 없음 (${box.label})`);
      assert.equal(box.wrapped, false, `${viewport.width}px ${box.id} 두 줄 아님`);
      assert.ok(box.label.length > 0, `${viewport.width}px ${box.id} 이름 표시`);
    }
    for (let index = 1; index < boxes.length; index += 1) {
      assert.ok(boxes[index].left >= boxes[index - 1].right - 0.5, `${viewport.width}px ${boxes[index - 1].id}·${boxes[index].id} 겹침 없음`);
      assert.ok(Math.abs(boxes[index].top - boxes[index - 1].top) <= 1, `${viewport.width}px 5개 메뉴가 한 줄`);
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
  assert.match(await page.locator('#active-section-title').innerText(), /크랙 업로드용/);
  assert.equal(await page.locator('#prompt-grid article').count(), 108, '크랙 108컷');
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 12, '크랙 성인 12컷이 처음부터 보인다');

  await page.locator('[data-main-menu="postype"]').click();
  assert.match(await page.locator('#active-section-title').innerText(), /포스타입/);
  assert.equal(await page.locator('#prompt-grid article').count(), 25);
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 8, '포스타입 성인 8컷이 처음부터 보인다');
  assert.equal(await page.locator('[data-rate-badge="17+"]').count(), 4, '포스타입 17+ 4컷이 처음부터 보인다');

  await page.locator('[data-main-menu="x"]').click();
  assert.match(await page.locator('#active-section-title').innerText(), /X 업로드용/);
  assert.equal(await page.locator('#prompt-grid article').count(), 51);
  assert.equal(await page.locator('[data-rate-badge="성인"]').count(), 12, 'X 성인 12컷이 처음부터 보인다');

  await page.locator('[data-main-menu="adult"]').click();
  assert.equal(await page.locator('[data-main-menu="adult"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#adult-toggle').getAttribute('aria-checked'), 'true');
  assert.equal(await page.locator('#prompt-grid article').count(), 181, '성인 세라 181장');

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

test('UP-X-SR09는 X 반실사 하이앵글·헤더로, UP-X-IN10 설명은 순위 수치 없이 적는다', async () => {
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG } = new Function(source + '; return { UPLOAD_PROMPT_CATALOG };')();
  const byId = Object.fromEntries(UPLOAD_PROMPT_CATALOG.x.map(card => [card.id, card]));

  const sr09 = byId['UP-X-SR09'];
  assert.match(sr09.body, /^Semi-realistic anime fashion editorial with fine skin texture and a light film grain\./);
  assert.doesNotMatch(sr09.body, /masterpiece, very aesthetic, zidiusArt/);
  assert.doesNotMatch(sr09.body, /level with her chest/);
  assert.match(sr09.body, /above her eye line and tilted gently down/);
  assert.match(sr09.body, /polished top of the tiles drawing a clean line/, '바닥 윗면 근거를 함께 적는다');
  assert.match(sr09.body, /7\.5 heads tall/, '전신 비율 가드');
  assert.match(sr09.body, /both black boots rest flat on the tiled floor/, '양발 접지');
  assert.doesNotMatch(sr09.body, /green/i, '크림슨 한 점만 남기고 무채색으로 둔다');
  assert.match(sr09.body, /pale grey safety stripe/);
  assert.match(sr09.body, /a long charcoal wool coat worn open/, '의상에 코트를 명시한다');
  assert.doesNotMatch(sr09.body, /a single crimson leather glove/);
  assert.match(sr09.body, /a pair of crimson leather gloves/, '장갑을 양쪽으로 적는다');
  assert.doesNotMatch(sr09.description, /한 짝/);
  assert.doesNotMatch(byId['UP-X-IN10'].description, /\d+\s*위/, '픽시브 순위 수치는 완곡하게 적는다');
  assert.match(byId['UP-X-IN10'].description, /상위권/);
});

test('크랙은 작품별, X는 캐릭터별로 묶여 알약·섹션 헤더·카드 배지로 보인다', async t => {
  // 1) 데이터 — 카드 한 장도 빠짐없이 작품·캐릭터 묶음에 들어간다.
  const files = await readdir(dist);
  const name = files.find(file => file.startsWith('prompts-upload.') && file.endsWith('.js'));
  assert.ok(name, 'dist에 prompts-upload 번들이 있어야 한다');
  const source = await readFile(new URL(name, dist), 'utf8');
  const { UPLOAD_PROMPT_CATALOG, UPLOAD_GROUPS } = new Function(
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

  assert.deepEqual(UPLOAD_GROUPS.x.map(group => group.label), [
    '은발 영애', '히메컷', '크림슨 머리핀', '안경 보브', '바이올렛', '1인 캐릭터'
  ], 'X는 고정 캐릭터 5명 + 1인 캐릭터');
  assert.deepEqual(['ch-noble', 'ch-hime', 'ch-ribbon', 'ch-glasses', 'ch-violet', 'ch-solo']
    .map(group => idsOf(x, group).length), [6, 4, 2, 2, 1, 36], 'X 캐릭터 구성 6·4·2·2·1·36');
  assert.deepEqual(idsOf(x, 'ch-noble'), ['UP-X01', 'UP-X02', 'UP-X03', 'UP-X04', 'UP-X-A11', 'UP-X-A12']);
  assert.deepEqual(idsOf(x, 'ch-hime'), ['UP-X05', 'UP-X06', 'UP-X07', 'UP-X-T04']);
  assert.ok(x.every(card => card.character && card.character !== '1인 캐릭터' || card.group === 'ch-solo'), '카드마다 캐릭터 표기');
  // 고정 캐릭터 카드는 화풍별 DNA 상수를 실제로 쓴다(이름을 지어내지 않은 근거).
  const noble = x.filter(card => card.group === 'ch-noble');
  assert.ok(noble.every(card => /ash-silver hair/.test(card.body)), '은발 영애는 고정 DNA 카드만');
  assert.ok(x.filter(card => card.group === 'ch-hime').every(card => /hime cut/.test(card.body)), '히메컷은 히메컷 DNA 카드만');
  // 1인 캐릭터 배지는 카드 본문의 외형 묘사에서만 가져온다.
  for (const card of x.filter(item => item.group === 'ch-solo')) {
    assert.match(card.character, /·| /, `${card.id} 1인 캐릭터 배지`);
    assert.doesNotMatch(card.character, /UP-X/, `${card.id} 배지에 ID를 넣지 않는다`);
  }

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

  // X — 캐릭터 알약·헤더·배지
  await page.locator('[data-main-menu="x"]').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 51, 'X 51컷');
  assert.deepEqual(await page.locator('[data-group-header] [data-group-title]').allInnerTexts(), [
    '은발 영애', '히메컷', '크림슨 머리핀', '안경 보브', '바이올렛', '1인 캐릭터'
  ], '전체 보기에 캐릭터 헤더 6개');
  assert.match(await page.locator('[data-group-header="ch-solo"]').innerText(), /· 36컷/);
  assert.equal(await page.locator('[data-group-badge="ch-solo"]').count(), 36);
  assert.deepEqual(
    (await page.locator('#filter-pills button').allInnerTexts()).slice(0, 7),
    ['전체 (51)', '은발 영애 (6)', '히메컷 (4)', '크림슨 (2)', '안경 보브 (2)', '바이올렛 (1)', '1인 캐릭터 (36)'],
    '캐릭터 알약'
  );
  await page.locator('#filter-pills').getByRole('button', { name: '히메컷 (4)' }).click();
  assert.equal(await page.locator('#prompt-grid article').count(), 4);
  assert.equal(await page.locator('[data-group-header]').count(), 0);
  assert.match(await page.locator('[data-group-header]').count() === 0 ? 'ok' : 'x', /ok/);

  // 검색도 캐릭터 이름으로 걸린다
  await page.locator('#filter-pills').getByRole('button', { name: /^전체/ }).click();
  await page.locator('#search-input').fill('은발 영애');
  assert.equal(await page.locator('#prompt-grid article').count(), 6, '캐릭터 이름 검색 6컷');
  await page.locator('#clear-search-btn').click();
  assert.equal(await page.locator('#prompt-grid article').count(), 51);
  assert.deepEqual(errors, []);
});

test('업로드용 TXT 내보내기는 작품·캐릭터 소제목을 넣는다', async t => {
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
  assert.match(text, /^# 업로드용 - 크랙 업로드용 \(108개\)/, '제목 줄');
  assert.match(text, /## 작품 · 여사친이 계약연애를 제안했다/, 'B안 소제목');
  assert.match(text, /## 작품 · 몰락 영지의 영주가 되었다/, 'C안 소제목');
  assert.equal((text.match(/^## 작품 · /gm) ?? []).length, 2, '작품 소제목 2개');
  assert.equal((text.match(/^### \[/gm) ?? []).length, 108, '카드 108장');
});
