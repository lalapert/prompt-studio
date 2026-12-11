// 카라 애니메(v96) 보강 생성기 — 2026-12-11 세린 부장 지시.
//
// 지시(성민 님 → 세린 부장 → 루나):
//   ① 일반 탭 20컷 미만 캐릭터를 전수 조회해 모두 **일반 20컷 이상**으로 보강
//   ② 기존 작품의 인기 성인 여캐 신규 인물 6명 추가 — 각 **일반 20컷 + 성인 10컷**
//   ③ 미성년·학생 캐릭터 성인 컷 금지 · 니케 신규 캐릭터 금지 · 기존 검증 카드 훼손 금지
//
// 생성 원칙은 v73 생성기와 같다.
//  - 카라 애니메 공식 규격(`masterpiece, best quality, very aesthetic, 1girl, solo, <캐릭터>,
//    <작품>, top-tier 2D anime illustration ... no 3D look.`)과 8블록 문단(\n\n)을 지킨다.
//  - 정본 아이덴티티(`scripts/data/anime-identity.mjs`)를 카드마다 같은 문장으로 고정한다.
//  - 같은 캐릭터의 기존 카드와 8단어 이상 겹치는 장면 문장을 만들지 않는다.
//  - 일반 카드에는 잠금 문구(`tasteful non-explicit framing ...`)를 넣고, 성인 카드에는 넣지 않는다.
//  - 부족분만 만든다 — 이미 20컷 이상인 캐릭터는 건드리지 않고, 기존 카드는 한 장도 고치지 않는다.
//
// 실행: node scripts/generate-anime-v96.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import {
  WORK_VIBES, PLACES, PLACEMENTS, SPACES, DETAILS, LIGHTS, REFLECTS,
  STANCES, PROP_ACTIONS, FREE_ACTIONS,
  MOUTHS, CHINS, GAZES, DISTANCES, ANGLES, LENSES, CROP_TOP, CROP_UPPER, CROP_FULL
} from './data/anime-v73-scenes.mjs';
import { IDENTITY, dnaSentence, guardSentence, wardrobeCandidates } from './data/anime-identity.mjs';
import { ADULT_SCENES_V96 } from './data/anime-v96-adult.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const { WORK_CATALOG } = load('src/prompts.js', ['WORK_CATALOG']);
const { ADULT_WORK_CATALOG } = load('src/prompts-adult.js', ['ADULT_WORK_CATALOG']);
const { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS } = load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const { ANIME_V75_WORKS, ANIME_V75_ADULT_WORKS } = load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS } = load('src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
const { ANIME_V93_WORKS } = load('src/prompts-anime-v93.js', ['ANIME_V93_WORKS']);
const { ANIME_V94_ADULT_WORKS } = load('src/prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']);
const { ANIME_V95_ADULT_WORKS, ANIME_V95_ROMANCE_WORKS } = load('src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

// ── 카탈로그 병합 (src/app.js의 mergeAnimeWorks와 같은 순서) ────────────────────
const generalWorks = new Map(WORK_CATALOG.map(work => [work.title, [...(work.anime ?? [])]]));
const adultWorks = new Map(ADULT_WORK_CATALOG.map(work => [work.title, [...(work.anime ?? [])]]));
const merge = (target, extras) => {
  for (const extra of extras) {
    if (!target.has(extra.title)) target.set(extra.title, []);
    target.get(extra.title).push(...extra.anime);
  }
};
merge(generalWorks, ANIME_V73_WORKS); merge(adultWorks, ANIME_V73_ADULT_WORKS);
merge(generalWorks, ANIME_V75_WORKS); merge(adultWorks, ANIME_V75_ADULT_WORKS);
merge(generalWorks, ANIME_V92_WORKS); merge(adultWorks, ANIME_V92_ADULT_WORKS);
merge(generalWorks, ANIME_V93_WORKS);
merge(adultWorks, ANIME_V94_ADULT_WORKS);
merge(adultWorks, ANIME_V95_ADULT_WORKS); merge(adultWorks, ANIME_V95_ROMANCE_WORKS);

const existingBodies = new Set();
const existingTitles = new Set();
for (const cards of [...generalWorks.values(), ...adultWorks.values()]) {
  for (const card of cards) {
    existingBodies.add(card.body);
    existingTitles.add(card.title);
  }
}

// ── 화풍 상수 ─────────────────────────────────────────────────────────────────
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const RIGHT_HANDS = ['one hand', 'her right hand', 'the near hand', 'a hand', 'her free hand'];
const LEFT_HANDS = ['the other', 'her left hand', 'the far hand', 'the second hand', 'her other hand'];
const ACCENT_SPOTS = [
  'her cuff', 'her belt', 'her collar', 'her sleeve edge', 'her wrist', 'her shoe strap',
  'her lapel', 'her hair ribbon', 'her shoulder seam', 'the tie at her waist'
];

const wordRuns = text => {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
  return set;
};

const hashOf = value => {
  let h = 2166136261;
  for (const char of value) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822507);
  h ^= h >>> 13; h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
};

