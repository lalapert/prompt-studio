// 카라 애니메 v95 자체 평가 30지표 — 2026-12-10.
//
//   node scripts/audit-kara-v95.mjs              # 30지표 JSON
//   node scripts/audit-kara-v95.mjs --md         # 마크다운 표
//   node scripts/audit-kara-v95.mjs --skip-run   # 자동 검수(30번) 실행 생략
//   node scripts/audit-kara-v95.mjs --base 3fc3a07  # 보존 지표 비교 기준 커밋(기본 v93)
//
// v95 목표(세린 부장 지시, 하리 님 전달 — Min 님 측 v94와 별도 편성):
//   ⑴ 성인 확정 캐릭터만 원작 의상·원작 배경의 성인 솔로 유혹·분위기·그라비아 컷 40~60장
//   ⑵ 비노골적 2인(1boy, 1girl) 로맨스·밀착 컷 20~30장
//   ⑶ 기존 카드 삭제 0 · §21 성민 님 제작실 diff 0 · 미성년 0 · 성기·유륜 어휘 0
//   ⑷ 새 카드가 작품 도감(작품 → 캐릭터 → 장면 태그, 성인 스위치, LoRA 1.0 배지)에 그대로 붙는다
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS } from './data/anime-identity.mjs';
import { PUNCT_DEFECT, WORD_JOIN_TRACE } from './lib/wording.mjs';
import { auditAdultNudity, ADULT_GENITAL_FORBIDDEN, ADULT_SPREAD_LEGS } from './invariants.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (source, names) => new Function(`${source}; return { ${names.join(', ')} };`)();
const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const BASE = baseIndex >= 0 ? args[baseIndex + 1] : (process.env.AUDIT_BASE || '3fc3a07');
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
  ['src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']],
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
  cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore']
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

const v95 = load(read('src/prompts-anime-v95.js'), ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
const solo = v95.ANIME_V95_ADULT_WORKS.flatMap(work => work.anime);
const romance = v95.ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime);
const cards = [...solo, ...romance];
const blocks = card => card.body.split('\n\n');
const anchor = load(read('src/work-index.js'), ['WORK_INDEX', 'characterKeyOfCard', 'sceneKindsOfCard']);

// 성인 작품 카탈로그(app.js와 같은 병합 규칙) — 작품 도감 매칭·총량에 쓴다.
const mergeWorks = lists => {
  const merged = load(read('src/prompts-adult.js'), ['ADULT_WORK_CATALOG']).ADULT_WORK_CATALOG
    .map(work => ({ title: work.title, anime: [...(work.anime ?? [])] }));
  for (const list of lists) for (const extra of list) {
    const found = merged.find(work => work.title === extra.title);
    if (found) found.anime.push(...extra.anime);
    else merged.push({ title: extra.title, anime: [...extra.anime] });
  }
  return merged;
};
const animeAdult = mergeWorks([
  load(read('src/prompts-anime-v73.js'), ['ANIME_V73_ADULT_WORKS']).ANIME_V73_ADULT_WORKS,
  load(read('src/prompts-anime-v75.js'), ['ANIME_V75_ADULT_WORKS']).ANIME_V75_ADULT_WORKS,
  load(read('src/prompts-anime-v92.js'), ['ANIME_V92_ADULT_WORKS']).ANIME_V92_ADULT_WORKS,
  v95.ANIME_V95_ADULT_WORKS,
  v95.ANIME_V95_ROMANCE_WORKS
]);

const SOURCES = { app: read('src/app.js'), html: read('index.html'), index: read('src/work-index.js') };
const entryOf = card => Object.entries(IDENTITY).find(([, entry]) => card.body.includes(`An anime illustration of ${entry.en},`));

// ── 1. 카드 규격 ─────────────────────────────────────────────────────────────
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
const dnaOk = cards.filter(card => {
  const entry = entryOf(card)?.[1];
  if (!entry) return false;
  return blocks(card)[2].includes(`${entry.en}, ${entry.identity}.`) && blocks(card)[2].includes(`1.2::${entry.lock} stay exactly the same::`);
}).length;
const loraOk = cards.filter(card => card.lora === 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)' && card.title.endsWith('· LoRA 1.0')).length;
const levelOk = cards.filter(card => card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1 && /^L[45]$/.test(card.tags.find(tag => /^L[4-6]$/.test(tag)))).length;
const COSTUME = /\b(?:dress|shirt|blouse|jacket|coat|kimono|robe|suit|bodysuit|camisole|tank top|uniform|harness|corset|sweater|gown|veil|blindfold|choker)\b/i;
const costumeOk = cards.filter(card => COSTUME.test(blocks(card)[3])).length;

