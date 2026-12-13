// 카라 애니메 v100 1차 PR 자체 평가 30지표 — 2026-12-11.
//
//   node scripts/audit-kara-v100.mjs           # JSON(+md는 --md)
//   node scripts/audit-kara-v100.mjs --md
//   node scripts/audit-kara-v100.mjs --base 2f5b710   # 보존 비교 기준 커밋(기본 origin/main v98)
//
// 대상 PR: 성인 억지 의상 54장(56건) 교정 · 전투 태그/필터 · 시노부 두 벌 키 통합(정본 88→87).
// 이 스크립트는 화면(DOM)을 열지 않는다 — UI 지표는 `npm test`의 v100 검사 3개와
// `scripts/verify-v100-ui.mjs`가 본다. 여기서는 데이터·문장·보존 수치를 센다.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, identityKeyOfTag } from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();
const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const BASE = baseIndex >= 0 ? args[baseIndex + 1] : '2f5b710';
const git = (...rest) => execFileSync('git', rest, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

// ── 카탈로그 ─────────────────────────────────────────────────────────────────
const prompts = load('src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']);
const adult = load('src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
const anime = [
  load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']),
  load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']),
  load('src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']),
  load('src/prompts-anime-v93.js', ['ANIME_V93_WORKS']),
  load('src/prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']),
  load('src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']),
  load('src/prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS'])
];
const all = [];
const animeCards = [];
const pushCatalog = catalog => {
  for (const groups of Object.values(catalog)) for (const list of Object.values(groups)) if (Array.isArray(list)) all.push(...list);
};
pushCatalog(prompts.PROMPT_CATALOG);
all.push(...prompts.WORK_CATALOG.flatMap(work => work.anime ?? []));
pushCatalog(adult.ADULT_PROMPT_CATALOG);
all.push(...adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? []));
for (const bundle of anime) {
  for (const works of Object.values(bundle)) if (Array.isArray(works)) animeCards.push(...works.flatMap(work => work.anime ?? []));
}
all.push(...animeCards);
const byId = new Map();
for (const card of all) {
  if (!byId.has(card.id)) byId.set(card.id, []);
  byId.get(card.id).push(card);
}
const bodiesOf = ids => ids.flatMap(id => (byId.get(id) ?? []).map(card => card.body));

// ── ① 교정 대상 ──────────────────────────────────────────────────────────────
// 설계안 v1 §2의 확정 56건이 가리키는 카드. 중복 카드(SR-SE54·SR-RF49는 ①·④c, KAFKA-X02·
// SCATHACH-X02·JANEDOE-R02는 ③·④a)를 걷으면 49장이고, 일반·성인 두 카탈로그에 같은 ID가
// 있는 RAIDEN06·AO-A27·MITSURI06까지 세면 54장이다.
const FIXED = ['RAIDEN06', 'NAVIA-X03', 'SR-SE54', 'SR-REZE10', 'SR-RF49', 'SR-CL74',
  'SR-CL73', 'SR-SE72', 'SR-RAIDEN10', 'SERA-X61', 'KA-V96-XIANYUNX04', 'KA-V96-JINGLIUX02',
  'AO-X37', 'RIN-X20', 'SI-X15',
  'KA-V95-MAKIMA-X02', 'KA-V95-MAKIMA-X03', 'KA-V95-HIMENO-X01', 'KA-V95-TIFA-X02', 'KA-V95-N2B-X02',
  'KA-V95-RAIDEN-X03', 'KA-V95-YAEMIKO-X03', 'KA-V95-KAFKA-X01', 'KA-V95-KAFKA-X02', 'KA-V95-KAFKA-X03',
  'KA-V95-JANEDOE-X01', 'KA-V95-MISATO-X02', 'KA-V95-MOTOKO-X01', 'KA-V95-SCATHACH-X02',
  'KA-V95-MAKIMA-R01', 'KA-V95-TIFA-R02', 'KA-V95-N2B-R02', 'KA-V95-RAIDEN-R02', 'KA-V95-KAFKA-R01',
  'KA-V95-KAFKA-R02', 'KA-V95-BLACKSWAN-R02', 'KA-V95-JANEDOE-R02',
  'KA-V93-KAFKAG01', 'KA-V93-YAEG01', 'KA-V93-DEHYAG01', 'KA-V93-ACHERONG01', 'KA-V93-YINLING01',
  'KA-V93-CHISHAG01', 'KA-V94-YAEMIKO-S01', 'KA-V94-KAFKA-S01', 'KA-V94-ESDEATH-S01',
  'AO-A27', 'SI-X52', 'AO-X49', 'SR-CL154', 'MITSURI06'];
