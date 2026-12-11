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
import { splitAdultCard } from './lib/paragraphs-v73.mjs';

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
  const actions = /\\bdown$/.test(prop) ? PROP_ACTIONS.filter(action => !action.startsWith('sets ')) : PROP_ACTIONS;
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
  const angle = ANGLES[salt('angle') % ANGLES.length];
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

// ── 성인 컷 키트 — 이너웨어(브라·비키니·보디슈트)를 반드시 포함해 가림 규칙을 지킨다 ──
const ADULT_KITS = [
  { level: 'L4', tag: '유혹구도', title: '바 카운터의 레이스', outfit: 'a black lace bra with sheer cups, high-waisted satin briefs and an open black blazer',
    pose: 'leaning over a dark marble bar counter on both elbows', place: 'a dim cocktail bar with amber backlight along the bottles',
    light: 'dim amber backlight from the bottles behind her', detail: 'a thin gold body chain across her collarbones and a coupe glass beside her hand' },
  { level: 'L4', tag: '유혹구도', title: '호텔 체이스의 와인', outfit: 'a wine-red lace bodysuit with a plunging neckline, sheer thigh-high stockings and a garter belt',
    pose: 'reclining on a velvet chaise with one knee raised', place: 'a hotel suite with heavy curtains and a single warm lamp',
    light: 'one warm lamp and long soft shadows', detail: 'a loosened silk robe pooled around her elbows and her heels still on' },
  { level: 'L6', tag: '유혹구도', title: '커튼 앞의 등', rear: true,
    outfit: 'a backless black satin dress cut to the waist, barely held at her hips',
    pose: 'standing with her back to the room and one hand drawing the curtain aside', place: 'floor-to-ceiling glass with the city dusk outside',
    light: 'cool dusk light along her back', detail: 'the last light on her bare shoulder blades' },
  { level: 'L4', tag: '유혹구도', title: '하얀 침대의 아침', outfit: 'an oversized white shirt unbuttoned to the waist over a black lace bra and matching briefs',
    pose: 'kneeling on a rumpled white bed with one sleeve falling off her shoulder', place: 'a bright bedroom with morning light striping the sheets',
    light: 'morning light striping the sheets', detail: 'her hair loose across one eye and the shirt hanging open at her waist' },
  { level: 'L4', tag: '유혹구도', title: '풀사이드의 물방울', outfit: 'a wet white one-piece swimsuit clinging to her waist and hips with the straps pulled low',
    pose: 'stepping out of a resort pool with one hand pushing her wet hair back', place: 'a resort pool deck with low sun glittering on the water',
    light: 'warm late sun raking low across the deck', detail: 'water running down her stomach and beading on her collarbone' },
  { level: 'L5', tag: '행위묘사', title: '욕실의 스타킹', outfit: 'a black lace-trimmed camisole and high-cut briefs with one stocking half rolled up her thigh',
    pose: 'sitting on the edge of a marble vanity and smoothing the stocking over her knee', place: 'a steam-filled bathroom with a towel around her hair',
    light: 'steam-softened light with pale highlights', detail: 'droplets on the mirror and the lace edge pressing against her skin' },
  { level: 'L4', tag: '유혹구도', title: '루프탑 비키니', outfit: 'a deep navy micro bikini with thin gold ties and a sheer sarong open over one hip',
    pose: 'arched back over a lounge chair with one arm stretched overhead', place: 'a rooftop pool at dusk with city lights beginning to glow',
    light: 'blue dusk with warm city lights below', detail: 'the sarong falling open along her thigh' },
  { level: 'L5', tag: '행위묘사', title: '드레싱룸의 코르셋', outfit: 'a strapless black satin corset with a lace hem and a short sheer skirt',
    pose: 'standing in front of a mirror with both hands behind her back pulling the laces', place: 'a dressing room framed by warm bulbs around the glass',
    light: 'warm bulbs ringing the mirror', detail: 'her reflection doubled in the mirror and the corset cinching her waist' },
  { level: 'L4', tag: '유혹구도', title: '온실의 레오타드', outfit: 'a sleeveless black bodysuit with cut-out sides and a long open coat',
    pose: 'stretching both arms overhead with her weight on one hip', place: 'a conservatory under a glass roof with pale green light',
    light: 'pale green light through the glass roof', detail: 'the cut of the bodysuit baring the line of her waist and hip' },
  { level: 'L6', tag: '유혹구도', title: '욕조에서 나온 등', rear: true,
    outfit: 'a towel held loosely at her front with her back fully bare',
    pose: 'seen from behind as she steps out of the bath into the bedroom', place: 'a warm bedroom with a trail of wet footprints on the floor',
    light: 'warm lamplight and wet highlights', detail: 'her hair falling down her spine and her bare back catching the lamplight' }
];

