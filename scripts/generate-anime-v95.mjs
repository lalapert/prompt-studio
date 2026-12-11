// 카라 애니메 v95 생성기 — 성인 확정 캐릭터의 원작 의상·배경 기반 성인 솔로 컷 + 비노골적 2인 로맨스 컷.
//
// 세린 부장 지시(2026-12-10, 하리 님 전달) — Min 님 측 v94와 충돌하지 않도록 v95로 편성:
//   ⑴ 성인 확정 캐릭터만 대상으로 원작 의상·원작 배경의 성인 솔로 유혹·분위기·그라비아 컷 대거 확충
//   ⑵ 성관계·체위 없이 밀착·포옹·입맞춤·턱 맞댐의 `1boy, 1girl` 로맨스 컷 추가
//   ⑶ 새 카드는 작품 도감(작품 → 캐릭터 → 장면 태그, 성인 스위치, LoRA 1.0 배지)에 그대로 붙는다
//
// 원칙
//  - 기존 파일(v73·v75·v92·v93)은 건드리지 않는다. 새 모듈 `src/prompts-anime-v95.js`만 새로 쓴다.
//  - 8블록(v73 규격). DNA·가드는 `scripts/data/anime-identity.mjs` 정본을 그대로 쓴다.
//  - 성인 카드는 성인 캐릭터만(MINOR_KEYS 경계). 미성년·학생은 이 라인업에 한 명도 없다.
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장.
//  - 조립 결과는 쓰기 전에 이 스크립트가 스스로 검사한다(블록 수·DNA·가드·레벨 태그·금지어·구두점·
//    단어 접합·같은 캐릭터 8단어 겹침·배경 문장 중복·가림 규칙·2인 헤더).
//
// 실행: node scripts/generate-anime-v95.mjs
import { writeFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { SOLO_V95, SOLO_CONTENT_GUARD_TITLES } from './data/anime-v95-solo.mjs';
import { ROMANCE_V95, ROMANCE_CONTENT_GUARD_TITLES } from './data/anime-v95-romance.mjs';
import { DISTANCES, ANGLES, CROP_TOP, CROP_UPPER, CROP_FULL } from './data/anime-v73-scenes.mjs';
import { WORD_JOIN_TRACE, PUNCT_DEFECT } from './lib/wording.mjs';
import { ADULT_GENITAL_FORBIDDEN, V3_TRAP, V3_SLIP, V3_MISS, ADULT_SPREAD_LEGS, auditAdultNudity } from '../scripts/invariants.mjs';

const root = new URL('../', import.meta.url);
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
// v100: 어깨·지퍼·단추·넥타이가 열린 서술이 있는 카드는 '모든 의상이 제자리에' 가드와 모순된다.
// 수위·포즈·의상은 그대로 두고 가드 문장만 내용에 맞춰 바꾼다(설계안 v1 §2.5).
const CONTENT_GUARD = 'nothing is removed and no skin beyond the described neckline and shoulders are shown.';
const guardFor = (card, titles) => (titles.has(card.title) ? CONTENT_GUARD : LOCK);
const LORA = 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)';