const capFirst = text => text.charAt(0).toUpperCase() + text.slice(1);
const slugOf = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toUpperCase();

// ── 기존 카드에서 캐릭터 정보 읽기 ────────────────────────────────────────────
// 카드 본문 헤더(`1girl, solo, <태그>, <작품>,`)와 `An anime illustration of <이름>,`에서
// 태그·작품 표기·영문 이름을 그대로 가져온다. 새 값을 지어내지 않는다.
function headerOf(card) {
  const text = String(card.body).replace(/\s+/g, ' ');
  const tag = text.match(/1girl, solo, ([^,]+), ([^,]+),/) ?? text.match(/1girl, solo, ([^,]+),/);
  const name = text.match(/An anime illustration of ([^,]+),/);
  // `ubel \\(sousou no frieren\\)`처럼 작품 표기가 괄호로 붙은 카드가 있다. 태그만 남긴다.
  const clean = value => String(value ?? '').replace(/\\/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return { tag: clean(tag?.[1]), series: clean(tag?.[2]), name: clean(name?.[1]) };
}

const IDENTITY_ALIASES = { 'aerith-gainsborough': 'aerith' };
function identityKeyOf(tag, workTitle) {
  const slug = slugOf(tag).toLowerCase();
  if (slug === 'asuna' && workTitle === '소드 아트 온라인') return 'asuna-sao';
  const key = IDENTITY_ALIASES[slug] ?? slug;
  return IDENTITY[key] ? key : null;
}

// 작품 색인에서 캐릭터 표기(한글 라벨)를 가져온다.
const labelIndex = new Map();
for (const work of WORK_INDEX) {
  for (const character of work.characters) labelIndex.set(`${work.title}|${character.key}`, character.label);
}

const perCharacter = new Map();
const recordCard = (workTitle, card, bucket) => {
  const key = characterKeyOfCard(workTitle, card);
  const id = `${workTitle}|${key}`;
  if (!perCharacter.has(id)) perCharacter.set(id, { workTitle, key, general: 0, adult: 0, cards: [] });
  const row = perCharacter.get(id);
  row[bucket] += 1;
  row.cards.push(card);
};
for (const [title, cards] of generalWorks) for (const card of cards) recordCard(title, card, 'general');
for (const [title, cards] of adultWorks) for (const card of cards) recordCard(title, card, 'adult');

// ── 신규 인물 6명 ────────────────────────────────────────────────────────────
// 원작에서 성인인 인기 여캐만 고른다. 미성년·학생 설정, 니케 신규 캐릭터는 넣지 않는다.
const NEW_CHARACTERS = [
  { key: 'yelan', work: '원신', ko: '야란', tag: 'yelan', series: 'genshin impact', prefix: 'YELAN' },
  { key: 'xianyun', work: '원신', ko: '한운', tag: 'xianyun', series: 'genshin impact', prefix: 'XIANYUN' },
  { key: 'ruan-mei', work: '붕괴: 스타레일', ko: '완매', tag: 'ruan mei', series: 'honkai: star rail', prefix: 'RUANMEI' },
  { key: 'jingliu', work: '붕괴: 스타레일', ko: '경류', tag: 'jingliu', series: 'honkai: star rail', prefix: 'JINGLIU' },
  { key: 'tsukishiro-yanagi', work: '젠레스 존 제로', ko: '츠키시로 야나기', tag: 'tsukishiro yanagi', series: 'zenless zone zero', prefix: 'YANAGI' },
  { key: 'zani', work: '명조: 워더링 웨이브', ko: '젠니', tag: 'zani', series: 'wuthering waves', prefix: 'ZANI' }
];

const TARGET = 20;
const TARGET_ADULT = 10;

// ── 조합기 ────────────────────────────────────────────────────────────────────
function makePicker(salt, group, pending) {
  const used = new Set();
  return (pool, tag, key, composite = '') => {
    const offset = salt(key) % pool.length;
    for (let step = 0; step < pool.length; step += 1) {
      const item = pool[(offset + step) % pool.length];
      const atom = `${tag}|${item}${composite ? `|${composite}` : ''}`;
      if (group.atoms.has(atom) || pending.has(atom) || used.has(atom)) continue;
      used.add(atom);
      pending.add(atom);
      return item;
    }
    return pool[offset];
  };
}

function dressAndLight(look, salt, pick, variant, prop, light, reflect) {
  const toneOrder = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]][salt('tone') % 6]
    .map(index => look.palette[index]);
  const [toneTop, toneBottom, toneExtra] = toneOrder;
  const top = pick(wardrobeCandidates(look, 'tops', [toneTop, toneBottom]), 'top', 'top');
  const bottom = pick(wardrobeCandidates(look, 'bottoms', [toneBottom, toneExtra]), 'bottom', 'bottom');
  const shoes = pick(wardrobeCandidates(look, 'shoes', [toneTop, toneExtra]), 'shoes', 'shoes');
  const extra = pick(wardrobeCandidates(look, 'extras', [toneExtra, toneTop]), 'extra', 'extra');
  const stance = pick(STANCES, 'stance', 'stance');
  // 소품이 `down`으로 끝나면(`a phone face down`) `sets … down` 동작을 쓰지 않는다 — `face down down` 방지.
  // (2026-12-11 하린 교차검수 P2-4: 단어 경계 앞 역슬래시가 두 번 겹쳐 적혀 가드가 늘 거짓이었다.)
  const actions = /\bdown$/.test(prop) ? PROP_ACTIONS.filter(action => !action.startsWith('sets ')) : PROP_ACTIONS;
  const action = pick(actions, 'act', 'act', prop);
  const free = pick(FREE_ACTIONS, 'free', 'free');
  const accent = pick(ACCENT_SPOTS, 'accent', 'accent');
  if ([top, bottom, shoes, extra, stance, action, free, accent].some(value => !value)) return null;

  const pairStart = salt('pair') % 3;
  const [colorA, colorB] = [toneTop, toneBottom, toneExtra, toneTop].slice(pairStart, pairStart + 2);
  const rightHand = `${RIGHT_HANDS[salt('rightHand') % RIGHT_HANDS.length]} ${action.replace('{prop}', prop)}`;
  const leftHand = `${LEFT_HANDS[salt('leftHand') % LEFT_HANDS.length]} ${free}`;
  const outfit = `${capFirst(top)}, ${bottom}, ${shoes} and ${extra}. She ${stance}, ${rightHand}, ${leftHand}.`;
  const lighting = [
    `${capFirst(light)}, and ${reflect}. ${capFirst(colorA)} and ${colorB} carry the frame, and ${accent} catches the light. ${LOCK}`,
    `${capFirst(light)}. ${capFirst(reflect)}. The frame holds ${colorA} and ${colorB}; ${accent} picks up the brightest edge. ${LOCK}`,
    `${capFirst(reflect)} in ${light}. ${capFirst(colorA)} and ${colorB} set the palette, and ${accent} holds the one note. ${LOCK}`,
    `${capFirst(light)}, while ${reflect}. ${capFirst(colorA)} and ${colorB} carry the frame, ${accent} catching the light. ${LOCK}`
  ][variant % 4];
  return { outfit, lighting };
}

