// 카라 애니메 v92 생성기 — 원작 재현(의상·배경·전투) + 원작 성인 카드.
//
// 성민 님 지시(2026-12-10, 세린 부전달) 3번:
//   「원작 의상·원작 배경·전투 장면 재현 비중을 높인 신규 카드 추가(호시노·시로코·아리스 등).
//    원작 의상이나 인물을 활용한 유혹·성관계 암시 성인 프롬프트도 성인 캐릭터 위주로 추가.」
//
// 원칙
//  - 기존 파일(v73·v75)은 건드리지 않는다. 새 모듈 `src/prompts-anime-v92.js`만 새로 쓴다.
//  - 일반 카드는 8블록(v73 규격)이다. DNA·가드는 `scripts/data/anime-identity.mjs` 정본을 그대로 쓴다.
//  - 미성년·학생 캐릭터는 일반 카드만. 성인 카드는 성인 캐릭터만(MINOR_KEYS 경계).
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//    미성년 캐릭터 카드에는 하이앵글을 쓰지 않는다(6.5등신 머리가 커 보이는 원인).
//  - 조립 결과는 쓰기 전에 이 스크립트가 스스로 검사한다(블록 수·DNA·가드·금지어·구두점·
//    단어 접합·같은 캐릭터 8단어 겹침·배경 문장 중복·팔레트 밖 색·미성년 성인 컷).
//
// 실행: node scripts/generate-anime-v92.mjs
import { writeFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { GENERAL_V92, ADULT_V92 } from './data/anime-v92-originals.mjs';
import { DISTANCES, ANGLES, LENSES, CROP_TOP, CROP_UPPER, CROP_FULL } from './data/anime-v73-scenes.mjs';
import { WORD_JOIN_TRACE, PUNCT_DEFECT } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';

const CHARACTERS = {
  hoshino: { tag: 'hoshino', series: 'blue archive', ko: '호시노', prefix: 'HOSHINO', work: '블루 아카이브' },
  shiroko: { tag: 'shiroko', series: 'blue archive', ko: '시로코', prefix: 'SHIROKO', work: '블루 아카이브' },
  aris: { tag: 'aris', series: 'blue archive', ko: '아리스', prefix: 'ARIS', work: '블루 아카이브' },
  'misono-mika': { tag: 'misono mika', series: 'blue archive', ko: '미카', prefix: 'MIKA', work: '블루 아카이브' },
  makima: { tag: 'makima', series: 'chainsaw man', ko: '마키마', prefix: 'MAKIMA', work: '체인소 맨' },
  himeno: { tag: 'himeno', series: 'chainsaw man', ko: '히메노', prefix: 'HIMENO', work: '체인소 맨' },
  'yor-forger': { tag: 'yor forger', series: 'spy x family', ko: '요르', prefix: 'YOR', work: '스파이 패밀리' },
  'tifa-lockhart': { tag: 'tifa lockhart', series: 'final fantasy vii', ko: '티파', prefix: 'TIFA', work: '파이널 판타지 VII' },
  '2b': { tag: '2b', series: 'nier: automata', ko: '2B', prefix: 'N2B', work: '니어 오토마타' },
  'raiden-shogun': { tag: 'raiden shogun', series: 'genshin impact', ko: '라이덴 쇼군', prefix: 'RAIDEN', work: '원신' }
};

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
const lensText = lens => `${lens === 85 || lens === 28 || lens === 24 || lens === 84 ? 'an' : 'a'} ${lens}mm lens`;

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

function bodyOf(char, card, index, adult) {
  const look = IDENTITY[card.char];
  if (!look) throw new Error(`정본 아이덴티티 없음: ${card.char}`);
  const header = `masterpiece, best quality, very aesthetic, 1girl, solo, ${char.tag}, ${char.series}, ${SPEC}`;
  const camera = cameraOf(card.camera, card.shot, index, card.ground);
  const dna = `${dnaSentence(look)} ${guardSentence(look)}`;
  const outfit = `${cap(card.outfit)}. She ${card.pose}.`;
  const setting = card.setting;
  const [colorA, colorB] = card.colors;
  // 조명 문장은 카드마다 다른 틀을 쓴다. 같은 캐릭터 카드 사이에 8단어 겹침이 생기지 않게
  // 팔레트·악센트 문장의 어순과 연결어를 8가지로 돌린다.
  const variants = [
    `${cap(card.light)}, and ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, and ${card.accent} catches the light.`,
    `${cap(card.light)}. ${cap(card.reflect)}. The frame holds ${colorA} and ${colorB}; ${card.accent} picks the brightest edge.`,
    `${cap(card.reflect)} in ${card.light}. ${cap(colorA)} and ${colorB} set the palette, and ${card.accent} keeps the one note.`,
    `${cap(card.light)}, while ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, ${card.accent} taking the light.`,
    `${cap(card.light)} over ${card.reflect}. ${cap(card.accent)} takes the light while ${colorA} and ${colorB} hold the frame.`,
    `${cap(card.reflect)}, ${card.light}. ${cap(card.accent)} keeps one bright note, and ${colorA} with ${colorB} fills the rest.`,
    `${cap(card.light)} and ${card.reflect} together. ${cap(colorA)} and ${colorB} divide the frame, and ${card.accent} marks the edge.`,
    `${cap(card.reflect)} under ${card.light}. ${cap(colorB)} and ${colorA} share the frame, and ${card.accent} holds the light.`
  ];
  const lighting = adult ? variants[index % variants.length] : `${variants[index % variants.length]} ${LOCK}`;
  const blocks = [header, camera, dna, outfit, card.expression, setting, lighting, TAIL];
  return blocks.join('\n\n');
}

// ── 조립 ─────────────────────────────────────────────────────────────────────
const counters = new Map();
const nextNumber = key => {
  const value = (counters.get(key) ?? 0) + 1;
  counters.set(key, value);
  return value;
};

const generalCards = GENERAL_V92.map((card, index) => {
  const char = CHARACTERS[card.char];
  const number = nextNumber(card.char);
  const id = `KA-V92-${char.prefix}G${String(number).padStart(2, '0')}`;
  const tags = ['일반', '카라 애니메', char.ko, '원작 재현', card.kind];
  return {
    id,
    title: `${char.ko} 원작 ${String(number).padStart(2, '0')} · ${card.title} · LoRA 0.5`,
    category: char.ko,
    shot: card.shot,
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags,
    body: bodyOf(char, card, number - 1, false)
  };
});

const adultCounters = new Map();
const adultCards = ADULT_V92.map((card, index) => {
  const char = CHARACTERS[card.char];
  const value = (adultCounters.get(card.char) ?? 0) + 1;
  adultCounters.set(card.char, value);
  const id = `KA-V92-${char.prefix}-X${String(value).padStart(2, '0')}`;
  const tags = ['성인', '카라 애니메', char.ko, card.level, card.tag, '원작 재현'];
  return {
    id,
    title: `${char.ko} 원작 성인 ${String(value).padStart(2, '0')} · ${card.title} · LoRA 1.0`,
    category: '유혹·그라비아',
    shot: card.shot,
    ratio: '2:3 (832×1248)',
    // 신규 LoRA 조합(마스터피스 1.0 + 멜랑콜리 0.5) — 고대비·분위기 테스트 카드.
    lora: 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)',
    tags,
    body: bodyOf(char, card, value - 1, true)
  };
});