// key = anime-identity.mjs 정본 key · idx = work-index.js 작품 도감 캐릭터 key · prefix = 카드 ID
const CHARACTERS = {
  makima: { tag: 'makima', series: 'chainsaw man', ko: '마키마', prefix: 'MAKIMA', work: '체인소 맨', idx: 'makima' },
  himeno: { tag: 'himeno', series: 'chainsaw man', ko: '히메노', prefix: 'HIMENO', work: '체인소 맨', idx: 'himeno' },
  'yor-forger': { tag: 'yor forger', series: 'spy x family', ko: '요르', prefix: 'YOR', work: '스파이 패밀리', idx: 'yor forger' },
  'tifa-lockhart': { tag: 'tifa lockhart', series: 'final fantasy vii', ko: '티파', prefix: 'TIFA', work: '파이널 판타지 VII', idx: 'tifa lockhart' },
  '2b': { tag: '2b', series: 'nier: automata', ko: '2B', prefix: 'N2B', work: '니어 오토마타', idx: '2b' },
  'raiden-shogun': { tag: 'raiden shogun', series: 'genshin impact', ko: '라이덴 쇼군', prefix: 'RAIDEN', work: '원신', idx: 'raiden shogun' },
  'yae-miko': { tag: 'yae miko', series: 'genshin impact', ko: '야에 미코', prefix: 'YAEMIKO', work: '원신', idx: 'yae miko' },
  arlecchino: { tag: 'arlecchino', series: 'genshin impact', ko: '아를레키노', prefix: 'ARLECCHINO', work: '원신', idx: 'arlecchino' },
  kafka: { tag: 'kafka', series: 'honkai: star rail', ko: '카프카', prefix: 'KAFKA', work: '붕괴: 스타레일', idx: 'kafka' },
  'black-swan': { tag: 'black swan', series: 'honkai: star rail', ko: '블랙 스완', prefix: 'BLACKSWAN', work: '붕괴: 스타레일', idx: 'black swan' },
  'jane-doe': { tag: 'jane doe', series: 'zenless zone zero', ko: '제인 도', prefix: 'JANEDOE', work: '젠레스 존 제로', idx: 'jane doe' },
  'burnice-white': { tag: 'burnice white', series: 'zenless zone zero', ko: '버니스', prefix: 'BURNICE', work: '젠레스 존 제로', idx: 'burnice white' },
  ubel: { tag: 'ubel', series: 'sousou no frieren', ko: '위벨', prefix: 'UBEL', work: '장송의 프리렌', idx: 'ubel' },
  'katsuragi-misato': { tag: 'katsuragi misato', series: 'neon genesis evangelion', ko: '미사토', prefix: 'MISATO', work: '신세기 에반게리온', idx: 'katsuragi misato' },
  'kusanagi-motoko': { tag: 'kusanagi motoko', series: 'ghost in the shell', ko: '모토코', prefix: 'MOTOKO', work: '공각기동대', idx: 'kusanagi motoko' },
  camellya: { tag: 'camellya', series: 'wuthering waves', ko: '카멜리아', prefix: 'CAMELLYA', work: '명조: 워더링 웨이브', idx: 'camellya' },
  scathach: { tag: 'scathach', series: 'fate/grand order', ko: '스카사하', prefix: 'SCATHACH', work: 'Fate/Grand Order', idx: 'scathach' }
};

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
const lensText = lens => `${lens === 85 || lens === 28 || lens === 24 ? 'an' : 'a'} ${lens}mm lens`;

function cameraOf(spec, shot, variant, ground) {
  const [distanceIndex, angleDir, lens, plane] = spec;
  const distance = DISTANCES[distanceIndex % DISTANCES.length];
  const angle = ANGLES.find(item => item.dir === angleDir) ?? ANGLES[0];
  const top = CROP_TOP[variant % CROP_TOP.length];
  const bottom = shot === 'full' || shot === 'wide'
    ? CROP_FULL[variant % CROP_FULL.length].replace('{ground}', ground ?? 'ground')
    : CROP_UPPER[variant % CROP_UPPER.length];
  if ((shot === 'full' || shot === 'wide') && !ground) throw new Error('full·wide 카드에는 ground가 필요합니다');
  return variant % 2 === 0
    ? `${distance} ${angle.phrase} on ${lensText(lens)}; the frame opens on ${top} and closes at ${bottom}, ${plane} carrying the lens height.`
    : `${distance} ${angle.phrase} with ${lensText(lens)}, framing from ${top} to ${bottom}; ${plane} fixes the camera height.`;
}

