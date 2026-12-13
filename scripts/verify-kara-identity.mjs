// 카라 애니메 캐릭터 외형 강화 검증 (v98, 2026-12-11 전수 재검수).
//
// v91이 만든 다섯 가지(정본 DNA · 1.2:: 가드 · 시그니처 3색 · 목선 가드 폐지 · 미성년 일상 선)를
// 그대로 확인하면서, v98에서 강화한 두 가지를 더 본다.
//   ⑥ 카드 헤더의 작품명이 정본 `work`와 같은가 — 작품명 앵커
//      (v96까지 카드 51장은 작품 자리에 `long chestnut-orange hair` 같은 머리 묘사가 들어가
//       작품 앵커가 아예 없었다.)
//   ⑦ 정본 묘사가 다섯 앵커를 다 갖췄는가 — 눈색/동공 · 앞머리 · 헤어 실루엣 · 고유 장식
//      (2B처럼 원작이 눈을 가리는 캐릭터는 blindfold가 눈 앵커를 대신한다)
//
// 검사 범위도 v91의 v73·v75·v92·v95에서 v73~v102 전체(색연필선화에서 옮긴 CL-* 20장 포함)로 넓혔다.
//
// 사용: node scripts/verify-kara-identity.mjs          (위반이 있으면 exit 1)
//       node scripts/verify-kara-identity.mjs --json   (요약만 JSON으로)
import { readFileSync } from 'node:fs';
import {
  IDENTITY, MINOR_KEYS, dnaSentence, guardSentence, identityKeyOfTag, slugName
} from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(`src/${file}`)}; return { ${names.join(', ')} };`)();

const CARD_FILES = [
  ['prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['prompts-anime-v93.js', ['ANIME_V93_WORKS']],
  ['prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']],
  ['prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']],
  ['prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']],
  // v102(2026-12-11): 원작 의상·스킨·전투씬 144장도 같은 정본 DNA·가드를 쓴다.
  ['prompts-anime-v102.js', ['ANIME_V102_WORKS']],
  // v103(2026-12-12): 2배치 신규 6명 144장도 같다.
  ['prompts-anime-v103.js', ['ANIME_V103_WORKS']],
  // v104(2026-12-12): 3배치 인기 6명 144장도 같다.
  ['prompts-anime-v104.js', ['ANIME_V104_WORKS']],
  // v105(2026-12-12): 4배치 인기 6명 144장도 같다.
  ['prompts-anime-v105.js', ['ANIME_V105_WORKS']],
  // v106(2026-12-12): 5배치 인기 잔여 4명 + 스킨 보강 2명 144장도 같다.
  ['prompts-anime-v106.js', ['ANIME_V106_WORKS']],
  // v108(2026-12-12): 3차 1배치 인기·수요 상위 성인 6명 144장도 같다.
  ['prompts-anime-v108.js', ['ANIME_V108_WORKS']],
  // v109(2026-12-13): 3차 2배치 성인 6명 144장도 같다(교차검수 P3 등록 누락 보완).
  ['prompts-anime-v109.js', ['ANIME_V109_WORKS']],
  // v110(2026-12-13): 3차 3배치 A3+B3 6명 144장도 같다.
  ['prompts-anime-v110.js', ['ANIME_V110_WORKS']],
  // v111(2026-12-13): 3차 4배치 A4+B2 6명 144장(미성년·학생 3명은 작중 의장·전투만)도 같다.
  ['prompts-anime-v111.js', ['ANIME_V111_WORKS']],
  // v112(2026-12-13): 3차 5배치 A6 6명 144장(미성년·학생 5명은 작중 의장·전투만)도 같다.
  ['prompts-anime-v112.js', ['ANIME_V112_WORKS']],
  // v113(2026-12-13): 3차 6배치 A6 6명 144장(6명 전원 미성년·학생 경계, 작중 의장·전투만)도 같다.
  ['prompts-anime-v113.js', ['ANIME_V113_WORKS']],
  // v114(2026-12-13): 3차 7배치 A5+C1 6명 144장(6명 전원 미성년·학생, 작중 의장·전투만)도 같다.
  ['prompts-anime-v114.js', ['ANIME_V114_WORKS']],
  // v115(2026-12-13): 3차 8배치 A6 6명 144장(블루 아카이브 6명 전원 미성년·학생, 작중 의장·전투만)도 같다.
  ['prompts-anime-v115.js', ['ANIME_V115_WORKS']],
  // v116(2026-12-14): 3차 9배치 6명 144장(미성년·학생 6명, 작중 의장·일상·전투만)도 같다.
  ['prompts-anime-v116.js', ['ANIME_V116_WORKS']],
  // v117(2026-12-14): 3차 10배치 3명 72장(미성년·학생 3명, 작중 의장·일상만)도 같다.
  ['prompts-anime-v117.js', ['ANIME_V117_WORKS']]
];

const cards = [];
for (const [file, names] of CARD_FILES) {
  const bundle = load(file, names);
  for (const name of names) for (const work of bundle[name] ?? []) for (const card of work.anime ?? []) cards.push(card);
}

const headerOf = body => {
  const found = body.match(/1boy, 1girl, hetero, ([^,]+), ([^,]+),/) ??
    body.match(/1boy, 1girl, ([^,]+), ([^,]+),/) ??
    body.match(/1girl, solo, ([^,]+), ([^,]+),/) ?? body.match(/1girl, solo, ([^,]+),/);
  const clean = value => String(value ?? '').replace(/\\/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return { tag: clean(found?.[1]), rawTag: String(found?.[1] ?? '').replace(/\\/g, '').trim(), series: clean(found?.[2]) };
};

const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage|fully buttoned/i;
const OVER_WRAPPED = /\b(?:fully buttoned|buttoned to the collar|full-coverage|opaque camisole)\b/i;
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie)\b/i;
// 원작 재현 컷(v93)은 교복·하오리 같은 원작 의상이 일상복 자리에 온다. 그 어휘도 정상으로 본다.
const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers|uniform|haori|kimono|jacket|coat|apron|cloak|jumper|sailor collar)\b/i;
const HAIR_SERIES = /\b(?:hair|eyes|bob|ponytail|braid|bangs|fringe)\b/i;

// ── 정본 표 검사 ─────────────────────────────────────────────────────────────
const words = text => ` ${String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
const hasAny = (text, list) => {
  const padded = words(text);
  return list.some(word => padded.includes(` ${word} `));
};
const EYE_COLOURS = ['amethyst', 'violet', 'purple', 'magenta', 'crimson', 'red', 'ruby', 'scarlet', 'amber', 'gold',
  'golden', 'yellow', 'emerald', 'green', 'jade', 'mint', 'teal', 'aquamarine', 'cyan', 'ice blue', 'pale blue',
  'sky blue', 'blue', 'navy', 'indigo', 'pink', 'rose', 'brown', 'hazel', 'grey', 'gray', 'silver', 'white', 'orange',
  'aqua', 'chestnut'];
const EYE_PUPILS = ['pupil', 'pupils', 'ringed', 'slit', 'slits', 'slitted', 'star shaped', 'cross shaped',
  'flower shaped', 'half lidded', 'half open', 'half closed', 'upper lid', 'upper lids', 'calm lid', 'calm lids',
  'level lid', 'level lids', 'still lid', 'still lids', 'soft lid', 'soft lids', 'gentle lid', 'gentle lids',
  'cold lid', 'cold lids', 'cruel lid', 'cruel lids', 'warm lid', 'warm lids', 'flat lid', 'flat lids', 'heavy lid',
  'heavy lids', 'eyelid', 'eyelids', 'lid', 'lids', 'lashes'];
const BANGS = ['bangs', 'fringe', 'forelock'];
const SILHOUETTES = ['long', 'short', 'chin length', 'shoulder length', 'to the waist', 'past her waist',
  'to her shoulders', 'waist', 'bob', 'twintail', 'twintails', 'ponytail', 'braid', 'braided', 'bun', 'buns', 'curl',
  'curls', 'wave', 'waves', 'straight', 'flip', 'updo', 'half up', 'gathered', 'tied', 'wound'];
const ORNAMENTS = ['ear', 'ears', 'horn', 'horns', 'halo', 'halos', 'mask', 'masks', 'glasses', 'sunglasses',
  'headpiece', 'headpieces', 'crown', 'crowns', 'hat', 'hats', 'veil', 'veils', 'feather', 'feathers', 'butterfly',
  'butterflies', 'camellia', 'plum blossom', 'plum blossoms', 'fox', 'tail', 'tails', 'wing', 'wings', 'hairpin',
  'hairpins', 'pin', 'pins', 'ornament', 'ornaments', 'hairband', 'hairbands', 'headband', 'headbands', 'hairclip',
  'hairclips', 'clip', 'clips', 'epaulette', 'epaulettes', 'harness', 'port', 'headset', 'sash', 'brooch', 'brooches',
  'tassel', 'tassels', 'ring', 'rings', 'ribbon', 'ribbons', 'cord', 'cords', 'plate', 'plates', 'charm', 'charms',
  'cape', 'capes', 'capelet', 'coat', 'choker', 'chokers', 'earring', 'earrings', 'chain', 'chains', 'pendant',
  'pendants', 'scarf', 'scarfs', 'scarves', 'freckle', 'freckles', 'mole', 'moles', 'beauty mark', 'beauty marks',
  'scar', 'scars', 'tooth', 'teeth', 'glove', 'gloves', 'mark', 'marks'];

const violations = [];
const push = (id, reason) => violations.push({ id, reason });

for (const [key, entry] of Object.entries(IDENTITY)) {
  if (!entry.work) push(key, '정본 작품명 누락');
  if (!entry.en) push(key, '정본 영문명 누락');
  const identity = String(entry.identity ?? '');
  const eyeSentence = identity.split(/(?<=[.!?])\s+/).find(part => hasAny(part, ['eyes', 'eye'])) ?? identity;
  const hairSentence = identity.split(/(?<=[.!?])\s+/).find(part => hasAny(part, ['hair'])) ?? identity;
  const blindfold = hasAny(identity, ['blindfold']);
  if (!hasAny(eyeSentence, EYE_COLOURS) && !blindfold) push(key, '정본 눈색 누락');
  if (!hasAny(eyeSentence, EYE_PUPILS) && !blindfold) push(key, '정본 동공·눈꺼풀 묘사 누락');
  if (!hasAny(identity, BANGS)) push(key, '정본 앞머리 누락');
  if (!hasAny(hairSentence, SILHOUETTES)) push(key, '정본 헤어 실루엣 누락');
  if (!hasAny(identity, ORNAMENTS)) push(key, '정본 고유 장식 누락');
  if (!/^(?:the|a|an) /.test(entry.signature)) push(key, '시그니처 소품 관사');
  if (!entry.palette?.length || entry.palette.length !== 3) push(key, '시그니처 3색 아님');
}

// ── 카드 검사 ────────────────────────────────────────────────────────────────
const byKey = new Map();
let guardHits = 0;
let overWrapped = 0;
for (const card of cards) {
  if (!/^KA-|^CL-/.test(card.id)) continue;
  const { tag, rawTag, series } = headerOf(card.body);
  const key = identityKeyOfTag(rawTag || tag, series);
  const entry = IDENTITY[key];
  if (!entry) { push(card.id, `정본 아이덴티티 없음(${key})`); continue; }
  if (!byKey.has(key)) byKey.set(key, 0);
  byKey.set(key, byKey.get(key) + 1);

  const blocks = card.body.split('\n\n');
  const expectedBlocks = card.id.startsWith('KA-V75-') ? [8, 9] : [8];
  if (!expectedBlocks.includes(blocks.length)) push(card.id, `8블록 아님(${blocks.length})`);
  const dna = blocks.find(block => block.includes('An anime illustration of '));
  if (!dna) { push(card.id, 'DNA 블록 없음'); continue; }
  const expectedDna = `${dnaSentence(entry)} ${guardSentence(entry)}`;
  if (dna !== expectedDna) push(card.id, '정본 DNA·가드 블록 불일치');
  if ((dna.match(/1\.\d+::/g) ?? []).length !== 1) push(card.id, 'Krea2 강조 문법 1회 아님');
  if (!dna.includes(`Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}.`)) push(card.id, '시그니처 3색 문장 누락');

  // ⑥ 작품명 앵커 — 헤더 작품 표기가 정본 work와 같아야 한다.
  if (!series || HAIR_SERIES.test(series)) push(card.id, `헤더 작품명 누락(${series || '없음'})`);
  else if (series.toLowerCase() !== entry.work.toLowerCase()) push(card.id, `헤더 작품명 불일치(${series})`);
  // ⑦ 캐릭터 고유 영문명 — DNA 이름과 태그가 같은 인물을 가리켜야 한다.
  const dnaName = dna.match(/An anime illustration of ([^,]+),/)?.[1] ?? '';
  if (dnaName !== entry.en) push(card.id, `DNA 이름 불일치(${dnaName})`);
  const tagSlug = slugName(tag);
  const canon = slugName(entry.en);
  const canonWords = new Set(canon.split('-').filter(Boolean));
  const shared = tagSlug.split('-').filter(word => canonWords.has(word)).length;
  if (!(tagSlug === canon || canon.startsWith(tagSlug) || tagSlug.startsWith(canon) || shared >= 2)) {
    push(card.id, `태그 불일치(${tag})`);
  }

  if (GUARD_TEXT.test(card.body) && !/a navy silk dress with a high neckline|wedding gown with a high neckline/.test(card.body)) {
    guardHits += 1;
    push(card.id, '목선·가슴 가드 잔존');
  }
  if (MINOR_KEYS.has(key)) {
    // CL-*(색연필선화에서 옮긴 20장)와 v93 원작 컷은 의상 블록 번호가 3이 아니다.
    // 카메라·배경 문장에 옷 이름이 섞이지 않도록 DNA 블록만 빼고 전 블록에서 본다.
    const outfit = blocks.filter((block, index) => index > 0 && block !== dna).join(' ');
    if (OVER_WRAPPED.test(outfit)) { overWrapped += 1; push(card.id, '미성년 과잉 가림 의상'); }
    if (SEXUAL_MINOR.test(card.body)) push(card.id, '미성년 성적 묘사');
    if (!EVERYDAY.test(outfit)) push(card.id, '미성년 일상 패션 어휘 누락');
  }
}

const summary = {
  ok: violations.length === 0,
  cards: cards.filter(card => /^KA-|^CL-/.test(card.id)).length,
  charactersWithCards: byKey.size,
  identityTable: Object.keys(IDENTITY).length,
  cardsWithoutIdentity: Object.keys(IDENTITY).filter(key => !byKey.has(key)),
  guardHits,
  overWrappedMinorOutfits: overWrapped,
  violations: violations.length
};

console.log(JSON.stringify({ ...summary, first: violations.slice(0, 25) }, null, 2));
if (!summary.ok) process.exitCode = 1;