// ── 자체 검사 ─────────────────────────────────────────────────────────────────
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const all = [...generalCards, ...adultCards];
check(new Set(all.map(card => card.id)).size === all.length, '카드 ID 중복');
check(new Set(all.map(card => card.title)).size === all.length, '카드 제목 중복');
check(new Set(all.map(card => card.body)).size === all.length, '카드 본문 중복');

const COLOUR = /\b(?:ivory|oatmeal|dusty rose|cocoa|pine green|brick red|butter yellow|ash pink|strawberry red|seafoam|cobalt|rose gold|burgundy|wine red|plum|olive|khaki|mauve|beige|emerald|crimson|scarlet|navy|lavender|violet|purple|magenta|teal|aquamarine|amber)\b/i;
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie|naked|nude|topless)\b/i;
const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage|fully buttoned/i;
const GENITAL = /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock|groin|pubic)\b/i;
const REAR = /\b(?:from behind|rear view|back to the camera|back to the lens|her back to|back turned|facing away|seen from the side|side view|profile view|on her stomach|bare back)\b/i;
const SPREAD = /\b(?:legs? (?:spread|apart|wide open)|thighs? (?:spread|parted|apart))\b/i;
const INNER = /\b(?:bra|camisole|bodysuit|tank top|briefs|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|garter|stockings?|thigh-highs?)\b/i;