// 조명 문장 틀 — 같은 캐릭터 카드끼리 8단어 겹침이 생기지 않도록 어순을 8가지로 돌린다.
// 시그니처 소품이 복수면 동사도 복수형으로 — 'her sunglasses catches' 같은 단·복수 충돌을 막는다(v100).
const PLURAL_HEADS = /\b(?:sunglasses|glasses|charms|cords|bands|rings|epaulettes|gloves|boots|heels|ties|sleeves|plates|straps|earrings|pins|clips|ribbons|bracelets|chains|runes|feathers|tassels)\b/i;
function lightingOf(card, index) {
  const [colorA, colorB] = card.colors;
  const plural = PLURAL_HEADS.test(card.accent);
  const v = (singular, plural_form) => (plural ? plural_form : singular);
  const variants = [
    `${cap(card.light)}, and ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, and ${card.accent} ${v('catches', 'catch')} the light.`,
    `${cap(card.light)}. ${cap(card.reflect)}. The frame holds ${colorA} and ${colorB}; ${card.accent} ${v('picks', 'pick')} the brightest edge.`,
    `${cap(card.reflect)} in ${card.light}. ${cap(colorA)} and ${colorB} set the palette, and ${card.accent} ${v('keeps', 'keep')} the one note.`,
    `${cap(card.light)}, while ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, ${card.accent} taking the light.`,
    `${cap(card.light)} over ${card.reflect}. ${cap(card.accent)} ${v('takes', 'take')} the light while ${colorA} and ${colorB} hold the frame.`,
    `${cap(card.reflect)}, ${card.light}. ${cap(card.accent)} ${v('keeps', 'keep')} one bright note, and ${colorA} with ${colorB} fills the rest.`,
    `${cap(card.light)} and ${card.reflect} together. ${cap(colorA)} and ${colorB} divide the frame, and ${card.accent} ${v('marks', 'mark')} the edge.`,
    `${cap(card.reflect)} under ${card.light}. ${cap(colorB)} and ${colorA} share the frame, and ${card.accent} ${v('holds', 'hold')} the light.`
  ];
  return `${variants[index % variants.length]} ${guardFor(card, card.guardTitles ?? new Set())}`;
}

function soloBody(char, card, index) {
  const look = IDENTITY[card.char];
  const header = `masterpiece, best quality, very aesthetic, 1girl, solo, ${char.tag}, ${char.series}, ${SPEC}`;
  const blocks = [
    header,
    cameraOf(card.camera, card.shot, index, card.ground),
    `${dnaSentence(look)} ${guardSentence(look)}`,
    `${cap(card.outfit)}. She ${card.pose}.`,
    card.expression,
    card.setting,
    lightingOf(card, index),
    TAIL
  ];
  return blocks.join('\n\n');
}

function romanceBody(char, card, index) {
  const look = IDENTITY[card.char];
  const header = `masterpiece, best quality, very aesthetic, 1boy, 1girl, hetero, ${char.tag}, ${char.series}, ${SPEC}`;
  const blocks = [
    header,
    cameraOf(card.camera, card.shot, index, card.ground),
    `${dnaSentence(look)} ${guardSentence(look)}`,
    `${cap(card.outfit)}. ${cap(card.man)} ${card.gesture}.`,
    card.expression,
    card.setting,
    lightingOf(card, index),
    TAIL
  ];
  return blocks.join('\n\n');
}

// ── 조립 ─────────────────────────────────────────────────────────────────────
const counters = new Map();
const nextNumber = key => {
  const value = (counters.get(key) ?? 0) + 1;
  counters.set(key, value);
  return value;
};

const soloCards = SOLO_V95.map((card, index) => {
  const char = CHARACTERS[card.char];
  const number = nextNumber(`X-${card.char}`);
  return {
    id: `KA-V95-${char.prefix}-X${String(number).padStart(2, '0')}`,
    title: `${char.ko} 원작 성인 ${String(number).padStart(2, '0')} · ${card.title} · LoRA 1.0`,
    category: '유혹·그라비아',
    shot: card.shot,
    ratio: '2:3 (832×1248)',
    lora: LORA,
    tags: ['성인', '카라 애니메', char.ko, card.level, card.tag, '원작 재현'],
    characterKey: char.idx,
    body: soloBody(char, { ...card, guardTitles: SOLO_CONTENT_GUARD_TITLES }, number - 1)
  };
});

const soloPerChar = new Map();
for (const card of SOLO_V95) soloPerChar.set(card.char, (soloPerChar.get(card.char) ?? 0) + 1);
const romanceCounters = new Map();
const romanceCards = ROMANCE_V95.map((card, index) => {
  const char = CHARACTERS[card.char];
  const number = (romanceCounters.get(card.char) ?? 0) + 1;
  romanceCounters.set(card.char, number);
  return {
    id: `KA-V95-${char.prefix}-R${String(number).padStart(2, '0')}`,
    title: `${char.ko} 로맨스 ${String(number).padStart(2, '0')} · ${card.title} · LoRA 1.0`,
    category: '로맨스·밀착',
    shot: card.shot,
    ratio: '2:3 (832×1248)',
    lora: LORA,
    tags: ['성인', '카라 애니메', char.ko, card.level, '로맨스', '원작 재현'],
    characterKey: char.idx,
    // 조명 문장 틀은 같은 캐릭터의 솔로 카드 다음 번호부터 이어 쓴다(문장 틀 겹침 방지).
    body: romanceBody(char, { ...card, guardTitles: ROMANCE_CONTENT_GUARD_TITLES }, (soloPerChar.get(card.char) ?? 0) + number - 1)
  };
});

