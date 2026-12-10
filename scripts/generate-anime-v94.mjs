// 카라 애니메 v94 생성기 — 원작 성인 솔로 분위기 컷 + 실제 2인 성행위 묘사 컷.
//
// 성민 님 지시(#49930 「그럼 니가 해봐」) → 세린 부장 전달 배치.
//   「v92처럼 태그만 `행위묘사` 달고 본문은 `1girl, solo`인 카드는 만들지 마라. 본문에
//    실제 상대(1boy, 1girl)가 손·허리·다리·무릎·벽·침대·책상·반쯤 벗겨진 옷으로 함께
//    얽히는 컷을 만들어라. 원작 의상·원작 배경 기반 솔로 유혹 컷도 따로 채워라.」
//
// 원칙
//  - 기존 파일(v73·v75·v92·v93)은 건드리지 않는다. 새 모듈 `src/prompts-anime-v94.js`만 새로 쓴다.
//  - 성인 확정 캐릭터만. 미성년·학생 명단(MINOR_KEYS)은 한 장도 넣지 않는다.
//  - 8블록(v73 규격). DNA·가드는 `scripts/data/anime-identity.mjs` 정본을 그대로 쓴다.
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//  - 조립 결과는 쓰기 전에 스스로 검사한다(블록·DNA·가드·금지어·구두점·단어 접합·
//    같은 캐릭터 8단어 겹침·배경 문장 중복·솔로/2인 표식·미성년 성인 컷·레벨 태그).
//
// 실행: node scripts/generate-anime-v94.mjs
import { writeFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { SOLO_V94, PAIR_V94 } from './data/anime-v94-scenes.mjs';
import { DISTANCES, ANGLES, CROP_TOP, CROP_UPPER, CROP_FULL } from './data/anime-v73-scenes.mjs';
import { WORD_JOIN_TRACE, PUNCT_DEFECT } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';

// 성인 확정 캐릭터만. tag·series는 v73 생성기 표기와 같다.
const CHARACTERS = {
  makima: { tag: 'makima', series: 'chainsaw man', ko: '마키마', prefix: 'MAKIMA', work: '체인소 맨' },
  himeno: { tag: 'himeno', series: 'chainsaw man', ko: '히메노', prefix: 'HIMENO', work: '체인소 맨' },
  'yor-forger': { tag: 'yor forger', series: 'spy x family', ko: '요르', prefix: 'YOR', work: '스파이 패밀리' },
  'tifa-lockhart': { tag: 'tifa lockhart', series: 'final fantasy vii', ko: '티파', prefix: 'TIFA', work: '파이널 판타지 VII' },
  '2b': { tag: '2b', series: 'nier: automata', ko: '2B', prefix: 'N2B', work: '니어 오토마타' },
  'raiden-shogun': { tag: 'raiden shogun', series: 'genshin impact', ko: '라이덴 쇼군', prefix: 'RAIDEN', work: '원신' },
  kafka: { tag: 'kafka', series: 'honkai: star rail', ko: '카프카', prefix: 'KAFKA', work: '붕괴: 스타레일' },
  'black-swan': { tag: 'black swan', series: 'honkai: star rail', ko: '블랙 스완', prefix: 'BLACKSWAN', work: '붕괴: 스타레일' },
  'jane-doe': { tag: 'jane doe', series: 'zenless zone zero', ko: '제인 도', prefix: 'JANEDOE', work: '젠레스 존 제로' },
  'yae-miko': { tag: 'yae miko', series: 'genshin impact', ko: '야에 미코', prefix: 'YAEMIKO', work: '원신' },
  esdeath: { tag: 'esdeath', series: 'akame ga kill', ko: '에스데스', prefix: 'ESDEATH', work: '아카메가 벌한다' },
  'kusanagi-motoko': { tag: 'kusanagi motoko', series: 'ghost in the shell', ko: '모토코', prefix: 'MOTOKO', work: '공각기동대' },
  'faye-valentine': { tag: 'faye valentine', series: 'cowboy bebop', ko: '페이', prefix: 'FAYE', work: '카우보이 비밥' },
  'katsuragi-misato': { tag: 'katsuragi misato', series: 'neon genesis evangelion', ko: '미사토', prefix: 'MISATO', work: '신세기 에반게리온' }
};

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
const lensText = lens => `${[85, 28, 24, 84].includes(lens) ? 'an' : 'a'} ${lens}mm lens`;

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

// 조명·팔레트 문장 8종. 같은 캐릭터 카드끼리 8단어가 겹치지 않게 어순을 돌린다.
const LIGHT_FRAMES = [
  (card, [colorA, colorB]) => `${cap(card.light)}, and ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, and ${card.accent} catches the light.`,
  (card, [colorA, colorB]) => `${cap(card.light)}. ${cap(card.reflect)}. The frame holds ${colorA} and ${colorB}; ${card.accent} picks the brightest edge.`,
  (card, [colorA, colorB]) => `${cap(card.reflect)} in ${card.light}. ${cap(colorA)} and ${colorB} set the palette, and ${card.accent} keeps the one note.`,
  (card, [colorA, colorB]) => `${cap(card.light)}, while ${card.reflect}. ${cap(colorA)} and ${colorB} carry the frame, ${card.accent} taking the light.`,
  (card, [colorA, colorB]) => `${cap(card.light)} over ${card.reflect}. ${cap(card.accent)} takes the light while ${colorA} and ${colorB} hold the frame.`,
  (card, [colorA, colorB]) => `${cap(card.reflect)}, ${card.light}. ${cap(card.accent)} keeps one bright note, and ${colorA} with ${colorB} fills the rest.`,
  (card, [colorA, colorB]) => `${cap(card.light)} and ${card.reflect} together. ${cap(colorA)} and ${colorB} divide the frame, and ${card.accent} marks the edge.`,
  (card, [colorA, colorB]) => `${cap(card.reflect)} under ${card.light}. ${cap(colorB)} and ${colorA} share the frame, and ${card.accent} holds the light.`
];

function bodyOf(char, card, index, pair) {
  const look = IDENTITY[card.char];
  if (!look) throw new Error(`정본 아이덴티티 없음: ${card.char}`);
  const pairing = pair ? '1boy, 1girl' : '1girl, solo';
  const header = `masterpiece, best quality, very aesthetic, ${pairing}, ${char.tag}, ${char.series}, ${SPEC}`;
  const camera = cameraOf(card.camera, card.shot, index, card.ground);
  const dna = `${dnaSentence(look)} ${guardSentence(look)}`;
  // 2인 카드는 상대의 옷차림·동작을 같은 블록에 넣는다. 솔로 카드로 도망가지 않게 한다.
  const action = pair
    // 한 문장 안에서 그녀의 옷차림 → 상대 차림 → 그의 동작 → 그녀의 자세로 이어진다.
    ? `${cap(card.outfit)}; ${card.partner}. He ${card.he}. She ${card.pose}.`
    : `${cap(card.outfit)}. She ${card.pose}.`;
  // 솔로와 2인 카드가 같은 순번이면 조명 문장 틀이 겹친다. 2인은 3칸 밀어 쓴다.
  const lighting = LIGHT_FRAMES[(index + (pair ? 3 : 0)) % LIGHT_FRAMES.length](card, card.colors);
  return [header, camera, dna, action, card.expression, card.setting, lighting, TAIL].join('\n\n');
}

function buildCards(list, pair) {
  const counters = new Map();
  return list.map((card, index) => {
    const char = CHARACTERS[card.char];
    if (!char) throw new Error(`캐릭터 표에 없음: ${card.char}`);
    const number = (counters.get(card.char) ?? 0) + 1;
    counters.set(card.char, number);
    const mark = pair ? 'P' : 'S';
    const label = pair ? '2인' : '솔로';
    const id = `KA-V94-${char.prefix}-${mark}${String(number).padStart(2, '0')}`;
    return {
      id,
      title: `${char.ko} 원작 성인 ${label} ${String(number).padStart(2, '0')} · ${card.title} · LoRA 1.0`,
      category: '유혹·그라비아',
      characterKey: card.char,
      shot: card.shot,
      ratio: '2:3 (832×1248)',
      lora: 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)',
      tags: ['성인', '카라 애니메', char.ko, card.level, card.tag, '원작 재현', card.kind],
      body: bodyOf(char, card, number - 1, pair)
    };
  });
}

