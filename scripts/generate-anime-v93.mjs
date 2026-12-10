// 카라 애니메 v93 생성기 — 인기 작품 원작 의상·배경·전투·애니 상황 확장.
//
// 세린 부장 지시(2026-12-10 19:30·19:31, 하리 님 전달):
//   「블루 아카이브 전투·상황 보강 + 원신·붕괴: 스타레일·체인소맨·승리의 여신: 니케·명조·
//    페이트(FGO)·귀멸의 칼날 등 인기 작품 캐릭터들의 원작 의상·배경·실제 교전/전투·애니 속 상황
//    프롬프트 카드를 추가. 8블록 구조, 카메라 3층, `1.2::` 카라애니메 규칙 준수. 기존 카드 삭제 0건.」
//
// 원칙
//  - 기존 파일(v73·v75·v92)은 건드리지 않는다. 새 모듈 `src/prompts-anime-v93.js`만 새로 쓴다.
//  - 일반 카드는 8블록(v73 규격)이다. DNA·가드는 `scripts/data/anime-identity.mjs` 정본을 그대로 쓴다.
//  - 미성년·학생 캐릭터는 일반 카드만. 성인 카드는 만들지 않는다(v93은 일반 확장만).
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//    미성년 캐릭터 카드에는 하이앵글을 쓰지 않는다(6.5등신 머리가 커 보이는 원인).
//  - 조립 결과는 쓰기 전에 이 스크립트가 스스로 검사한다(블록 수·DNA·가드·금지어·구두점·
//    단어 접합·같은 캐릭터 8단어 겹침·배경 문장 중복·팔레트 밖 색·미성년 성적 어휘).
//
// 실행: node scripts/generate-anime-v93.mjs
import { writeFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { GENERAL_V93, GENERAL_V93_B, GENERAL_V93_C } from './data/anime-v93-scenes.mjs';
import { DISTANCES, ANGLES, CROP_TOP, CROP_UPPER, CROP_FULL } from './data/anime-v73-scenes.mjs';
import { WORD_JOIN_TRACE, PUNCT_DEFECT } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';

const CHARACTERS = {
  // 블루 아카이브
  hoshino: { tag: 'hoshino', series: 'blue archive', ko: '호시노', prefix: 'HOSHINO', work: '블루 아카이브' },
  shiroko: { tag: 'shiroko', series: 'blue archive', ko: '시로코', prefix: 'SHIROKO', work: '블루 아카이브' },
  aris: { tag: 'aris', series: 'blue archive', ko: '아리스', prefix: 'ARIS', work: '블루 아카이브' },
  'misono-mika': { tag: 'misono mika', series: 'blue archive', ko: '미카', prefix: 'MIKA', work: '블루 아카이브' },
  asuna: { tag: 'asuna', series: 'blue archive', ko: '아스나 (블루 아카이브)', prefix: 'ASUNA', work: '블루 아카이브' },
  // 원신
  'raiden-shogun': { tag: 'raiden shogun', series: 'genshin impact', ko: '라이덴 쇼군', prefix: 'RAIDEN', work: '원신' },
  navia: { tag: 'navia', series: 'genshin impact', ko: '나비아', prefix: 'NAVIA', work: '원신' },
  furina: { tag: 'furina', series: 'genshin impact', ko: '푸리나', prefix: 'FURINA', work: '원신' },
  ganyu: { tag: 'ganyu', series: 'genshin impact', ko: '감우', prefix: 'GANYU', work: '원신' },
  'yae-miko': { tag: 'yae miko', series: 'genshin impact', ko: '야에 미코', prefix: 'YAE', work: '원신' },
  dehya: { tag: 'dehya', series: 'genshin impact', ko: '데히야', prefix: 'DEHYA', work: '원신' },
  clorinde: { tag: 'clorinde', series: 'genshin impact', ko: '클로린드', prefix: 'CLORINDE', work: '원신' },
  arlecchino: { tag: 'arlecchino', series: 'genshin impact', ko: '아를레키노', prefix: 'ARLE', work: '원신' },
  mualani: { tag: 'mualani', series: 'genshin impact', ko: '무알라니', prefix: 'MUALANI', work: '원신' },
  'hu-tao': { tag: 'hu tao', series: 'genshin impact', ko: '호두', prefix: 'HUTAO', work: '원신' },
  // 붕괴: 스타레일
  kafka: { tag: 'kafka', series: 'honkai: star rail', ko: '카프카', prefix: 'KAFKA', work: '붕괴: 스타레일' },
  acheron: { tag: 'acheron', series: 'honkai: star rail', ko: '아케론', prefix: 'ACHERON', work: '붕괴: 스타레일' },
  firefly: { tag: 'firefly', series: 'honkai: star rail', ko: '반디', prefix: 'FIREFLY', work: '붕괴: 스타레일' },
  robin: { tag: 'robin', series: 'honkai: star rail', ko: '로빈', prefix: 'ROBIN', work: '붕괴: 스타레일' },
  'black-swan': { tag: 'black swan', series: 'honkai: star rail', ko: '블랙 스완', prefix: 'SWAN', work: '붕괴: 스타레일' },
  sparkle: { tag: 'sparkle', series: 'honkai: star rail', ko: '스파클', prefix: 'SPARKLE', work: '붕괴: 스타레일' },
  himeko: { tag: 'himeko', series: 'honkai: star rail', ko: '히메코', prefix: 'HIMEKO', work: '붕괴: 스타레일' },
  jade: { tag: 'jade', series: 'honkai: star rail', ko: '제이드', prefix: 'JADE', work: '붕괴: 스타레일' },
  // 체인소 맨
  makima: { tag: 'makima', series: 'chainsaw man', ko: '마키마', prefix: 'MAKIMA', work: '체인소 맨' },
  himeno: { tag: 'himeno', series: 'chainsaw man', ko: '히메노', prefix: 'HIMENO', work: '체인소 맨' },
  power: { tag: 'power', series: 'chainsaw man', ko: '파워', prefix: 'POWER', work: '체인소 맨' },
  reze: { tag: 'reze', series: 'chainsaw man', ko: '레제', prefix: 'REZE', work: '체인소 맨' },
  // 니케
  rapi: { tag: 'rapi', series: 'nikke', ko: '라피', prefix: 'RAPI', work: '니케' },
  modernia: { tag: 'modernia', series: 'nikke', ko: '모더니아', prefix: 'MODERNIA', work: '니케' },
  // 명조
  yinlin: { tag: 'yinlin', series: 'wuthering waves', ko: '음림', prefix: 'YINLIN', work: '명조: 워더링 웨이브' },
  changli: { tag: 'changli', series: 'wuthering waves', ko: '장리', prefix: 'CHANGLI', work: '명조: 워더링 웨이브' },
  camellya: { tag: 'camellya', series: 'wuthering waves', ko: '카멜리아', prefix: 'CAMELLYA', work: '명조: 워더링 웨이브' },
  'the-shorekeeper': { tag: 'the shorekeeper', series: 'wuthering waves', ko: '파수인', prefix: 'SHOREKEEPER', work: '명조: 워더링 웨이브' },
  chisha: { tag: 'chisha', series: 'wuthering waves', ko: '치샤', prefix: 'CHISHA', work: '명조: 워더링 웨이브' },
  // Fate/Grand Order
  'artoria-pendragon': { tag: 'artoria pendragon', series: 'fate', ko: '아르토리아', prefix: 'ARTORIA', work: 'Fate/Grand Order' },
  'jeanne-d-arc': { tag: "jeanne d'arc (alter)", series: 'fate', ko: '잔느 얼터', prefix: 'JEANNE', work: 'Fate/Grand Order' },
  ishtar: { tag: 'ishtar', series: 'fate', ko: '이슈타르', prefix: 'ISHTAR', work: 'Fate/Grand Order' },
  scathach: { tag: 'scathach', series: 'fate', ko: '스카사하', prefix: 'SCATHACH', work: 'Fate/Grand Order' },
  // 귀멸의 칼날
  'shinobu-kocho': { tag: 'shinobu kocho', series: 'kimetsu no yaiba', ko: '시노부', prefix: 'SHINOBU', work: '귀멸의 칼날' },
  'kanroji-mitsuri': { tag: 'kanroji mitsuri', series: 'kimetsu no yaiba', ko: '미츠리', prefix: 'MITSURI', work: '귀멸의 칼날' }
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

function bodyOf(char, card, index) {
  const look = IDENTITY[card.char];
  if (!look) throw new Error(`정본 아이덴티티 없음: ${card.char}`);
  const header = `masterpiece, best quality, very aesthetic, 1girl, solo, ${char.tag}, ${char.series}, ${SPEC}`;
  const camera = cameraOf(card.camera, card.shot, index, card.ground);
  const dna = `${dnaSentence(look)} ${guardSentence(look)}`;
  const outfit = `${cap(card.outfit)}. She ${card.pose}.`;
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
  const lighting = `${variants[index % variants.length]} ${LOCK}`;
  const blocks = [header, camera, dna, outfit, card.expression, card.setting, lighting, TAIL];
  return blocks.join('\n\n');
}

// ── 조립 ─────────────────────────────────────────────────────────────────────
const counters = new Map();
const nextNumber = key => {
  const value = (counters.get(key) ?? 0) + 1;
  counters.set(key, value);
  return value;
};

const source = [...GENERAL_V93, ...GENERAL_V93_B, ...GENERAL_V93_C];
const generalCards = source.map((card, index) => {
  const char = CHARACTERS[card.char];
  if (!char) throw new Error(`캐릭터 표에 없음: ${card.char}`);
  const number = nextNumber(card.char);
  const id = `KA-V93-${char.prefix}G${String(number).padStart(2, '0')}`;
  const tags = ['일반', '카라 애니메', char.ko, '원작 재현', card.kind];
  return {
    id,
    title: `${char.ko} 원작 ${String(number).padStart(2, '0')} · ${card.title} · LoRA 0.5`,
    category: char.ko,
    shot: card.shot,
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags,
    body: bodyOf(char, card, number - 1)
  };
});

// ── 자체 검사 ─────────────────────────────────────────────────────────────────
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const all = generalCards;
check(new Set(all.map(card => card.id)).size === all.length, '카드 ID 중복');
check(new Set(all.map(card => card.title)).size === all.length, '카드 제목 중복');
check(new Set(all.map(card => card.body)).size === all.length, '카드 본문 중복');
check(new Set(all.map(card => card.title.replace(/^.* · /, ''))).size > 0, '제목 형식');

const COLOR_WORDS = ['ivory', 'oatmeal', 'rose', 'pink', 'cocoa', 'green', 'red', 'yellow', 'seafoam', 'cobalt', 'burgundy', 'wine', 'plum', 'olive', 'khaki', 'mauve', 'beige', 'emerald', 'crimson', 'scarlet', 'navy', 'lavender', 'violet', 'purple', 'magenta', 'teal', 'aquamarine', 'amber', 'gold', 'silver', 'black', 'white', 'grey', 'gray', 'blue', 'brown', 'orange', 'coral', 'cream', 'charcoal', 'indigo', 'blonde'];
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie|naked|nude|topless)\b/i;
const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage|fully buttoned/i;
const EVERYDAY = /\b(?:kimono|uniform|blazer|blouse|shirt|skirt|dress|gown|gowns|coat|coats|robe|robes|jacket|suit|haori|armour|armor|gear|sneakers|loafers|boots|sandals|obi|scarf|tie|ribbon|hat|gloves|harness|sash|apron|bodysuit)\b/i;
const HIGH_ANGLE = /just above her brow|from a step above her|tipped downward|angled down|tilted down/i;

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
  check(MINOR_KEYS.has(charKey) ? !HIGH_ANGLE.test(blocks[1]) : true, `${card.id} 미성년 카드에 하이앵글`);
  const palette = look.palette.map(colour => colour.toLowerCase());
  for (const word of new Set(blocks[3].toLowerCase().match(new RegExp(`\\b(?:${COLOR_WORDS.join('|')})\\b`, 'g')) ?? [])) {
    check(palette.some(colour => colour.includes(word)), `${card.id} 팔레트 밖 색(${word})`);
  }
  check(palette.some(colour => blocks[3].toLowerCase().includes(colour.split(' ')[0])), `${card.id} 시그니처 색 미사용`);
  check(!WORD_JOIN_TRACE.test(card.body), `${card.id} 단어 접합`);
  check(!PUNCT_DEFECT.test(card.body), `${card.id} 구두점 흔적`);
  check(!GUARD_TEXT.test(card.body), `${card.id} 목선 가드`);
  check(EVERYDAY.test(blocks[3]), `${card.id} 원작 의상 어휘 누락`);
  check(!/(?:nude|naked|topless|bottomless|no bra|lingerie)/i.test(card.body), `${card.id} 일반 카드 노출 어휘`);
  if (MINOR_KEYS.has(charKey)) check(!SEXUAL_MINOR.test(card.body), `${card.id} 미성년 성적 어휘`);
  check(['원작 의상', '원작 배경', '전투', '애니 상황'].includes(card.tags[4]), `${card.id} 장면 종류 태그`);
}