// ── 자체 검사 ─────────────────────────────────────────────────────────────────
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const all = [...soloCards, ...romanceCards];
check(new Set(all.map(card => card.id)).size === all.length, '카드 ID 중복');
check(new Set(all.map(card => card.title)).size === all.length, '카드 제목 중복');
check(new Set(all.map(card => card.body)).size === all.length, '카드 본문 중복');
check(soloCards.length >= 40 && soloCards.length <= 60, `솔로 카드 수 ${soloCards.length} (40~60)`);
check(romanceCards.length >= 20 && romanceCards.length <= 30, `로맨스 카드 수 ${romanceCards.length} (20~30)`);

const PETITE = /\bpetite\b|\bsmall girl\b|\bteenage\b/i;
const words = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = text => {
  const list = words(text);
  const set = new Set();
  for (let i = 0; i + 8 <= list.length; i += 1) set.add(list.slice(i, i + 8).join(' '));
  return set;
};
const keyOfCard = card => card.body.split('\n\n')[0].match(/1boy, 1girl, hetero, ([^,]+),/)?.[1] ?? card.body.split('\n\n')[0].match(/1girl, solo, ([^,]+),/)?.[1];

for (const card of all) {
  const raw = card.characterKey;
  const char = Object.entries(CHARACTERS).find(([key]) => key === card.characterKey || CHARACTERS[key].idx === card.characterKey)?.[1]
    ?? Object.values(CHARACTERS).find(item => item.idx === raw);
  const look = IDENTITY[Object.keys(CHARACTERS).find(key => CHARACTERS[key].idx === card.characterKey || key === card.characterKey)];
  const blocks = card.body.split('\n\n');
  check(blocks.length === 8, `${card.id} 8블록 아님(${blocks.length})`);
  check(Boolean(look), `${card.id} 정본 아이덴티티 없음(${card.characterKey})`);
  if (!look) continue;
  check(blocks[2].includes(dnaSentence(look)) && blocks[2].includes(guardSentence(look)), `${card.id} DNA·가드 불일치`);
  check((card.body.match(/1\.\d+::/g) ?? []).length === 1, `${card.id} 1.2:: 1회 아님`);
  check(/\d+mm/.test(blocks[1]) && /(top of her hair|crown of her head)/.test(blocks[1]), `${card.id} 카메라 3층 누락`);
  check(/(carrying the lens height|fixes the camera height)/.test(blocks[1]), `${card.id} 카메라 시점 근거 누락`);
  check(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1, `${card.id} 레벨 태그 1개 아님`);
  check(!MINOR_KEYS.has(Object.keys(CHARACTERS).find(key => CHARACTERS[key].idx === card.characterKey)), `${card.id} 미성년·학생 캐릭터`);
  check(!ADULT_GENITAL_FORBIDDEN.test(card.body), `${card.id} 성기·유륜 어휘`);
  check(!PETITE.test(card.body), `${card.id} petite·teenage 표현`);
  check(!V3_TRAP.test(card.body), `${card.id} 함정 어휘`);
  check(!V3_SLIP.test(card.body), `${card.id} slip 의상`);
  check(!V3_MISS.test(card.body), `${card.id} v3 미스 패턴`);
  check(!ADULT_SPREAD_LEGS.test(card.body), `${card.id} 다리 벌림`);
  check(!WORD_JOIN_TRACE.test(card.body), `${card.id} 단어 접합`);
  check(!PUNCT_DEFECT.test(card.body), `${card.id} 구두점 흔적`);
  check(!/modest neckline|chest fully covered|no visible cleavage/i.test(card.body), `${card.id} 폐지된 목선 가드`);
  check(card.body.endsWith(TAIL), `${card.id} 테일`);
  check(card.body.includes(SPEC), `${card.id} 화풍 규격`);
  check(card.title.endsWith('· LoRA 1.0'), `${card.id} 제목 LoRA 표기`);
  check(card.lora === LORA, `${card.id} LoRA 메타`);
  if (/-R\d+$/.test(card.id)) {
    check(blocks[0].startsWith('masterpiece, best quality, very aesthetic, 1boy, 1girl, hetero, '), `${card.id} 2인 헤더`);
    check(/\bman\b/.test(blocks[3]), `${card.id} 상대 남성 묘사 누락`);
    check(!/1girl, solo/.test(card.body), `${card.id} 2인 카드에 solo 헤더`);
  } else {
    check(blocks[0].startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, '), `${card.id} 솔로 헤더`);
  }
  const partner = Object.values(CHARACTERS).find(item => item.idx === card.characterKey);
  check(Boolean(partner), `${card.id} 작품 도감 키 없음`);
  if (partner) check(char && char.work === partner.work, `${card.id} 작품 불일치`);
}

// 가림 규칙 — invariants와 같은 기준(성기 0 · 앞모습 노출 시 물리적 가림 · 이너웨어)
for (const violation of auditAdultNudity(all)) problems.push(`${violation.id} ${violation.reason}`);

// 같은 캐릭터 안 8단어 겹침
const byChar = new Map();
for (const card of all) {
  const list = byChar.get(card.characterKey) ?? [];
  list.push(card);
  byChar.set(card.characterKey, list);
}
for (const [key, list] of byChar) {
  const sets = list.map(card => runsOf(card.body.split('\n\n').slice(3, 7).join(' ').split(LOCK).join(' ').split(CONTENT_GUARD).join(' ')));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) {
      let shared = 0;
      for (const run of sets[a]) if (sets[b].has(run)) shared += 1;
      check(shared === 0, `${list[a].id}·${list[b].id} 같은 캐릭터 8단어 겹침 ${shared}`);
    }
  }
}