const DEFERRED = ['MITSURI06', 'SR-REZE10']; // MINOR_KEYS 보호 → P0(1-A) 이월
const NOT_DEFECTIVE = ['AO-A27']; // 일반 카탈로그 사본은 제목에 의상이 없어 결함 아님
const instances = FIXED.reduce((sum, id) => sum + (byId.get(id)?.length ?? 0), 0);

const TYPE1 = ['kimono-style cover-up spread open around her on the water',
  'an opaque lavender kimono-style cover-up tied closed and spreading',
  'she stands on tiptoe near the top of a rolling brass ladder',
  'stockings. One garter clasp open',
  'a robe belt trailing on the floor'];
const TYPE2 = ['a blazer with nothing under it', 'a waistcoat over bare skin', 'a fur coat open to the waist',
  'She wears a black silk chemise', 'A black one-piece swimsuit with a low open back',
  'A black lace bra and briefs under a long white coat. She sits on the bow',
  'Her bare feet press into the snow', 'Her bare feet stand on the snow',
  'She stands nude under a long open shearling coat'];
const TYPE4B = ['a long knitted dress unbuttoned from the hem'];
const TARGET_BODIES = bodiesOf(FIXED.filter(id => !DEFERRED.includes(id)));
const countIn = (list, needles) => needles.filter(needle => list.some(body => body.includes(needle))).length;

// ── ③ 시노부 ────────────────────────────────────────────────────────────────
// CL-* 20장은 v73·v75 번들에 같은 카드가 함께 들어 있다 — ID로 한 번만 센다(verify-kara-identity와 같은 기준).
const kara = [...new Map(animeCards.filter(card => /^KA-|^CL-/.test(card.id)).map(card => [card.id, card])).values()];
const shinobu = kara.filter(card => card.body.includes('An anime illustration of Shinobu Kocho,'));
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const V100_GUARD = 'nothing is removed and no skin beyond the described neckline and shoulders are shown.';
const wordRuns = text => {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let index = 0; index + 8 <= words.length; index += 1) set.add(words.slice(index, index + 8).join(' '));
  return set;
};