// 기존 카드의 장면 문장(의상·표정·배경·조명) 8단어 묶음. 새 카드는 이 묶음과 겹치지 않는다.
function sceneRunsOf(body) {
  const blocks = String(body).split('\n\n');
  const scene = (blocks.length >= 7 ? blocks.slice(3, 7).join(' ') : String(body)).split(LOCK).join(' ');
  return [...wordRuns(scene)];
}

function composeGeneral(character, index, number, attempt) {
  const look = IDENTITY[character.key];
  if (!look) return null;
  const shot = index % 4 === 0 ? 'full' : 'upper';
  const vibes = WORK_VIBES[character.work] ?? ['urban'];
  const pool = PLACES.filter(place => place.vibes.some(vibe => vibes.includes(vibe)));
  if (!pool.length) return null;

  const group = character.group;
  const salt = key => hashOf(`${character.prefix}|${number}|${attempt}|${key}`);
  const pending = new Set();
  const pick = makePicker(salt, group, pending);

  // 배경은 그 캐릭터가 아직 덜 쓴 곳을 우선한다(같은 작품 캐릭터끼리 배경이 몰리지 않게).
  const load = pool.map(place => character.placeCount.get(place.id) ?? 0);
  const least = Math.min(...load);
  const balanced = pool.filter((place, i) => load[i] <= least + 1);
  const place = balanced[salt('place') % balanced.length];
  const family = place.vibes.find(vibe => DETAILS[vibe]) ?? 'urban';

  const detail = pick(DETAILS[family], 'detail', 'detail');
  const placement = pick(PLACEMENTS, 'placement', 'placement');
  const light = pick(LIGHTS[family], 'light', 'light');
  const reflect = pick(REFLECTS[family], 'reflect', 'reflect');
  const prop = pick(place.props, 'prop', 'prop');
  const mouth = pick(MOUTHS, 'mouth', 'mouth');
  const chin = pick(CHINS, 'chin', 'chin');
  const gaze = pick(GAZES, 'gaze', 'gaze');
  const space = pick(SPACES, 'space', 'space');
  if ([detail, placement, light, reflect, prop, mouth, chin, gaze, space].some(value => !value)) return null;

  const variant = salt('variant') % 5;
  const dress = dressAndLight(look, salt, pick, variant, prop, light, reflect);
  if (!dress) return null;

  const distance = DISTANCES[salt('distance') % DISTANCES.length];
  // 2026-12-11 하린 교차검수 P2-8: `at chin height, squarely on`처럼 전치사 `on`으로 끝나는 앵글 문구 뒤에
  // 렌즈 절의 `on`이 또 붙어 `squarely on on a 24mm lens`(일반 26장)가 났다. 전치사로 끝나는 앵글은
  // 쓰지 않되, 앵글 지수 자체는 그대로 두고(다른 카드 문장이 한 글자도 밀리지 않게) 걸린 카드만 다음 앵글로 넘긴다.
  let angleIndex = salt('angle') % ANGLES.length;
  for (let step = 0; step < ANGLES.length && ANGLES[angleIndex].phrase.endsWith(' on'); step += 1) {
    angleIndex = (angleIndex + 1) % ANGLES.length;
  }
  const angle = ANGLES[angleIndex];
  const lens = LENSES[salt('lens') % LENSES.length];
  const plane = angle.dir === 'low' ? place.planes[0] : angle.dir === 'high' ? place.planes[2] : place.planes[1];
  const topCrop = CROP_TOP[salt('cropTop') % CROP_TOP.length];
  const bottomCrop = shot === 'full'
    ? CROP_FULL[salt('cropBottom') % CROP_FULL.length].replace('{ground}', place.ground)
    : CROP_UPPER[salt('cropBottom') % CROP_UPPER.length];
  const lensText = `${lens === 85 ? 'an' : 'a'} ${lens}mm lens`;

  const camera = [
    `${distance} ${angle.phrase} on ${lensText}; the frame opens on ${topCrop} and closes at ${bottomCrop}, ${plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${topCrop} sits at the top of the frame and ${bottomCrop} at the bottom, with ${plane} giving the lens its height.`,
    `${distance} ${angle.phrase} with ${lensText}, framing from ${topCrop} to ${bottomCrop}; ${plane} fixes the camera height.`
  ][salt('camera') % 3];

  const expression = [
    `Her mouth ${mouth}, her chin ${chin}, and her eyes ${gaze}.`,
    `Her mouth ${mouth}; her chin ${chin}; her eyes ${gaze}.`,
    `Her mouth ${mouth} while her chin ${chin} and her eyes ${gaze}.`,
    `Her mouth ${mouth}, chin ${chin}, eyes ${gaze}.`,
    `Her mouth ${mouth}, her chin ${chin}, and her eyes ${gaze}.`,
    `Her mouth ${mouth} and her chin ${chin}; her eyes ${gaze}.`
  ][variant % 6];

  const setting = [
    `${capFirst(place.base)}, ${detail} ${placement}. ${capFirst(space)}.`,
    `${capFirst(place.base)}. ${capFirst(detail)} ${placement}. ${capFirst(space)}.`,
    `${capFirst(detail)} ${placement}, ${place.base}. ${capFirst(space)}.`,
    `${capFirst(place.base)} — ${detail} ${placement}. ${capFirst(space)}.`
  ][variant % 4];

  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series}, ${SPEC}`,
    camera,
    `${dnaSentence(look)} ${guardSentence(look)}`,
    dress.outfit,
    expression,
    setting,
    dress.lighting,
    TAIL
  ];
  const body = blocks.join('\n\n');
  if (existingBodies.has(body)) return null;
  // 조립 결과에 중복 전치사(`on on`)가 남으면 이 조합은 버린다 — 위 앵글 가드가 막지만, 이중으로 세운다.
  if (/(?<![-\w])on on\b/i.test(body)) return null;

  // 같은 캐릭터의 기존 카드와 8단어 이상 겹치지 않는다.
  const sceneText = [dress.outfit, expression, setting, dress.lighting].join(' ').split(LOCK).join(' ');
  const runs = wordRuns(sceneText);
  for (const run of runs) if (group.runs.has(run)) return null;

  const title = `${character.ko} 카라 ${String(number).padStart(2, '0')} · ${place.ko} · LoRA 0.5`;
  if (existingTitles.has(title)) return null;

  return {
    card: {
      id: `KA-V96-${character.prefix}G${String(number).padStart(2, '0')}`,
      title,
      category: character.ko,
      shot,
      ratio: '2:3 (832×1248)',
      lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
      // 장면 태그를 붙여야 작품 도감 3단(작품→인물→장면) 필터가 실제로 동작한다.
      tags: ['일반', '카라 애니메', character.ko, place.tag, '일상'],
      body
    },
    runs: [...runs],
    placeId: place.id
  };
}

// ── 성인 표정 조합 — 입·고개·시선 세 절을 돌려 쓴다 ──────────────────────────
// 2026-12-11 하린 교차검수 P2-3: 표정 문장까지 카드마다 달라야 장면 고유성이 선다.
// 세 절의 어순을 6가지로 돌리고, 기존 카탈로그와 8단어가 겹치면 다음 조합으로 넘어간다.
const ADULT_LIPS = [
  'curve without parting', 'press into a thin line', 'hold a half-spoken word', 'ease into a mild line',
  'loosen on a quick breath', 'flatten for a heartbeat', 'soften at the outer corners', 'stay closed and quiet',
  'kick up at one end', 'part on a soft note', 'remain gently sealed', 'rest motionless',
  'spill a long breath', 'flash a sliver of teeth', 'sit almost shut', 'barely divide',
  'curl at one corner', 'catch in at one edge', 'smooth into a placid line', 'narrow for an instant',
  'warm into a faint smile', 'dip at one side', 'tremble once and still', 'settle into repose',
  'open a hair apart', 'tighten at the corner', 'relax into stillness', 'hold an unspoken question',
  'shape a silent syllable', 'lift at the very edge'
];
const ADULT_HEADS = [
  'set at a slight angle', 'tipping toward the light', 'cocked toward the sound', 'still and level',
  'raised beyond the frame', 'bowing toward her hands', 'turned over one shoulder', 'drawn back a touch',
  'angled into the glow', 'swinging back', 'leaning aside', 'bending toward the cup',
  'level with the surface', 'falling back', 'dipping an inch', 'tucked toward the collar',
  'pivoting to the noise', 'lowering toward the page', 'inclined to one side', 'carried high',
  'half turned away', 'dropped a notch', 'tilted to the shoulder', 'held steady',
  'easing forward', 'recoiling an inch', 'set square to the lens', 'along her own arm',
  'turning inward', 'resting at ease'
];
const ADULT_LOOKS = [
  'locked on the lens', 'sliding to the door', 'narrowed by the glare', 'drifting off',
  'tracing the far lights', 'dropped into her lap', 'fixed across the water', 'slipping toward the red glow',
  'nailed to the dial', 'meeting the lens', 'settled on a small object', 'raised over the camera',
  'moving down the lines', 'turned inward', 'pinned dead centre', 'fixed on a small detail',
  'wandered beyond the picture', 'answering its reflection', 'narrowed by the dark', 'following her own arm',
  'resting far off', 'held on the folder', 'kept to the floor', 'level and closed off',
  'absorbed by the glow', 'following the flames', 'cutting to the window bay', 'returning to her hands',
  'soft and unreadable', 'gone past the frame'
];
const EXPRESSION_ORDERS = [[0, 1, 2], [1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]];

// 기존 카탈로그가 이미 쓰는 8단어 묶음 — 새 성인 카드의 표정은 이 묶음과 겹치지 않는다.
const adultRuns = new Set();
for (const cards of [...generalWorks.values(), ...adultWorks.values()]) {
  for (const card of cards) for (const run of wordRuns(String(card.body))) adultRuns.add(run);
}

function adultExpression(charIndex, index, offset = 0) {
  for (let attempt = offset; attempt < offset + 600; attempt += 1) {
    const lips = ADULT_LIPS[(index * 7 + charIndex * 3 + attempt * 5) % ADULT_LIPS.length];
    const head = ADULT_HEADS[(index * 11 + charIndex * 5 + attempt * 7) % ADULT_HEADS.length];
    const look = ADULT_LOOKS[(index * 3 + charIndex * 13 + attempt * 11) % ADULT_LOOKS.length];
    const clauses = [`her lips ${lips}`, `her head ${head}`, `her look ${look}`];
    const picked = EXPRESSION_ORDERS[(index + charIndex + attempt) % 6].map(order => clauses[order]);
    const sentence = `${capFirst(picked[0])}, ${picked[1]}, and ${picked[2]}.`;
    const runs = wordRuns(sentence);
    if ([...runs].some(run => adultRuns.has(run))) continue;
    return sentence;
  }
  throw new Error(`성인 표정 조합 실패: ${charIndex}/${index}`);
}

// ── 성인 컷 — 캐릭터마다 10장면을 따로 쓴다 ────────────────────────────────
// 2026-12-11 하린 교차검수 P2-1·P2-2·P2-3 보완:
//   ② 카메라 3층(거리·앵글·mm·크롭 위/아래·시점 근거 면), 8블록 순서(④의상·포즈 ⑤표정 ⑥배경 ⑦빛),
//   장면은 `scripts/data/anime-v96-adult.mjs`에서 캐릭터별 10종씩 가져와 60장이 모두 다른 배경을 쓴다.
const REAR_DISTANCES = [
  'Four paces behind her', 'Two steps behind her back', 'Half a room behind her',
  'A short stride behind her', 'Five paces off her shoulder', 'Three steps off her back'
];

// 일반 컷과 같은 3층 카메라 문장 틀. 시점 근거 면(plane)은 장면마다 다르므로 문장도 60장 모두 다르다.
function adultCamera(scene, index, charIndex) {
  const rear = scene.shot === 'full';
  const distance = rear
    ? REAR_DISTANCES[(charIndex + index) % REAR_DISTANCES.length]
    : DISTANCES[(charIndex * 3 + index * 5) % DISTANCES.length];
  // `squarely on`처럼 전치사로 끝나는 앵글 문구는 뒤 렌즈 절과 겹쳐 읽히므로 성인 카메라에서는 뺀다.
  const anglePool = ANGLES.filter(item => !item.phrase.endsWith(' on'));
  const angle = anglePool[(charIndex * 7 + index * 3) % anglePool.length];
  const lens = LENSES[(charIndex + index * 2) % LENSES.length];
  const lensText = `${lens === 85 ? 'an' : 'a'} ${lens}mm lens`;
  const top = CROP_TOP[index % CROP_TOP.length];
  const bottom = rear
    ? CROP_FULL[index % CROP_FULL.length].replace('{ground}', scene.ground)
    : CROP_UPPER[index % CROP_UPPER.length];
  const variants = rear ? [
    `${distance}, ${angle.phrase} from the rear on ${lensText}; the frame opens on ${top} and closes at ${bottom}, ${scene.plane} carrying the lens height.`,
    `${distance}, ${angle.phrase} from the rear, ${lensText}; ${top} sits at the top of the frame and ${bottom} at the bottom, with ${scene.plane} giving the lens its height.`,
    `${distance} on ${lensText}, ${angle.phrase} from the rear; the frame runs from ${top} to ${bottom}, and ${scene.plane} fixes the camera height.`
  ] : [
    `${distance} ${angle.phrase} on ${lensText}; the frame opens on ${top} and closes at ${bottom}, ${scene.plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${top} sits at the top of the frame and ${bottom} at the bottom, with ${scene.plane} giving the lens its height.`,
    `${distance} ${angle.phrase} with ${lensText}, framing from ${top} to ${bottom}; ${scene.plane} fixes the camera height.`
  ];
  return variants[(charIndex + index) % 3];
}

// ⑦ 빛 — 같은 문장 틀이 카드마다 되풀이되지 않게 5가지를 돌린다.
function adultLighting(scene, charIndex, index, offset = 0) {
  const [colorA, colorB] = scene.colors;
  const variants = [
    `${capFirst(scene.light)}, and ${scene.reflect}. ${capFirst(scene.accent)} holds the bright edge; ${colorA} and ${colorB} fill the rest.`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}. The one note is ${scene.accent}, set against ${colorA} and ${colorB}.`,
    `${capFirst(scene.reflect)} in that light. ${capFirst(colorA)} and ${colorB} sit behind ${scene.accent}, which takes the highlight.`,
    `${capFirst(scene.light)}, while ${scene.reflect}. ${capFirst(scene.accent)} carries the only highlight through ${colorA} and ${colorB}.`,
    `${capFirst(scene.light)}, and ${scene.reflect}. ${capFirst(scene.accent)} catches the edge of a frame held by ${colorA} and ${colorB}.`
  ];
  return variants[(charIndex * 4 + index + offset) % variants.length];
}