const soloCards = buildCards(SOLO_V94, false);
const pairCards = buildCards(PAIR_V94, true);
const all = [...soloCards, ...pairCards];

// ── 자체 검사 ─────────────────────────────────────────────────────────────────
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
check(new Set(all.map(card => card.id)).size === all.length, '카드 ID 중복');
check(new Set(all.map(card => card.title)).size === all.length, '카드 제목 중복');
check(new Set(all.map(card => card.body)).size === all.length, '카드 본문 중복');

const GENITAL = /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock|groin|pubic)\b/i;
const EXPLICIT_NOUN = /\b(?:nude|naked|topless|bottomless|lingerie|bralette|bustier|bandeau|harness|no bra|nipple patches?|covered nipples)\b/i;
const TRAP = /window light|candlelight|moonlight|moonlit|qipao|cheongsam/i;
const MISS = /\b(?:pavilion window|windowsill|cheerleader|half-closed eyes|dutch angle)\b/i;
const SLIP = /\bslip\b(?!\s+(?:away|out|off|into|through|past|down|back|under))|\bslip dress\b|\bsatin slip\b/i;
const SPREAD = /\b(?:legs? (?:spread|apart|wide open)|thighs? (?:spread|parted|apart|wide)|between her (?:spread )?legs)\b/i;
const INNER = /\b(?:bra|camisole|bodysuit|tank top|sports bra|briefs|underwear|panties|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|garter|stockings?|thigh-highs?)\b/i;
const REAR = /\b(?:from behind|rear view|back to the camera|back to the lens|her back to|back turned|facing away|seen from the side|side view|profile view|on her stomach|bare back)\b/i;