const ADULT_CAMERAS = [
  'Low angle from just below her eye line',
  'Eye-level three-quarter view',
  'High angle looking down at her',
  'Straight-on view from a few steps back',
  'Close view at chest height',
  'Side view from hip height'
];
const ADULT_MOODS = [
  'a sultry half-lidded gaze', 'a teasing smirk', 'flushed cheeks and parted lips',
  'a confident stare', 'a lazy satisfied smile', 'an inviting look over her shoulder',
  'a cool challenging gaze', 'a breathless open-lipped look'
];
const ADULT_AMBIENT = [
  'A faint flush blooms along her neck and shoulders.',
  'A thin sheen of moisture glistens on her skin.',
  'The light traces the curve of her waist and hip.',
  'A few strands of hair cling to her cheek.',
  'The shadows deepen along her waist and thigh.',
  'Her lips stay slightly parted.'
];

function adultCard(character, look, kit, index, number) {
  const camera = kit.rear ? 'Seen from behind at hip height' : ADULT_CAMERAS[(index + number) % ADULT_CAMERAS.length];
  const mood = ADULT_MOODS[(index * 3 + number) % ADULT_MOODS.length];
  const body = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series},`,
    SPEC,
    `${camera}.`,
    `${dnaSentence(look)} ${guardSentence(look)}`,
    `The setting is ${kit.place}.`,
    `She is ${kit.pose}, wearing ${kit.outfit}.`,
    `The frame catches ${kit.detail}.`,
    `Her expression is ${mood}, and the light is ${kit.light}. ${ADULT_AMBIENT[(index * 2 + number) % ADULT_AMBIENT.length]}`,
    TAIL
  ].join(' ');
  return {
    id: `KA-V96-${character.prefix}X${String(number).padStart(2, '0')}`,
    title: `${character.ko} 유혹 ${String(number).padStart(2, '0')} · ${kit.title} · LoRA 0.5`,
    category: kit.rear ? '성인 L6' : '유혹·그라비아',
    shot: kit.rear ? 'full' : 'upper',
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags: [kit.level, character.ko, '카라 애니메', kit.tag, ...(kit.rear ? ['뒷모습'] : [])],
    body: splitAdultCard(body)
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
  const numbers = row.cards
    .map(card => Number((String(card.title).match(/카라\s*(\d+)/) ?? [])[1] ?? 0))
    .filter(Boolean);
  if (!header.series) header.series = header.name ? '' : '';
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

// 신규 인물의 성인 컷 10장 — 원작에서 성인인 캐릭터만.
for (const task of tasks.filter(item => NEW_CHARACTERS.some(fresh => fresh.key === item.key))) {
  const look = IDENTITY[task.key];
  const cards = [];
  for (let i = 0; i < TARGET_ADULT; i += 1) {
    const kit = ADULT_KITS[i % ADULT_KITS.length];
    let body;
    let card;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      card = adultCard(task, look, ADULT_KITS[(i + attempt) % ADULT_KITS.length], i, i + 1);
      body = card.body;
      if (!existingBodies.has(body) && !existingTitles.has(card.title)) break;
    }
    existingBodies.add(body);
    existingTitles.add(card.title);
    cards.push(card);
  }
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