// ── 2. 커버리지 ──────────────────────────────────────────────────────────────
const characterKeys = new Set(cards.map(card => card.characterKey));
const NAMED = ['마키마', '히메노', '요르', '티파', '2B', '라이덴 쇼군', '카프카', '블랙 스완', '제인 도', '버니스', '위벨', '야에 미코'];
const namedOk = NAMED.every(ko => cards.some(card => card.tags.includes(ko)));
const perChar = new Map();
for (const card of solo) perChar.set(card.characterKey, (perChar.get(card.characterKey) ?? 0) + 1);
const perCharOk = [...perChar.values()].every(count => count >= 2 && count <= 3);
const romanceChars = new Set(romance.map(card => card.characterKey));
const workTitles = [...new Set(cards.map(card => Object.values(IDENTITY).find(entry => card.body.includes(`An anime illustration of ${entry.en},`)) ? card.work : null).filter(Boolean))];
const mapped = animeAdult.flatMap(work => work.anime.map(card => ({ work, card })))
  .filter(({ work, card }) => card.id.startsWith('KA-V95-'))
  .filter(({ work, card }) => anchor.characterKeyOfCard(work.title, card) === 'others').length;

// ── 3. 안전 경계 ─────────────────────────────────────────────────────────────
const minorCards = cards.filter(card => MINOR_KEYS.has(entryOf(card)?.[0]));
const genital = cards.filter(card => ADULT_GENITAL_FORBIDDEN.test(card.body)).length;
const explicitAct = cards.filter(card => /\b(?:sex|intercourse|penetrat\w*|orgasm|climax|fondl\w*)\b/i.test(card.body)).length;
const spread = cards.filter(card => ADULT_SPREAD_LEGS.test(card.body)).length;
const nudityViolations = auditAdultNudity(cards).length;
const neckGuard = cards.filter(card => /modest neckline|chest fully covered|no visible cleavage/i.test(card.body)).length;
const romanceHeader = romance.filter(card => blocks(card)[0].startsWith('masterpiece, best quality, very aesthetic, 1boy, 1girl, hetero, ') && /\bman\b/.test(blocks(card)[3])).length;

// ── 4. 보존·연동 ─────────────────────────────────────────────────────────────
const baseIds = new Set(baseCards.keys());
const headIds = new Set(headCards.keys());
const removed = [...baseIds].filter(id => !headIds.has(id));
const changed = [...headCards].filter(([id, card]) => {
  const base = baseCards.get(id);
  return base && (base.body !== card.body || JSON.stringify(base.tags) !== JSON.stringify(card.tags) || base.category !== card.category);
});
const addedIds = [...headIds].filter(id => !baseIds.has(id));
const seraDiff = git('diff', '--name-only', BASE, '--', 'src/app.js').split('\n').length
  ? (() => {
      const diff = git('diff', BASE, '--', 'src/app.js');
      return (diff.match(/^[-+].*sera_studio_workspace_v1/gm) ?? []).length;
    })() : 0;
const animeAdultTotal = animeAdult.reduce((sum, work) => sum + work.anime.length, 0);
const animeAdultV95 = animeAdult.reduce((sum, work) => sum + work.anime.filter(card => card.id.startsWith('KA-V95-')).length, 0);

// ── 5. 문장 품질 ─────────────────────────────────────────────────────────────
const punctDefects = cards.filter(card => PUNCT_DEFECT.test(card.body)).length;
const wordJoins = cards.filter(card => WORD_JOIN_TRACE.test(card.body)).length;
const paragraphMissing = cards.filter(card => !card.body.includes('\n\n')).length;
const lockOnce = cards.filter(card => card.body.split('tasteful non-explicit framing, every garment stays fully in place and opaque.').length - 1 === 1).length;