for (const card of all) {
  const blocks = card.body.split('\n\n');
  const key = card.characterKey;
  const look = IDENTITY[key];
  const pair = card.id.includes('-P');
  check(blocks.length === 8, `${card.id} 8블록 아님(${blocks.length})`);
  check(blocks[2].includes(dnaSentence(look)) && blocks[2].includes(guardSentence(look)), `${card.id} DNA·가드 불일치`);
  check((card.body.match(/1\.\d+::/g) ?? []).length === 1, `${card.id} 1.2:: 1회 아님`);
  check(/\d+mm/.test(blocks[1]) && /(top of her hair|crown of her head)/.test(blocks[1]), `${card.id} 카메라 3층 누락`);
  check(/(carrying the lens height|fixes the camera height)/.test(blocks[1]), `${card.id} 카메라 시점 근거 누락`);
  check(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1, `${card.id} 레벨 태그 1개 아님`);
  check(!MINOR_KEYS.has(key), `${card.id} 미성년·학생 캐릭터`);
  check(!/\\bpetite\\b|\bsmall girl\b|\bschoolgirl\b/i.test(card.body), `${card.id} petite·small girl 표현`);
  check(!GENITAL.test(card.body), `${card.id} 성기·유륜 어휘`);
  check(!EXPLICIT_NOUN.test(card.body), `${card.id} 직접 노출 어휘`);
  check(!TRAP.test(card.body), `${card.id} 함정 어휘`);
  check(!MISS.test(card.body), `${card.id} 미스 패턴`);
  check(!SLIP.test(card.body), `${card.id} slip 의상`);
  check(!SPREAD.test(card.body), `${card.id} 다리 벌림`);
  check(!WORD_JOIN_TRACE.test(card.body), `${card.id} 단어 접합`);
  check(!PUNCT_DEFECT.test(card.body), `${card.id} 구두점 흔적`);
  check(card.title.includes('LoRA 1.0'), `${card.id} 제목 LoRA 1.0 없음`);
  check(card.ratio === '2:3 (832×1248)', `${card.id} 2:3 아님`);
  if (pair) {
    check(blocks[0].includes('1boy, 1girl, '), `${card.id} 2인 표식(1boy, 1girl) 없음`);
    check(blocks[0].includes('1girl, solo') === false, `${card.id} 2인 카드에 solo 표식`);
    check(/\bHe \w/.test(blocks[3]) && /\bShe \w/.test(blocks[3]), `${card.id} 상대 동작·그녀의 자세 누락`);
    check(/\bhis\b/.test(card.body), `${card.id} 상대 신체 지시어(his) 없음`);
    check(card.tags.includes('행위묘사'), `${card.id} 행위묘사 태그 없음`);
  } else {
    check(blocks[0].includes('1girl, solo, '), `${card.id} 솔로 표식 없음`);
    check(!/\b1boy\b/.test(card.body), `${card.id} 솔로 카드에 1boy`);
    check(card.tags.includes('유혹구도'), `${card.id} 유혹구도 태그 없음`);
  }
  // 앞가슴 노출 카드는 이너웨어나 물리적 가림이 있어야 한다(성인 누드 불변식).
  check(INNER.test(blocks[3]) || REAR.test(card.body), `${card.id} 앞가슴 가림(이너웨어) 없음`);
  if (card.tags.includes('L6')) check(REAR.test(card.body), `${card.id} L6인데 뒷모습 아님`);
}