function adultCard(character, look, scene, charIndex, index, number, offset = 0) {
  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series}, ${SPEC}`,
    adultCamera(scene, index, charIndex),
    `${dnaSentence(look)} ${guardSentence(look)}`,
    `${capFirst(scene.outfit)}. She ${scene.pose}.`,
    adultExpression(charIndex, index, offset),
    `${capFirst(scene.place)}. ${capFirst(scene.detail)}`,
    adultLighting(scene, charIndex, index, offset),
    TAIL
  ].join('\n\n');
  const rear = scene.shot === 'full';
  return {
    id: `KA-V96-${character.prefix}X${String(number).padStart(2, '0')}`,
    title: `${character.ko} 유혹 ${String(number).padStart(2, '0')} · ${scene.title} · LoRA 0.5`,
    category: rear ? '성인 L6' : '유혹·그라비아',
    shot: scene.shot,
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags: [scene.level, character.ko, '카라 애니메', scene.tag, ...(rear ? ['뒷모습'] : [])],
    body: blocks
  };
}

// ── 보강 대상 정리 ────────────────────────────────────────────────────────────
const report = [];
const tasks = [];

for (const [id, row] of perCharacter) {
  if (row.general >= TARGET) continue;
  const headers = row.cards.map(headerOf);
  const header = headers.find(item => item.tag && item.series) ?? headers.find(item => item.tag) ?? headers[0];
  const identityKey = identityKeyOf(header.tag, row.workTitle);
  const ko = labelIndex.get(`${row.workTitle}|${row.key}`) ?? row.key;
  if (!identityKey || !IDENTITY[identityKey]) {
    console.error('SKIP(정본 없음)', row.workTitle, row.key, header.tag);
    continue;
  }
  // v98: 원본 카드 헤더가 `asuna, long chestnut-orange hair,`처럼 작품 자리에 머리 묘사가
  // 들어 있는 경우가 있었다. 그대로 쓰면 새 카드도 작품 앵커 없이 복제되므로, 정본 작품명으로
  // 덮어쓴다(태그·작품 표기의 원천은 `anime-identity.mjs`의 work).
  if (!header.series || /hair|eyes|bob|ponytail|braid|bangs|fringe/i.test(header.series)) {
    header.series = IDENTITY[identityKey].work.toLowerCase();
  }
  const numbers = row.cards
    .map(card => Number((String(card.title).match(/카라\s*(\d+)/) ?? [])[1] ?? 0))
    .filter(Boolean);
  tasks.push({
    key: identityKey, work: row.workTitle, ko, tag: header.tag, series: header.series,
    prefix: slugOf(identityKey), need: TARGET - row.general,
    startNumber: (numbers.length ? Math.max(...numbers) : 0) + 1,
    existing: row.cards
  });
}

for (const fresh of NEW_CHARACTERS) {
  const existing = [...(generalWorks.get(fresh.work) ?? []), ...(adultWorks.get(fresh.work) ?? [])]
    .filter(card => characterKeyOfCard(fresh.work, card) === fresh.key);
  tasks.push({ ...fresh, need: TARGET, startNumber: 1, existing });
}

for (const task of tasks) {
  const look = IDENTITY[task.key];
  const group = { atoms: new Set(), runs: new Set() };
  for (const card of task.existing) for (const run of sceneRunsOf(card.body)) group.runs.add(run);
  const placeCount = new Map();
  const character = { ...task, group, placeCount };
  const cards = [];
  for (let i = 0; i < task.need; i += 1) {
    const number = task.startNumber + i;
    let composed = null;
    for (let attempt = 0; attempt < 3000 && !composed; attempt += 1) {
      composed = composeGeneral(character, i, number, attempt);
    }
    if (!composed) throw new Error(`v96 장면 조합 실패: ${task.work} ${task.ko} ${number}`);
    for (const run of composed.runs) group.runs.add(run);
    placeCount.set(composed.placeId, (placeCount.get(composed.placeId) ?? 0) + 1);
    existingBodies.add(composed.card.body);
    existingTitles.add(composed.card.title);
    cards.push(composed.card);
  }
  task.generalCards = cards;
  task.adultCards = [];
  report.push({ work: task.work, ko: task.ko, key: task.key, before: task.existing.length ? task.need === TARGET ? 0 : TARGET - task.need : 0, added: cards.length });
}

// 신규 인물의 성인 컷 10장 — 원작에서 성인인 캐릭터만. 장면은 캐릭터별로 다른 10종을 쓴다.
for (const task of tasks.filter(item => NEW_CHARACTERS.some(fresh => fresh.key === item.key))) {
  const look = IDENTITY[task.key];
  const scenes = ADULT_SCENES_V96[task.key];
  if (!scenes || scenes.length !== TARGET_ADULT) throw new Error(`v96 성인 장면 데이터 없음: ${task.key}`);
  const charIndex = NEW_CHARACTERS.findIndex(fresh => fresh.key === task.key);
  const cards = scenes.map((scene, i) => {
    // 장면 4~7블록 전체(의상·표정·배경·빛)가 기존 카탈로그·앞선 카드와 8단어도 겹치지 않을 때까지 표정을 바꿔 본다.
    let lastHits = [];
    for (let offset = 0; offset < 2000; offset += 37) {
      const card = adultCard(task, look, scene, charIndex, i, i + 1, offset);
      const runs = wordRuns(card.body.split('\n\n').slice(3, 7).join(' '));
      const hits = [...runs].filter(run => adultRuns.has(run));
      if (hits.length) { lastHits = hits.slice(0, 4); continue; }
      if (existingBodies.has(card.body)) continue;
      if (existingTitles.has(card.title)) throw new Error(`v96 성인 제목 중복: ${card.title}`);
      for (const run of runs) adultRuns.add(run);
      existingBodies.add(card.body);
      existingTitles.add(card.title);
      return card;
    }
    throw new Error(`v96 성인 장면 8단어 겹침 회피 실패: ${task.key} #${i + 1} :: ${lastHits.join(' / ')}`);
  });
  task.adultCards = cards;
}