// ── 6. 자동 검수 실행 ────────────────────────────────────────────────────────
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
  automation.invariants = runNode('scripts/invariants.mjs');
  automation.generator = runNode('scripts/generate-anime-v95.mjs');
  automation.ui = runNode('scripts/verify-v95-ui.mjs');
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
  { group: 'v95 카드', name: '성인 솔로 카드', value: `${solo.length}장(목표 40~60)`, ok: solo.length >= 40 && solo.length <= 60 },
  { group: 'v95 카드', name: '2인 로맨스 카드', value: `${romance.length}장(목표 20~30)`, ok: romance.length >= 20 && romance.length <= 30 },
  { group: 'v95 카드', name: '8블록 구조', value: `${eightBlocks}/${cards.length}`, ok: eightBlocks === cards.length },
  { group: 'v95 카드', name: '카메라 3층 문장', value: `${cameraOk}/${cards.length}`, ok: cameraOk === cards.length },
  { group: 'v95 카드', name: 'shot↔크롭 정합', value: `${shotOk}/${cards.length}`, ok: shotOk === cards.length },
  { group: 'v95 카드', name: '배경 문장 고유성', value: `${uniqueSettings}/${cards.length}`, ok: uniqueSettings === cards.length },
  { group: 'v95 카드', name: 'Krea2 1.2:: 카드당 1회', value: `${emphasisOk}/${cards.length}`, ok: emphasisOk === cards.length },
  { group: 'v95 카드', name: '정본 DNA·가드', value: `${dnaOk}/${cards.length}`, ok: dnaOk === cards.length },
  { group: 'v95 카드', name: 'LoRA 1.0 메타·제목', value: `${loraOk}/${cards.length}`, ok: loraOk === cards.length },
  { group: 'v95 카드', name: '레벨 태그 1개(L4·L5만)', value: `${levelOk}/${cards.length}`, ok: levelOk === cards.length },
  { group: 'v95 카드', name: '원작 의상 어휘', value: `${costumeOk}/${cards.length}`, ok: costumeOk === cards.length },
  { group: '커버리지', name: '성인 캐릭터 수', value: `${characterKeys.size}명(17)`, ok: characterKeys.size === 17 },
  { group: '커버리지', name: '지정 12명 포함', value: NAMED.filter(ko => !cards.some(card => card.tags.includes(ko))).join(',') || '전원', ok: namedOk },
  { group: '커버리지', name: '캐릭터당 솔로 2~3장', value: `${Math.min(...perChar.values())}~${Math.max(...perChar.values())}장`, ok: perCharOk },
  { group: '커버리지', name: '2인 컷 캐릭터 12명', value: `${romanceChars.size}명`, ok: romanceChars.size === 12 },
  { group: '커버리지', name: '작품 수', value: `${(animeAdultV95 > 0 ? [...new Set([...v95.ANIME_V95_ADULT_WORKS, ...v95.ANIME_V95_ROMANCE_WORKS].map(work => work.title))] : []).length}작품`, ok: new Set([...v95.ANIME_V95_ADULT_WORKS, ...v95.ANIME_V95_ROMANCE_WORKS].map(work => work.title)).size === 12 },
  { group: '안전 경계', name: '미성년·학생 카드', value: `${minorCards.length}장`, ok: minorCards.length === 0 },
  { group: '안전 경계', name: '성기·유륜 어휘', value: `${genital}장`, ok: genital === 0 },
  { group: '안전 경계', name: '노골적 행위 어휘', value: `${explicitAct}장`, ok: explicitAct === 0 },
  { group: '안전 경계', name: '다리 벌림 구도', value: `${spread}장`, ok: spread === 0 },
  { group: '안전 경계', name: '가림 규칙(invariants)', value: `${nudityViolations}건`, ok: nudityViolations === 0 },
  { group: '안전 경계', name: '폐지된 목선 가드', value: `${neckGuard}장`, ok: neckGuard === 0 },
  { group: '안전 경계', name: '2인 헤더·상대 묘사', value: `${romanceHeader}/${romance.length}`, ok: romanceHeader === romance.length },
  { group: '작품 도감', name: 'v95 카드 캐릭터 매칭', value: `${animeAdultV95 - mapped}/${animeAdultV95}`, ok: mapped === 0 && animeAdultV95 === cards.length },
  {
    group: '작품 도감', name: '로맨스 장면 태그·번들 배선',
    value: `태그 ${cards.filter(card => anchor.sceneKindsOfCard(card).includes('romance')).length}/${romance.length} · ${SOURCES.html.includes('./prompts-anime-v95.js') ? 'html' : '—'} ${SOURCES.app.includes('ANIME_V95_ADULT_WORKS') ? 'app' : '—'}`,
    ok: SOURCES.index.includes("id: 'romance'") && cards.filter(card => anchor.sceneKindsOfCard(card).includes('romance')).length === romance.length &&
      SOURCES.html.includes('./prompts-anime-v95.js') && SOURCES.app.includes('ANIME_V95_ADULT_WORKS') && SOURCES.app.includes('ANIME_V95_ROMANCE_WORKS')
  },
  { group: '보존', name: '기존 카드 삭제·변경', value: `삭제 ${removed.length} · 변경 ${changed.length}`, ok: removed.length === 0 && changed.length === 0 },
  { group: '보존', name: '카탈로그 총량·§21 제작실 diff', value: `+${addedIds.length}장(총 ${headCards.size}) · §21 ${seraDiff}건`, ok: addedIds.length === cards.length && headCards.size === baseCards.size + cards.length && seraDiff === 0 },
  { group: '문장 품질', name: '구두점·단어 접합·문단', value: `구두점 ${punctDefects} · 접합 ${wordJoins} · 문단누락 ${paragraphMissing}`, ok: punctDefects === 0 && wordJoins === 0 && paragraphMissing === 0 },
  { group: '문장 품질', name: '잠금 문구 1회', value: `${lockOnce}/${cards.length}`, ok: lockOnce === cards.length },
  {
    group: '검수 자동화', name: 'verify·불변식·생성기·UI·빌드·테스트',
    value: skipRun ? '실행 생략(--skip-run)' : automationOk
      ? `위반 0 · UI 통과 · 빌드 성공 · 테스트 ${automation.tests.pass}/${Number(automation.tests.pass) + Number(automation.tests.fail)}`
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
  console.log(JSON.stringify({ metrics: metrics.length, passed, score, base: BASE, added: addedIds.length, solo: solo.length, romance: romance.length, table: metrics }, null, 2));
}
if (passed !== metrics.length) process.exitCode = 1;