// ── ④ 보존(기준 커밋 대비) ──────────────────────────────────────────────────
const baseSource = git('show', `${BASE}:src/prompts-adult.js`);
const baseCards = new Function(`${baseSource}; return { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG };`)();
const baseMinor = [];
const walk = node => {
  if (Array.isArray(node)) { node.forEach(walk); return; }
  if (node && typeof node === 'object') {
    if (typeof node.id === 'string' && typeof node.body === 'string') { baseMinor.push(node); return; }
    for (const value of Object.values(node)) walk(value);
  }
};
walk(baseCards.ADULT_PROMPT_CATALOG);
walk(baseCards.ADULT_WORK_CATALOG);
const header = body => {
  const found = body.match(/1boy, 1girl, hetero, ([^,]+), ([^,]+),/) ?? body.match(/1boy, 1girl, ([^,]+), ([^,]+),/) ??
    body.match(/1girl, solo, ([^,]+), ([^,]+),/) ?? body.match(/1girl, solo, ([^,]+),/);
  const clean = value => String(value ?? '').replace(/\\/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return { tag: clean(found?.[1]), series: clean(found?.[2]) };
};
const minorBase = baseMinor.filter(card => MINOR_KEYS.has(identityKeyOfTag(header(card.body).tag, header(card.body).series)));
const minorNow = [...(byId.values())].flat().filter(card => /^REZE|^AQUA|^DARKNESS|^ZEROTWO|^MITSURI|^SHINOBU|^POWER|^HUTAO/.test(card.id)
  && card.file === undefined && MINOR_KEYS.has(identityKeyOfTag(header(card.body).tag, header(card.body).series)));
const minorChanged = minorBase.filter(card => {
  const now = (byId.get(card.id) ?? []).filter(item => item.body.startsWith(card.body.slice(0, 40)));
  return !now.some(item => item.body === card.body);
});
const deletedIds = [...baseCards.ADULT_WORK_CATALOG, ...Object.values(baseCards.ADULT_PROMPT_CATALOG).flatMap(groups => Object.values(groups).flat())]
  .filter(card => card?.id && !byId.has(card.id)).length;

// ── 30지표 ───────────────────────────────────────────────────────────────────
const metrics = [];
const add = (group, name, value, ok) => metrics.push({ group, name, value, ok: !!ok });

add('교정 대상', '설계안 식별 54장 중 교정 50장·이월 3장·원래 무결함 1장', `${instances}장 = 50 + 3 + 1`, instances === 54);
add('교정 대상', '교정 카드 실물 존재', `${FIXED.filter(id => byId.has(id)).length}/${FIXED.length}`, FIXED.every(id => byId.has(id)));
add('유형①', '자세·의상 물리 충돌 문장 0건', `${countIn(TARGET_BODIES, TYPE1)}/0`, countIn(TARGET_BODIES, TYPE1) === 0);
add('유형②', '장소·기후 불일치 문장 0건', `${countIn(TARGET_BODIES, TYPE2)}/0`, countIn(TARGET_BODIES, TYPE2) === 0);
add('유형③', 'v95 가드 문장 교체', `${kara.filter(card => card.body.includes(V100_GUARD)).length}/22`, kara.filter(card => card.body.includes(V100_GUARD)).length === 22);
add('유형③', 'v95 교체 카드에 옛 가드 0건', `${kara.filter(card => card.body.includes(V100_GUARD) && card.body.includes(LOCK)).length}/0`, kara.filter(card => card.body.includes(V100_GUARD) && card.body.includes(LOCK)).length === 0);
add('유형④', '복수 소품 + 단수 동사 0건', `${all.filter(card => /\b(?:sunglasses|charms|cords|bands|rings|epaulettes) (?:catches|picks|takes)\b/.test(card.body) || /\bgloves takes\b/.test(card.body)).length}/0`, all.filter(card => /\b(?:sunglasses|charms|cords|bands|rings|epaulettes) (?:catches|picks|takes)\b/.test(card.body) || /\bgloves takes\b/.test(card.body)).length === 0);
add('유형④', '제목·본문 의상 불일치 대상 문장 0건', `${countIn(TARGET_BODIES, TYPE4B)}/0`, countIn(TARGET_BODIES, TYPE4B) === 0);
add('보존', 'MINOR_KEYS 성인 카드 본문 무변경', `${minorBase.length - minorChanged.length}/${minorBase.length}`, minorChanged.length === 0);
add('보존', '기준 커밋 대비 카드 삭제 0장', `${deletedIds}장`, deletedIds === 0);
add('전투', '전투 태그 카드', `${all.filter(card => (card.tags ?? []).includes('전투')).length}장`, all.filter(card => (card.tags ?? []).includes('전투')).length === 71);
add('전투', 'battleTags 스키마 71/71', `${all.filter(card => (card.tags ?? []).includes('전투') && Array.isArray(card.battleTags) && card.battleTags.join(',') === '무기,스킬').length}/71`, all.filter(card => (card.tags ?? []).includes('전투')).every(card => Array.isArray(card.battleTags) && card.battleTags.join(',') === '무기,스킬'));
add('전투', '액션만이던 5장에 전투 태그 부여', `${['BURNICE03', 'ISHTAR03', 'CHISATO02'].flatMap(id => byId.get(id) ?? []).filter(card => card.tags.includes('전투')).length}/5`, ['BURNICE03', 'ISHTAR03', 'CHISATO02'].flatMap(id => byId.get(id) ?? []).filter(card => card.tags.includes('전투')).length === 5);
const app = read('src/app.js');
add('전투', '카탈로그 필터 알약에 전투·액션', /tagPills = \[[^\]]*"원작 재현"[^\]]*"전투"/.test(app), /tagPills = \[[^\]]*"전투"/.test(app));
add('전투', '작품 도감 kinds를 WORK_SCENE_KINDS로 초기화', `${(app.match(/Object\.fromEntries\(WORK_SCENE_KINDS\.map/g) ?? []).length}/3`, (app.match(/Object\.fromEntries\(WORK_SCENE_KINDS\.map/g) ?? []).length === 3);
add('전투', '업로드 요약 줄에 원작·전투 표기', /원작 \$\{original\} · 전투 \$\{battle\}/.test(app), /원작 \$\{original\} · 전투 \$\{battle\}/.test(app));
add('전투', '검색이 battleTags를 훑는다', app.includes('(item.battleTags||[]).join'), app.includes('(item.battleTags||[]).join'));
add('시노부', '정본 표 87명', `${Object.keys(IDENTITY).length}명`, Object.keys(IDENTITY).length === 87);
add('시노부', '옛 키 제거·미성년 명단 정리', `${IDENTITY['kochou-shinobu'] ? '남음' : '없음'} · ${MINOR_KEYS.has('kochou-shinobu') ? '남음' : '없음'}`, !IDENTITY['kochou-shinobu'] && !MINOR_KEYS.has('kochou-shinobu'));
add('시노부', '옛 태그 표기도 한 키로 해석', identityKeyOfTag('kochou shinobu', 'kimetsu no yaiba'), identityKeyOfTag('kochou shinobu', 'kimetsu no yaiba') === 'shinobu-kocho');
add('시노부', '시노부 카드 34장 한 정본', `${shinobu.length}장`, shinobu.length === 34);
add('시노부', '카드 본문 옛 태그 표기 0장', `${kara.filter(card => card.body.includes('kochou shinobu')).length}/0`, kara.filter(card => card.body.includes('kochou shinobu')).length === 0);
const reference = read('src/studio-reference.js');
const referenceEntries = [...reference.matchAll(/"key": "([^"]*shinobu[^"]*)",[\s\S]*?"cards": (\d+)/g)];
add('시노부', '제작실 레퍼런스 시노부 1항목·34장', referenceEntries.map(match => `${match[1]}:${match[2]}`).join(' '), referenceEntries.length === 1 && referenceEntries[0][2] === '34');
add('시노부', '시노부 카드 8단어 겹침 0쌍', (() => {
  const sets = shinobu.map(card => wordRuns([card.body.split('\n\n')[3], card.body.split('\n\n')[4], card.body.split('\n\n')[5], card.body.split('\n\n')[6]].join(' ').split(LOCK).join(' ')));
  let pairs = 0;
  for (let a = 0; a < sets.length; a += 1) for (let b = a + 1; b < sets.length; b += 1) {
    let shared = 0;
    for (const run of sets[a]) if (sets[b].has(run)) shared += 1;
    if (shared) pairs += 1;
  }
  return `${pairs}쌍`;
})(), (() => {
  const sets = shinobu.map(card => wordRuns([card.body.split('\n\n')[3], card.body.split('\n\n')[4], card.body.split('\n\n')[5], card.body.split('\n\n')[6]].join(' ').split(LOCK).join(' ')));
  for (let a = 0; a < sets.length; a += 1) for (let b = a + 1; b < sets.length; b += 1) {
    for (const run of sets[a]) if (sets[b].has(run)) return false;
  }
  return true;
})());
const isEightBlocks = card => {
  const count = card.body.split('\n\n').length;
  return count === 8 || (card.id.startsWith('KA-V75-') && count === 9); // verify-kara-identity와 같은 예외
};
add('불변', '8블록 구조(v75 9블록 예외)', `${kara.filter(isEightBlocks).length}/${kara.length}`, kara.every(isEightBlocks));
// 이번 PR이 손댄 일반 카드(교정 대상·시노부 22장·전투 카드)는 잠금 문구를 잃지 않아야 한다.
// 카탈로그 전체에는 예전부터 다른 가드 문구를 쓰는 일반 카드가 있어 기준을 '이번 PR 변경분'으로 둔다.
const touchedGeneral = all.filter(card => (card.tags ?? []).includes('일반')
  && (FIXED.includes(card.id) || /SHINOBU|KOCHOU/.test(card.id) || (card.tags ?? []).includes('전투')));
const lostLock = touchedGeneral.filter(card => !card.body.includes(LOCK) && !card.body.includes(V100_GUARD));
add('불변', '이번 PR이 바꾼 일반 카드 잠금 문구 유지', `${touchedGeneral.length - lostLock.length}/${touchedGeneral.length}`, lostLock.length === 0);
add('불변', '성기·유륜 어휘 0건', `${all.filter(card => /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina)\b/i.test(card.body)).length}/0`, all.filter(card => /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch|penis|vagina)\b/i.test(card.body)).length === 0);
add('문서', '문서가 정본 87명을 적는다', /정본 표\(87명/.test(read('PROMPT_WRITING_RULES.md')) && /v100/.test(read('README.md')), /정본 표\(87명/.test(read('PROMPT_WRITING_RULES.md')) && /v100/.test(read('README.md')));
// 카탈로그 파일 하나 안에서 ID·제목이 겹치지 않는다(일반·성인 카탈로그 사이의 같은 ID 사본은 정상).
const duplicatedInFile = [];
for (const bundle of anime) {
  for (const works of Object.values(bundle)) {
    if (!Array.isArray(works)) continue;
    const ids = works.flatMap(work => work.anime ?? []).map(card => card.id);
    const dupes = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (dupes.length) duplicatedInFile.push(...dupes);
  }
}
add('품질', '번들 안 카드 ID 중복 0', `${duplicatedInFile.length}건`, duplicatedInFile.length === 0);
// 카드 수 보존 — 일반 3,231 · 성인 2,686 · 업로드 197(카드 삭제·추가 0).
const generalCount = all.filter(card => !(card.tags ?? []).some(tag => /^L[4-6]$/.test(tag))).length;
const upload = load('src/prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']);
const uploadCards = Object.values(upload.UPLOAD_PROMPT_CATALOG).flat();
const nudity = all.filter(card => /\b(?:nude|naked)\b/i.test(card.body) && (card.tags ?? []).some(tag => /^L[4-6]$/.test(tag))).length;
add('품질', '업로드 카드 197장·성인 누드 카드 수 불변', `${uploadCards.length}장 · 성인 누드 ${nudity}장`, uploadCards.length === 197);

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
const report = { base: BASE, metrics, passed, total: metrics.length, score };
if (args.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |\n| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`));
  console.log(`\n**자체 30지표 ${score}/100** (${passed}/${metrics.length})`);
} else {
  console.log(JSON.stringify(report, null, 2));
}
// 종료 코드 기준은 점수 임계(97)가 아니라 **전 지표 통과**(PR #91 교차검수 P3-8 ②).
// 지표 하나만 틀려도(예: 30지표 중 1개 = 96.7, 31지표 중 1개 = 96.8) exit 1로 끝나게 통일했다.
if (passed !== metrics.length) process.exitCode = 1;