// ── 파일 쓰기 ────────────────────────────────────────────────────────────────
const byWork = (field) => {
  const map = new Map();
  for (const task of tasks) {
    const cards = task[field];
    if (!cards?.length) continue;
    if (!map.has(task.work)) map.set(task.work, []);
    map.get(task.work).push(...cards);
  }
  const order = WORK_CATALOG.map(work => work.title);
  return [...map.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
};

const toLiteral = value => JSON.stringify(value, null, 2).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:');
const blocksOf = list => list.map(([title, anime]) => `  {\n    title: ${JSON.stringify(title)},\n    anime: ${toLiteral(anime)}\n  }`).join(',\n');

const generalBlocks = blocksOf(byWork('generalCards'));
const adultBlocks = blocksOf(byWork('adultCards'));

const file = `// 카라 애니메(v96) 보강 카탈로그 — scripts/generate-anime-v96.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 지시(2026-12-11): 일반 20컷 미만 캐릭터 전수 보강 + 기존 작품 인기 성인 여캐 6명 추가
// (각 일반 20컷 · 성인 10컷). 미성년·학생 성인 컷 0, 니케 신규 캐릭터 0.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V96_WORKS = [
${generalBlocks}
];

const ANIME_V96_ADULT_WORKS = [
${adultBlocks}
];
`;
writeFileSync(new URL('src/prompts-anime-v96.js', root), file);

const generalCount = tasks.reduce((sum, task) => sum + task.generalCards.length, 0);
const adultCount = tasks.reduce((sum, task) => sum + task.adultCards.length, 0);
console.log(JSON.stringify({
  characters: tasks.length,
  generalCards: generalCount,
  adultCards: adultCount,
  works: byWork('generalCards').length,
  report
}, null, 2));