// 같은 캐릭터 안 8단어 겹침 · 배경 문장 중복
const byChar = new Map();
for (const card of all) {
  const key = card.id.replace(/G\d+$/, '');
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
  console.error(problems.slice(0, 60).join('\n'));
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

const file = `// 카라 애니메(v93) 원작 의상·배경·전투·애니 상황 확장 — scripts/generate-anime-v93.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 지시(2026-12-10): 블루 아카이브 전투·상황 보강 + 원신·붕괴: 스타레일·체인소 맨·니케·명조·
// Fate/Grand Order·귀멸의 칼날 캐릭터의 원작 의상·배경·전투·애니 상황 카드. 기존 카드는 건드리지 않는다.
// 일반 ${generalCards.length}장 · 작품 ${workTitles.length}개 · 캐릭터 ${Object.keys(CHARACTERS).length}명.

const ANIME_V93_WORKS = [
${buildWorkList(generalCards)}
];

if (typeof module !== 'undefined') module.exports = { ANIME_V93_WORKS };
`;

writeFileSync(new URL('src/prompts-anime-v93.js', root), file);
console.log(JSON.stringify({
  general: generalCards.length,
  works: workTitles.length,
  characters: Object.keys(CHARACTERS).length,
  bytes: file.length
}, null, 2));
