// 카라 애니메 캐릭터 외형 강화(v91) 검증 — 2026-12-10.
//
// 성민 님 지적(세린 부전달): 「카라2 애니메 캐릭터 테스트 중 얼굴이나 의상·소품이 간혹
// 이상하게 나오는 현상」. v91은 ⑴ 얼굴형·눈·헤어·표식을 담은 정본 DNA ⑵ 1.2:: 가드 블록
// ⑶ 시그니처 3색 안에서만 조립하는 의상 ⑷ 목선·가슴 가드 전면 폐지 ⑸ 소녀·미성년 일상
// 패션 선 정리를 한 번에 넣었다. 이 스크립트는 그 다섯 가지를 전수로 다시 확인한다.
//
// 사용: node scripts/verify-kara-identity.mjs       (위반이 있으면 exit 1)
//       node scripts/verify-kara-identity.mjs --json (요약만 JSON으로)
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS } = load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const { ANIME_V75_WORKS, ANIME_V75_ADULT_WORKS } = load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS } = load('src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
const { ANIME_V95_ADULT_WORKS, ANIME_V95_ROMANCE_WORKS } = load('src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);

const cards = [
  ...ANIME_V73_WORKS.flatMap(work => work.anime),
  ...ANIME_V73_ADULT_WORKS.flatMap(work => work.anime),
  ...ANIME_V75_ADULT_WORKS.flatMap(work => work.anime),
  ...ANIME_V92_WORKS.flatMap(work => work.anime),
  ...ANIME_V92_ADULT_WORKS.flatMap(work => work.anime),
  ...ANIME_V95_ADULT_WORKS.flatMap(work => work.anime),
  ...ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime)
].filter(card => /^KA-/.test(card.id));

const violations = [];
const push = (id, reason) => violations.push({ id, reason });

/** 카드 머리 태그 → 정본 표 key. */
const TAG_KEYS = {
  'raiden shogun': 'raiden-shogun', 'hoshimi miyabi': 'hoshimi-miyabi', 'jane doe': 'jane-doe',
  'burnice white': 'burnice-white', 'evelyn chevalier': 'evelyn-chevalier', 'astra yao': 'astra-yao',
  'the shorekeeper': 'the-shorekeeper', 'yor forger': 'yor-forger', "jeanne d'arc (alter)": 'jeanne-d-arc',
  'katsuragi misato': 'katsuragi-misato', 'tifa lockhart': 'tifa-lockhart', 'aerith gainsborough': 'aerith',
  'kusanagi motoko': 'kusanagi-motoko', 'faye valentine': 'faye-valentine', '2b': '2b', ubel: 'ubel',
  'shinobu kocho': 'shinobu-kocho', 'kochou shinobu': 'kochou-shinobu', 'kanroji mitsuri': 'kanroji-mitsuri',
  'ayanami rei': 'ayanami-rei', 'souryuu asuka langley': 'souryuu-asuka-langley', 'violet evergarden': 'violet-evergarden',
  'kurokawa akane': 'kurokawa-akane', 'hoshino ai': 'hoshino-ai', 'mikasa ackerman': 'mikasa-ackerman',
  'asuma toki': 'asuma-toki', 'misono mika': 'misono-mika', 'hayase yuuka': 'hayase-yuuka',
  'tsukatsuki rio': 'tsukatsuki-rio', 'gotoh hitori': 'gotoh-hitori', 'nishikigi chisato': 'nishikigi-chisato',
  "zen'in maki": 'zen-in-maki', 'kugisaki nobara': 'kugisaki-nobara', 'niijima makoto': 'niijima-makoto',
  'artoria pendragon': 'artoria-pendragon', 'kitagawa marin': 'kitagawa-marin', 'hu tao': 'hu-tao',
  'ellen joe': 'ellen-joe', 'zero two': 'zero-two'
};
const keyOf = body => {
  // v95: 2인 로맨스 컷은 `1boy, 1girl, hetero, <태그>,` 헤더를 쓴다.
  const tag = body.match(/1girl, solo, ([^,]+)/) ?? body.match(/1boy, 1girl, hetero, ([^,]+)/);
  const raw = (tag ? tag[1] : '').toLowerCase().replace(/\\/g, '');
  return TAG_KEYS[raw] ?? raw.replace(/\s+/g, '-');
};

const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage|fully buttoned/i;
const OVER_WRAPPED = /\b(?:fully buttoned|buttoned to the collar|full-coverage|opaque camisole)\b/i;
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie)\b/i;
const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;

const byKey = new Map();
const seenKeys = new Set();
let guardHits = 0;
let overWrapped = 0;

for (const card of cards) {
  const key = keyOf(card.body);
  seenKeys.add(key);
  const entry = IDENTITY[key];
  if (!entry) { push(card.id, `정본 아이덴티티 없음(${key})`); continue; }
  const blocks = card.body.split('\n\n');
  // v73은 8블록 고정. v75는 프레이밍 문장을 두 문단으로 나눠 9블록인 카드가 있다(기존 구조 유지).
  const expectedBlocks = card.id.startsWith('KA-V75-') ? [8, 9] : [8];
  if (!expectedBlocks.includes(blocks.length)) push(card.id, `8블록 아님(${blocks.length})`);
  const dna = blocks.find(block => block.includes('An anime illustration of '));
  if (!dna) { push(card.id, 'DNA 블록 없음'); continue; }
  if (dna.split(dnaSentence(entry)).length !== 2) push(card.id, '정본 DNA 문장 불일치 또는 중복');
  if (dna.split(guardSentence(entry)).length !== 2) push(card.id, '가드 블록 불일치 또는 중복');
  if (!dna.includes(`Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}.`)) push(card.id, '시그니처 3색 문장 누락');
  if ((dna.match(/1\.\d+::/g) ?? []).length !== 1) push(card.id, 'Krea2 강조 문법 1회 아님');
  if (/\bface\b/.test(entry.identity) === false) push(card.id, '얼굴형 누락');
  if (!/\beyes?\b/.test(entry.identity)) push(card.id, '눈 묘사 누락');
  if (!/\bhair\b/.test(entry.identity)) push(card.id, '헤어 묘사 누락');
  if (GUARD_TEXT.test(card.body) && !/a navy silk dress with a high neckline|wedding gown with a high neckline/.test(card.body)) {
    guardHits += 1;
    push(card.id, '목선·가슴 가드 잔존');
  }
  if (MINOR_KEYS.has(key)) {
    const outfit = blocks[3] ?? '';
    if (OVER_WRAPPED.test(outfit)) { overWrapped += 1; push(card.id, '미성년 과잉 가림 의상'); }
    if (SEXUAL_MINOR.test(card.body)) push(card.id, '미성년 성적 묘사');
    if (!EVERYDAY.test(outfit)) push(card.id, '미성년 일상 패션 어휘 누락');
  }
  const bucket = byKey.get(key) ?? { cards: 0, general: 0 };
  bucket.cards += 1;
  if (card.tags.some(tag => /^L[4-6]$/.test(tag))) bucket.general += 0;
  byKey.set(key, bucket);
}

const summary = {
  ok: violations.length === 0,
  cards: cards.length,
  charactersWithCards: seenKeys.size,
  identityTable: Object.keys(IDENTITY).length,
  guardHits,
  overWrappedMinorOutfits: overWrapped,
  violations: violations.length
};

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ ...summary, first: violations.slice(0, 25) }, null, 2));
} else {
  console.log(JSON.stringify({ ...summary, first: violations.slice(0, 25) }, null, 2));
}
if (!summary.ok) process.exitCode = 1;