const words = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = text => {
  const list = words(text);
  const set = new Set();
  for (let i = 0; i + 8 <= list.length; i += 1) set.add(list.slice(i, i + 8).join(' '));
  return set;
};

for (const card of generalCards) {
  const charKey = Object.keys(CHARACTERS).find(key => card.body.includes(`1girl, solo, ${CHARACTERS[key].tag}, `));
  const look = IDENTITY[charKey];
  const blocks = card.body.split('\n\n');
  check(blocks.length === 8, `${card.id} 8블록 아님(${blocks.length})`);
  check(blocks[2].includes(dnaSentence(look)) && blocks[2].includes(guardSentence(look)), `${card.id} DNA·가드 불일치`);
  check((card.body.match(/1\.\d+::/g) ?? []).length === 1, `${card.id} 1.2:: 1회 아님`);
  check(/(carrying the lens height|fixes the camera height)/.test(blocks[1]), `${card.id} 카메라 시점 근거 누락`);
  check(/\d+mm/.test(blocks[1]) && /(top of her hair|crown of her head)/.test(blocks[1]), `${card.id} 카메라 3층 누락`);
  check(!/from just above her brow|from a step above her|tipped downward|angled down/i.test(blocks[1]), `${card.id} 미성년 카드에 하이앵글`);
  const palette = look.palette.map(colour => colour.toLowerCase());
  for (const match of blocks[3].matchAll(new RegExp(COLOUR.source, 'gi'))) {
    const word = match[0].toLowerCase();
    check(palette.some(colour => colour.includes(word) || word.includes(colour)), `${card.id} 팔레트 밖 색(${word})`);
  }
  check(palette.some(colour => blocks[3].toLowerCase().includes(colour)), `${card.id} 시그니처 색 미사용`);
  check(!WORD_JOIN_TRACE.test(card.body), `${card.id} 단어 접합`);
  check(!PUNCT_DEFECT.test(card.body), `${card.id} 구두점 흔적`);
  check(!GUARD_TEXT.test(card.body), `${card.id} 목선 가드`);
  check(MINOR_KEYS.has(charKey), `${card.id} 일반 카드 대상이 미성년·학생 명단이 아님`);
  check(!SEXUAL_MINOR.test(card.body), `${card.id} 미성년 성적 어휘`);
  check(EVERYDAY.test(blocks[3]), `${card.id} 일상 패션 어휘 누락`);
  check(!/(?:nude|naked|topless|bottomless|no bra|lingerie)/i.test(card.body), `${card.id} 일반 카드 노출 어휘`);
}