// 같은 캐릭터 안 8단어 겹침 · 배경 문장 중복
const words = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = text => {
  const list = words(text);
  const set = new Set();
  for (let i = 0; i + 8 <= list.length; i += 1) set.add(list.slice(i, i + 8).join(' '));
  return set;
};
const byChar = new Map();
for (const card of all) {
  const list = byChar.get(card.characterKey) ?? [];
  list.push(card);
  byChar.set(card.characterKey, list);
}
for (const [key, list] of byChar) {
  const sets = list.map(card => runsOf(card.body.split('\n\n').slice(3, 7).join(' ')));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) {
      let shared = 0;
      for (const run of sets[a]) if (sets[b].has(run)) shared += 1;
      check(shared === 0, `${list[a].id}·${list[b].id} 같은 캐릭터(${key}) 8단어 겹침 ${shared}`);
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
  // V94_FORCE=1은 원인 분석용(겹침 문장 확인)이다. 실제 산출에는 쓰지 않는다.
  if (process.env.V94_FORCE !== '1') process.exit(1);
}

// ── 파일 쓰기 ─────────────────────────────────────────────────────────────────
const workTitles = [...new Set(all.map(card => CHARACTERS[card.characterKey].work))];
const serialize = cards => cards.map(card => `      ${JSON.stringify(card, null, 2).split('\n').join('\n      ')}`).join(',\n');
const buildWorkList = cards => workTitles
  .map(work => ({ title: work, anime: cards.filter(card => CHARACTERS[card.characterKey].work === work) }))
  .filter(entry => entry.anime.length)
  .map(entry => `  {\n    title: ${JSON.stringify(entry.title)},\n    anime: [\n${serialize(entry.anime)}\n    ]\n  }`)
  .join(',\n');

const source = `// 카라 애니메(v94) 원작 성인 솔로 분위기 컷 + 실제 2인 성행위 묘사 컷 — scripts/generate-anime-v94.mjs 가 생성한다. 직접 고치지 말 것.
// 성민 님 지시(#49930) → 세린 부장 전달: 원작 의상·원작 배경을 입은 성인 캐릭터의 솔로 유혹 컷과
// 상대(1boy, 1girl)가 실제로 얽히는 성행위 직전·중·직후 컷을 나눠 넣는다. 기존 카드는 건드리지 않는다.
// 솔로 ${soloCards.length}장 · 2인 ${pairCards.length}장 · 작품 ${workTitles.length}개 · 캐릭터 ${new Set(all.map(card => card.characterKey)).size}명.

const ANIME_V94_ADULT_WORKS = [
${buildWorkList(all)}
];

if (typeof module !== 'undefined') module.exports = { ANIME_V94_ADULT_WORKS };
`;

writeFileSync(new URL('src/prompts-anime-v94.js', root), source);
console.log(JSON.stringify({
  solo: soloCards.length,
  pair: pairCards.length,
  total: all.length,
  works: workTitles.length,
  characters: new Set(all.map(card => card.characterKey)).size,
  bytes: source.length
}, null, 2));
