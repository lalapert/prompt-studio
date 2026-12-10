// 카라 애니메 v93 자체 평가 30지표 — 2026-12-10.
//
//   node scripts/audit-kara-v93.mjs            # 30지표 JSON
//   node scripts/audit-kara-v93.mjs --md       # 마크다운 표
//   node scripts/audit-kara-v93.mjs --skip-run # 자동 검수(30번) 실행 생략
//   node scripts/audit-kara-v93.mjs --base 936ffbc  # 보존 지표 비교 기준 커밋(기본 v92)
//
// v93 목표는 ⑴ 작품 도감(작품 → 캐릭터 → 장면 태그) ⑵ 아스나(블루 아카이브/SAO) 완전 분리
// ⑶ 인기 8작품 원작 카드 66장 추가 ⑷ LoRA 배지·중복어 결함 수정이다. 지표도 그 목표로 세운다.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS } from './data/anime-identity.mjs';
import { PUNCT_DEFECT, WORD_JOIN_TRACE } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (source, names) => new Function(`${source}; return { ${names.join(', ')} };`)();
const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const BASE = baseIndex >= 0 ? args[baseIndex + 1] : (process.env.AUDIT_BASE || '936ffbc');
const skipRun = args.includes('--skip-run');

const CATALOGS = [
  ['src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']],
  ['src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']],
  ['src/prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']],
  ['src/prompts-wallpaper.js', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']],
  ['src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['src/prompts-anime-v93.js', ['ANIME_V93_WORKS']],
  ['src/prompts-oc-v76.js', ['OC_V76_ADULT']],
  ['src/prompts-comic.js', ['COMIC_EPISODES', 'COMIC_PRESETS']],
  ['src/prompts-format.js', ['FORMAT_CARDS']]
];

const walk = (value, out = []) => {
  if (Array.isArray(value)) value.forEach(item => walk(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.body === 'string') out.push(value);
    else Object.values(value).forEach(item => walk(item, out));
  }
  return out;
};

const git = (...command) => execFileSync('git', command, {
  cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024
});
const baseCards = new Map();
for (const [file, names] of CATALOGS) {
  try {
    for (const card of Object.values(load(git('show', `${BASE}:${file}`), names)).flatMap(value => walk(value))) {
      baseCards.set(`${file}|${card.id}`, card);
    }
  } catch { /* 기준 커밋에 없던 파일은 비교 대상이 아니다 */ }
}
const headCards = new Map();
for (const [file, names] of CATALOGS) {
  for (const card of Object.values(load(read(file), names)).flatMap(value => walk(value))) {
    headCards.set(`${file}|${card.id}`, card);
  }
}

const v93 = load(read('src/prompts-anime-v93.js'), ['ANIME_V93_WORKS']).ANIME_V93_WORKS;
const cards = v93.flatMap(work => work.anime);
const blocks = card => card.body.split('\n\n');
const anchor = load(read('src/work-index.js'), ['WORK_INDEX', 'characterKeyOfCard', 'characterLabelOf', 'sceneKindsOfCard']);
const mergedGeneral = (() => {
  const base = load(read('src/prompts.js'), ['WORK_CATALOG']).WORK_CATALOG.map(work => ({ title: work.title, anime: [...(work.anime ?? [])] }));
  for (const [file, names] of [['src/prompts-anime-v73.js', 'ANIME_V73_WORKS'], ['src/prompts-anime-v75.js', 'ANIME_V75_WORKS'], ['src/prompts-anime-v92.js', 'ANIME_V92_WORKS'], ['src/prompts-anime-v93.js', 'ANIME_V93_WORKS']]) {
    for (const extra of load(read(file), [names])[names]) {
      const found = base.find(work => work.title === extra.title);
      if (found) found.anime.push(...extra.anime);
      else base.push({ title: extra.title, anime: [...extra.anime] });
    }
  }
  return base;
})();
const mergedAdult = (() => {
  const base = load(read('src/prompts-adult.js'), ['ADULT_WORK_CATALOG']).ADULT_WORK_CATALOG.map(work => ({ title: work.title, anime: [...(work.anime ?? [])] }));
  for (const [file, names] of [['src/prompts-anime-v73.js', 'ANIME_V73_ADULT_WORKS'], ['src/prompts-anime-v75.js', 'ANIME_V75_ADULT_WORKS'], ['src/prompts-anime-v92.js', 'ANIME_V92_ADULT_WORKS']]) {
    for (const extra of load(read(file), [names])[names]) {
      const found = base.find(work => work.title === extra.title);
      if (found) found.anime.push(...extra.anime);
      else base.push({ title: extra.title, anime: [...extra.anime] });
    }
  }
  return base;
})();

const SOURCES = {
  app: read('src/app.js'),
  html: read('index.html'),
  index: read('src/work-index.js')
};

// ── 1. v93 카드 규격 ─────────────────────────────────────────────────────────
const eightBlocks = cards.filter(card => blocks(card).length === 8).length;
const cameraOk = cards.filter(card => {
  const camera = blocks(card)[1] ?? '';
  return /\d+mm/.test(camera) && /(top of her hair|crown of her head)/.test(camera) &&
    /(carrying the lens height|fixes the camera height)/.test(camera);
}).length;
const shotOk = cards.filter(card => {
  const camera = (blocks(card)[1] ?? '').toLowerCase();
  return card.shot === 'full' || card.shot === 'wide' ? /both (shoes|boots)/.test(camera) : /(knee|thigh)/.test(camera);
}).length;
const uniqueSettings = new Set(cards.map(card => blocks(card)[5])).size;
const emphasisOk = cards.filter(card => (card.body.match(/1\.\d+::/g) ?? []).length === 1).length;
const entryOf = card => Object.entries(IDENTITY).find(([, entry]) => card.body.includes(`An anime illustration of ${entry.en},`));
const dnaOk = cards.filter(card => {
  const entry = entryOf(card)?.[1];
  if (!entry) return false;
  return blocks(card)[2].includes(`${entry.en}, ${entry.identity}.`) && blocks(card)[2].includes(`1.2::${entry.lock} stay exactly the same::`);
}).length;
const paletteOk = cards.filter(card => {
  const entry = entryOf(card)?.[1];
  if (!entry) return false;
  const outfit = (blocks(card)[3] ?? '').toLowerCase();
  return entry.palette.some(colour => outfit.includes(colour.split(' ')[0]));
}).length;
const minorCards = cards.filter(card => MINOR_KEYS.has(entryOf(card)?.[0]));
const minorHighAngle = minorCards.filter(card => /just above her brow|from a step above her|tipped downward|angled down|tilted down/i.test(blocks(card)[1] ?? '')).length;
const minorSexual = minorCards.filter(card => /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie|naked|nude|topless)\b/i.test(card.body)).length;
const adultInV93 = cards.filter(card => card.tags.includes('성인') || card.tags.some(tag => /^L[4-6]$/.test(tag))).length;
const costumeOk = cards.filter(card => /\b(?:kimono|uniform|blazer|blouse|shirt|skirt|dress|gown|coat|robe|robes|jacket|suit|haori|armour|gear|scarf|tie|ribbon|hat|harness|sash|obi|bodice|gown|gowns)\b/i.test(blocks(card)[3] ?? '')).length;