for (const card of adultCards) {
  const charKey = Object.keys(CHARACTERS).find(key => card.body.includes(`1girl, solo, ${CHARACTERS[key].tag}, `));
  const look = IDENTITY[charKey];
  const blocks = card.body.split('\n\n');
  check(blocks.length === 8, `${card.id} 8블록 아님`);
  check(blocks[2].includes(dnaSentence(look)) && blocks[2].includes(guardSentence(look)), `${card.id} DNA·가드 불일치`);
  check(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1, `${card.id} 레벨 태그 1개 아님`);
  check(!MINOR_KEYS.has(charKey), `${card.id} 성인 카드에 미성년·학생 캐릭터`);
  check(!GENITAL.test(card.body), `${card.id} 성기·유륜 어휘`);
  check(!/\bpetite\b|\bsmall girl\b/i.test(card.body), `${card.id} petite·small girl 표현`);
  if (card.tags.includes('L6')) check(REAR.test(card.body), `${card.id} L6인데 뒷모습 아님`);
  check(!SPREAD.test(card.body), `${card.id} 다리 벌림`);
  check(INNER.test(blocks[3]) || REAR.test(card.body), `${card.id} 앞가슴 가림(이너웨어) 없음`);
  check(!WORD_JOIN_TRACE.test(card.body), `${card.id} 단어 접합`);
  check(!PUNCT_DEFECT.test(card.body), `${card.id} 구두점 흔적`);
  check(!/window light|candlelight|moonlight|moonlit|qipao|cheongsam/i.test(card.body), `${card.id} 함정 어휘`);
}

// 같은 캐릭터 안 8단어 겹침 · 배경 문장 중복
const byChar = new Map();
for (const card of all) {
  const key = card.id.replace(/G\d+$|-X\d+$/, '');
  const list = byChar.get(key) ?? [];
  list.push(card);
  byChar.set(key, list);
}
for (const [key, list] of byChar) {
  const sets = list.map(card => runsOf(card.body.split('\n\n').slice(3, 7).join(' ').split(LOCK).join(' ')));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) {
      let shared = 0;
      for (const run of sets[a]) if (sets[b].has(run)) shared += 1;
      check(shared === 0, `${list[a].id}·${list[b].id} 같은 캐릭터 8단어 겹침 ${shared}`);
    }
  }
}
const settings = new Map();
for (const card of all) {
  const setting = card.body.split('\n\n')[5];
  check(!settings.has(setting), `${card.id} 배경 문장 중복(${settings.get(setting)})`);
  settings.set(setting, card.id);
}

if (problems.length) {
  console.error(problems.slice(0, 40).join('\n'));
  console.error(`검사 실패 ${problems.length}건`);
  process.exit(1);
}

// ── 파일 쓰기 ─────────────────────────────────────────────────────────────────
const workTitles = [...new Set(Object.values(CHARACTERS).map(char => char.work))];
const worksOf = (cards, work) => cards.filter(card => Object.values(CHARACTERS)
  .some(char => char.work === work && card.body.includes(`1girl, solo, ${char.tag}, `)));

const serialize = cards => cards.map(card => `      ${JSON.stringify(card, null, 2).split('\n').join('\n      ')}`).join(',\n');

const buildWorkList = cards => workTitles
  .map(work => ({ title: work, anime: worksOf(cards, work) }))
  .filter(entry => entry.anime.length)
  .map(entry => `  {\n    title: ${JSON.stringify(entry.title)},\n    anime: [\n${serialize(entry.anime)}\n    ]\n  }`)
  .join(',\n');

const source = `// 카라 애니메(v92) 원작 재현 + 원작 성인 카드 — scripts/generate-anime-v92.mjs 가 생성한다. 직접 고치지 말 것.
// 성민 님 지시(2026-12-10 세린 부전달) 3번: 원작 의상·배경·전투 재현 카드를 새로 추가하고,
// 성인 카드는 성인 캐릭터만 원작 의상으로 넣는다. 기존 카드(v73·v75)는 건드리지 않는다.
// 일반 ${generalCards.length}장(호시노·시로코·아리스·미카) · 성인 ${adultCards.length}장(마키마·히메노·요르·티파·2B·라이덴 쇼군).

const ANIME_V92_WORKS = [
${buildWorkList(generalCards)}
];

const ANIME_V92_ADULT_WORKS = [
${buildWorkList(adultCards)}
];

if (typeof module !== 'undefined') module.exports = { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS };
`;

writeFileSync(new URL('src/prompts-anime-v92.js', root), source);
console.log(JSON.stringify({
  general: generalCards.length,
  adult: adultCards.length,
  characters: new Set([...generalCards, ...adultCards].map(card => card.id.replace(/G\d+$|-X\d+$/, ''))).size,
  bytes: source.length
}, null, 2));