// 배경 문장 전수 고유
const settings = new Map();
for (const card of all) {
  const setting = card.body.split('\n\n')[5];
  check(!settings.has(setting), `${card.id} 배경 문장 중복(${settings.get(setting)})`);
  settings.set(setting, card.id);
}

if (problems.length && !process.env.V95_FORCE) {
  console.error(problems.slice(0, 60).join('\n'));
  console.error(`검사 실패 ${problems.length}건`);
  process.exit(1);
}

// ── 파일 쓰기 ─────────────────────────────────────────────────────────────────
const workTitles = [...new Set(Object.values(CHARACTERS).map(char => char.work))];
const byWork = cards => workTitles
  .map(work => ({ title: work, anime: cards.filter(card => Object.values(CHARACTERS).some(char => char.work === work && card.characterKey === char.idx)) }))
  .filter(entry => entry.anime.length);
const serialize = cards => cards.map(card => `      ${JSON.stringify(card, null, 2).split('\n').join('\n      ')}`).join(',\n');
const buildWorkList = cards => byWork(cards)
  .map(entry => `  {\n    title: ${JSON.stringify(entry.title)},\n    anime: [\n${serialize(entry.anime)}\n    ]\n  }`)
  .join(',\n');

const source = `// 카라 애니메(v95) 성인 원작 확장 — scripts/generate-anime-v95.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 지시(2026-12-10): 성인 확정 캐릭터의 원작 의상·배경 기반 성인 솔로 유혹·분위기·그라비아 컷 +
// 비노골적 2인(1boy, 1girl) 로맨스·밀착 컷. 기존 카드(v73·v75·v92·v93)는 건드리지 않는다.
// 성인 솔로 ${soloCards.length}장(${new Set(SOLO_V95.map(card => card.char)).size}명) · 로맨스 ${romanceCards.length}장(${new Set(ROMANCE_V95.map(card => card.char)).size}명).

const ANIME_V95_ADULT_WORKS = [
${buildWorkList(soloCards)}
];

const ANIME_V95_ROMANCE_WORKS = [
${buildWorkList(romanceCards)}
];

if (typeof module !== 'undefined') module.exports = { ANIME_V95_ADULT_WORKS, ANIME_V95_ROMANCE_WORKS };
`;

writeFileSync(new URL('src/prompts-anime-v95.js', root), source);
console.log(JSON.stringify({
  solo: soloCards.length,
  romance: romanceCards.length,
  characters: new Set(all.map(card => card.characterKey)).size,
  works: workTitles.filter(work => all.some(card => Object.values(CHARACTERS).some(char => char.work === work && card.characterKey === char.idx))).length,
  bytes: source.length
}, null, 2));