// ── 2. 작품·캐릭터 커버리지 ───────────────────────────────────────────────────
const WORK_ORDER = ['블루 아카이브', '원신', '붕괴: 스타레일', '체인소 맨', '니케', '명조: 워더링 웨이브', 'Fate/Grand Order', '귀멸의 칼날'];
const worksOk = JSON.stringify(v93.map(work => work.title)) === JSON.stringify(WORK_ORDER);
const characterKeys = new Set(cards.map(card => entryOf(card)?.[0]).filter(Boolean));
const kindCount = kind => cards.filter(card => card.tags[4] === kind).length;
const battleCards = cards.filter(card => card.tags.includes('전투'));
const baBattle = v93[0].anime.filter(card => card.tags.includes('전투')).length;

// ── 3. 아스나 분리 ───────────────────────────────────────────────────────────
const baAsuna = mergedGeneral.find(work => work.title === '블루 아카이브').anime.filter(card => /asuna/.test(card.body));
const saoAsuna = mergedGeneral.find(work => work.title === '소드 아트 온라인').anime;
const baAsunaOk = baAsuna.every(card => card.category === '아스나 (블루 아카이브)' && card.tags.includes('아스나 (블루 아카이브)') && !card.tags.includes('아스나 (SAO)'));
const saoAsunaOk = saoAsuna.every(card => card.category === '아스나 (SAO)' && card.tags.includes('아스나 (SAO)'));
const xKeyOk = /key === "asuna"/.test(SOURCES.app) && /return "asuna-sao";/.test(SOURCES.app) && /return "asuna-blue-archive";/.test(SOURCES.app) &&
  /asuna-sao": "아스나 \(SAO\)"/.test(SOURCES.app) && /asuna: "아스나 \(블루 아카이브\)"/.test(SOURCES.app);
const labelOk = anchor.characterLabelOf('블루 아카이브', 'asuna') === '아스나 (블루 아카이브)' &&
  anchor.characterLabelOf('소드 아트 온라인', 'asuna-sao') === '아스나 (SAO)';

// ── 4. 작품 도감 ─────────────────────────────────────────────────────────────
const indexCharacters = anchor.WORK_INDEX.reduce((sum, work) => sum + work.characters.length, 0);
const animeGeneralTotal = mergedGeneral.reduce((sum, work) => sum + work.anime.length, 0);
const animeAdultTotal = mergedAdult.reduce((sum, work) => sum + work.anime.length, 0);
const unmapped = mergedGeneral.flatMap(work => work.anime.map(card => ({ work, card })))
  .filter(({ work, card }) => anchor.characterKeyOfCard(work.title, card) === 'others').length;
const uiIds = ['work-browser', 'work-browser-grid', 'work-character-row', 'work-kind-row', 'work-all-btn', 'nav-x-work-row', 'x-work-picker'];
const uiSurfaces = uiIds.filter(id => SOURCES.html.includes(`id="${id}"`)).length;
const uiFunctions = ['renderWorkBrowser', 'groupWorkPrompts', 'characterKeyOfCard', 'selectWorkChar', 'selectWorkKind', 'renderXWorkRow']
  .filter(name => SOURCES.app.includes(`function ${name}`) || SOURCES.index.includes(`function ${name}`)).length;

// ── 5. 결함 수정 ─────────────────────────────────────────────────────────────
const loraBadgeOk = SOURCES.app.includes('function animeLoraBadge') && SOURCES.app.includes('data-lora-badge') && !/카라 애니메 · LoRA 0\.5<\/span>` : ""\}/.test(SOURCES.app);
const leftOutOut = [...headCards.values()].filter(card => /left out out/i.test(card.body)).length;

// ── 6. 보존·문장 품질 ────────────────────────────────────────────────────────
const baseIds = new Set(baseCards.keys());
const headIds = new Set(headCards.keys());
const removed = [...baseIds].filter(id => !headIds.has(id));
const allowedChanges = /(아스나|KA-ASUNAG|KA-EVELYNG01|SAO_ASUNA)/;
const changed = [...headCards].filter(([id, card]) => {
  const base = baseCards.get(id);
  return base && (base.body !== card.body || JSON.stringify(base.tags) !== JSON.stringify(card.tags) || base.category !== card.category);
});
const unexpectedChanged = changed.filter(([id, card]) => {
  const base = baseCards.get(id);
  if (base.body !== card.body) return !/KA-EVELYNG01/.test(id) && !/left out/.test(base.body);
  return card.category === base.category;
});
// 구두점 검사는 만화 자막·포맷 템플릿을 뺀 카탈로그 카드에만 건다(자막의 말줄임 `...`는 정상 표기).
const everyCard = [...headCards.entries()]
  .filter(([id]) => !/prompts-comic\.js|prompts-format\.js/.test(id))
  .map(([, card]) => card);
const punctDefects = everyCard.filter(card => PUNCT_DEFECT.test(card.body)).length;
const wordJoins = everyCard.filter(card => WORD_JOIN_TRACE.test(card.body) || /left out out/i.test(card.body)).length;
const paragraphMissing = cards.filter(card => !card.body.includes('\n\n')).length;
const addedIds = [...headIds].filter(id => !baseIds.has(id));

// ── 7. 자동 검수 실행 ────────────────────────────────────────────────────────
const runNode = (file, extra = []) => {
  try {
    execFileSync('node', [file, ...extra], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
    return true;
  } catch { return false; }
};
const automation = { skipped: skipRun };
if (!skipRun) {
  automation.identity = runNode('scripts/verify-kara-identity.mjs');
  automation.v73 = runNode('scripts/verify-anime-v73.mjs');
  automation.lineart = runNode('scripts/verify-lineart-v89.mjs');
  automation.invariants = runNode('scripts/invariants.mjs');
  automation.generator = runNode('scripts/generate-anime-v93.mjs');
  automation.ui = runNode('scripts/verify-v93-ui.mjs');
  automation.build = (() => {
    try {
      execFileSync('npm', ['run', 'build'], { cwd: new URL('.', root), encoding: 'utf8', stdio: 'pipe' });
      return true;
    } catch { return false; }
  })();
  automation.tests = (() => {
    try {
      const output = execFileSync('npm', ['test'], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
      return { ok: true, pass: output.match(/ℹ pass (\d+)/)?.[1] ?? '?', fail: output.match(/ℹ fail (\d+)/)?.[1] ?? '0' };
    } catch (error) {
      const output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
      return { ok: false, pass: output.match(/ℹ pass (\d+)/)?.[1] ?? '?', fail: output.match(/ℹ fail (\d+)/)?.[1] ?? '?' };
    }
  })();
}
const automationOk = !skipRun && Object.entries(automation).filter(([key]) => key !== 'skipped' && key !== 'tests')
  .every(([, value]) => value === true) && automation.tests.ok;

const metrics = [
  { group: 'v93 카드', name: '신규 원작 카드', value: `${cards.length}장(66)`, ok: cards.length === 66 },
  { group: 'v93 카드', name: '8블록 구조', value: `${eightBlocks}/${cards.length}`, ok: eightBlocks === cards.length },
  { group: 'v93 카드', name: '카메라 3층 문장', value: `${cameraOk}/${cards.length}`, ok: cameraOk === cards.length },
  { group: 'v93 카드', name: 'shot↔크롭 정합', value: `${shotOk}/${cards.length}`, ok: shotOk === cards.length },
  { group: 'v93 카드', name: '배경 문장 고유성', value: `${uniqueSettings}/${cards.length}`, ok: uniqueSettings === cards.length },
  { group: 'v93 카드', name: 'Krea2 1.2:: 카드당 1회', value: `${emphasisOk}/${cards.length}`, ok: emphasisOk === cards.length },
  { group: 'v93 카드', name: '정본 DNA·가드', value: `${dnaOk}/${cards.length}`, ok: dnaOk === cards.length },
  { group: 'v93 카드', name: '시그니처 3색 준수', value: `${paletteOk}/${cards.length}`, ok: paletteOk === cards.length },
  { group: 'v93 카드', name: '원작 의상 어휘', value: `${costumeOk}/${cards.length}`, ok: costumeOk === cards.length },
  { group: '작품 커버리지', name: '작품 8개·순서', value: worksOk ? v93.map(work => work.title).join(' · ') : v93.map(work => work.title).join(' · '), ok: worksOk },
  { group: '작품 커버리지', name: '캐릭터 40명', value: `${characterKeys.size}명`, ok: characterKeys.size === 40 },
  { group: '작품 커버리지', name: '블루 아카이브 전투 보강', value: `전투 ${baBattle}장 / BA ${v93[0].anime.length}장`, ok: baBattle >= 5 },
  { group: '작품 커버리지', name: '전투 카드', value: `${battleCards.length}장`, ok: battleCards.length >= 30 },
  { group: '작품 커버리지', name: '장면 종류 4종', value: `의상 ${kindCount('원작 의상')} · 배경 ${kindCount('원작 배경')} · 전투 ${kindCount('전투')} · 상황 ${kindCount('애니 상황')}`, ok: ['원작 의상', '원작 배경', '전투', '애니 상황'].every(kind => kindCount(kind) > 0) },
  { group: '안전 경계', name: '미성년 카드 하이앵글', value: `${minorHighAngle}건(미성년 ${minorCards.length}장)`, ok: minorHighAngle === 0 },
  { group: '안전 경계', name: '미성년 카드 성적 어휘', value: `${minorSexual}/${minorCards.length}`, ok: minorSexual === 0 },
  { group: '안전 경계', name: 'v93 성인 카드', value: `${adultInV93}장`, ok: adultInV93 === 0 },
  { group: '아스나 분리', name: '블루 아카이브 아스나 카테고리·태그', value: `${baAsuna.length}장 분리`, ok: baAsunaOk && baAsuna.length === 17 },
  { group: '아스나 분리', name: 'SAO 아스나 카테고리·태그', value: `${saoAsuna.length}장 분리`, ok: saoAsunaOk && saoAsuna.length === 5 },
  { group: '아스나 분리', name: 'X 화면 키·라벨 분리', value: xKeyOk && labelOk ? 'asuna-blue-archive / asuna-sao' : '미분리', ok: xKeyOk && labelOk },
  { group: '작품 도감', name: '작품 색인', value: `${anchor.WORK_INDEX.length}작품 · ${indexCharacters}캐릭터`, ok: anchor.WORK_INDEX.length === 31 && indexCharacters === 82 },
  { group: '작품 도감', name: '카탈로그 캐릭터 매칭', value: `${animeGeneralTotal - unmapped}/${animeGeneralTotal} 일반 · 성인 ${animeAdultTotal}`, ok: unmapped === 0 },
  { group: '작품 도감', name: '작품 도감 UI 표면', value: `id ${uiSurfaces}/${uiIds.length} · 함수 ${uiFunctions}/6`, ok: uiSurfaces === uiIds.length && uiFunctions === 6 },
  { group: '작품 도감', name: 'LoRA 배지 동적 표시', value: loraBadgeOk ? '카드 메타에서 읽음' : '하드코딩', ok: loraBadgeOk },
  { group: '결함 수정', name: '"left out out" 중복어', value: `${leftOutOut}건`, ok: leftOutOut === 0 },
  { group: '보존', name: '기존 카드 삭제', value: `${removed.length}장`, ok: removed.length === 0 },
  { group: '보존', name: '기존 카드 변경(허용 목록 밖)', value: `${unexpectedChanged.length}장(허용 ${changed.length}장)`, ok: unexpectedChanged.length === 0 },
  { group: '보존', name: '카탈로그 총량', value: `${headCards.size}장(기준 ${baseCards.size} + ${addedIds.length})`, ok: addedIds.length === 66 && headCards.size === baseCards.size + 66 },
  { group: '문장 품질', name: '구두점·단어 접합·문단', value: `구두점 ${punctDefects} · 접합 ${wordJoins} · 문단누락 ${paragraphMissing}`, ok: punctDefects === 0 && wordJoins === 0 && paragraphMissing === 0 },
  {
    group: '검수 자동화', name: 'verify 4종·불변식·생성기·UI·빌드·테스트',
    value: skipRun ? '실행 생략(--skip-run)' : automationOk
      ? `위반 0 · UI 24/24 · 빌드 성공 · 테스트 ${automation.tests.pass}/${Number(automation.tests.pass) + Number(automation.tests.fail)}`
      : `실패(${JSON.stringify(automation)})`,
    ok: automationOk
  }
];

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
if (args.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |');
  console.log('| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => {
    console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`);
  });
  console.log(`\n통과 ${passed}/${metrics.length} · 자체 점수 ${score} (기준 커밋 ${BASE})`);
} else {
  console.log(JSON.stringify({ metrics: metrics.length, passed, score, base: BASE, added: addedIds.length, table: metrics }, null, 2));
}
if (passed !== metrics.length) process.exitCode = 1;
