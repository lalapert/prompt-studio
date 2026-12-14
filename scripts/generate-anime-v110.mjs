// 카라 애니메(v110) 원작 의상·공식 스킨·전투씬 확장 생성기 — 2026-12-13 세린 부장 전달.
// (직전 배치 v109 생성기에서 파생. 3차 로드맵 3배치 = A3+B3 6명 × 24장 = 144장.)
//
// 설계안 `2026-12-11_1315_[설계]_성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안_v1`
// 3차 로드맵(잔여 57명 / 1,368장) 3배치. A형 3명(제이드·에어리스·에스데스) +
// B형 3명(스파클·푸리나·아스트라 야오) = 6명 × 24장 = 144장(A 16+8 · B 20+4, 전투 36장).
//
// 원칙
//  - 의상 블록은 `scripts/data/original-outfits.mjs`의 원작 복장 사전에서만 가져온다.
//    이번 배치는 `batch: 8` 항목만 쓴다(v102 1배치 ~ v106 5배치는 그대로 둔다).
//  - 카드 1장 = 8블록. 정본 DNA·가드·일반 잠금 문구·화풍 규격은 v102~v106과 같다.
//  - 같은 캐릭터의 기존 카드(v73·v96 일반·성인, v102~v109)와 8단어가 겹치지 않는다.
//  - 전투 카드는 A·B형 캐릭터에만 만든다(이번 6명은 A 3명×8 + B 3명×4 = 전투 36장).
//
// 실행: node scripts/generate-anime-v110.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import {
  DISTANCES, ANGLES, LENSES, CROP_TOP, CROP_UPPER, CROP_FULL
} from './data/anime-v73-scenes.mjs';
import { IDENTITY, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';
import { planeClassOf, angleClassOf, ALLOWED_PLANES, ANGLES_FOR_PLANE } from './lib/camera-pair.mjs';
import { ORIGINAL_OUTFITS } from './data/original-outfits.mjs';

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
const { ANIME_V96_WORKS, ANIME_V96_ADULT_WORKS } = load('src/prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
const { ANIME_V102_WORKS } = load('src/prompts-anime-v102.js', ['ANIME_V102_WORKS']);
const { ANIME_V103_WORKS } = load('src/prompts-anime-v103.js', ['ANIME_V103_WORKS']);
const { ANIME_V104_WORKS } = load('src/prompts-anime-v104.js', ['ANIME_V104_WORKS']);
const { ANIME_V105_WORKS } = load('src/prompts-anime-v105.js', ['ANIME_V105_WORKS']);
const { ANIME_V106_WORKS } = load('src/prompts-anime-v106.js', ['ANIME_V106_WORKS']);
const { ANIME_V108_WORKS } = load('src/prompts-anime-v108.js', ['ANIME_V108_WORKS']);
const { ANIME_V109_WORKS } = load('src/prompts-anime-v109.js', ['ANIME_V109_WORKS']);
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

// v110 전용 표정·소품 위치·여백 어휘. 3차 로드맵 2배치(데히야·무알라니·치샤·파수인·모더니아·수르트)는
// 기존 카드(v73·v93·v96)와 문장이 겹치지 않도록 표정·여백 어휘를 새로 적었다.
const MOUTHS_V110 = [
  'holds a level calm', 'curves very slightly', 'rests in a firm line',
  'opens on a slow breath', 'presses thin at the corners', 'lifts at the very edge',
  'stays quiet and closed', 'settles into a grave set', 'keeps a private curve',
  'draws in for a heartbeat', 'eases into something warmer', 'looks cut from stone',
  'stays firmly shut', 'turns down a hair', 'parts around an unspoken word',
  'holds a dry edge', 'narrows into a seam', 'opens once and closes',
  'rests easy and wide', 'stays soft and still', 'tightens near the centre',
  'curves with long patience', 'holds a faint amusement', 'drops a fraction',
  'sets with quiet certainty', 'loosens as she breathes out', 'stays broad and easy',
  'keeps a cool discipline', 'warms into a smile', 'presses flat and level',
  'opens on half an answer', 'stays still and sure', 'curves at a thought',
  'thins with fatigue', 'holds a stubborn line', 'returns to a calm set',
  'stays shut through her breath', 'turns up at one edge', 'settles into a frown',
  'keeps a patient seam', 'holds a knowing curl', 'opens on a caught note',
  'stays gravely still', 'rises to a challenge', 'draws in and holds',
  'melts into a laugh', 'stays even and grave', 'curves at the far edge'
];
const CHINS_V110 = [
  'turns a degree to her left', 'lifts off her collar', 'sits square to the lens',
  'drops in thought', 'tips into the light', 'stays set and forward',
  'draws back half an inch', 'angles to her shoulder', 'keeps its height',
  'sinks toward the ground', 'rests low at her neck', 'swings left of centre',
  'rises on a breath', 'tucks toward her collarbone', 'stays proud and high',
  'eases down slightly', 'turns from the camera', 'holds with a steady set',
  'tips back a touch', 'presses into her fingertips', 'keeps a slight angle',
  'lifts to the glow', 'falls with her shoulders', 'settles into a square line',
  'turns to the far side', 'stays drawn low', 'lifts with the inhale',
  'hangs just below centre', 'comes up level', 'angles off the vertical',
  'rests on her knuckles', 'sets with her jaw'
];
const GAZES_V110 = [
  'rest past the edge of frame', 'hold the lens steady', 'slide toward the glow',
  'stay calm and cool', 'narrow at the outer corners', 'settle low and firm',
  'travel back to the camera', 'keep a cool distance', 'fix on the far distance',
  'lower under the lashes', 'turn aside and come back', 'stay open and still',
  'rest on the near edge', 'hold a steady watch', 'lift to the glow',
  'follow the light down', 'stay level and clear', 'settle low and even',
  'hold the far corner', 'settle into shadow', 'flick aside and back',
  'rest unblinking', 'keep a private focus', 'stay wide and calm',
  'soften at the edges', 'hold a stubborn line', 'move away and return',
  'settle on the distance', 'stay quiet and level', 'carry a quiet weight',
  'warm a degree', 'hold the foreground', 'narrow with interest',
  'stay dark and level', 'rest where the light lands', 'turn toward the sound',
  'keep their own counsel', 'hold the open air', 'ease into calm',
  'rise to meet the view', 'stay fixed and sure', 'drift down and back',
  'hold a dry amusement', 'settle into a stare', 'stay open and grey',
  'keep a slow watch', 'rest past her shoulder', 'harden for a moment'
];
const GAZES_ONE_V110 = [
  'holds the lens steady', 'rests past the frame edge', 'narrows by a hair',
  'stays calm and cool', 'lifts to the glow', 'drifts to her left',
  'holds a steady watch', 'settles low and clear', 'travels off and back',
  'fixes the far distance', 'softens at the corner', 'settles into shadow',
  'keeps its line', 'opens a little', 'turns toward the glow',
  'holds a cool level', 'slides to the far corner', 'rests on the foreground',
  'stays perfectly still', 'flickers aside', 'lowers under the lid',
  'comes back to the camera', 'holds the near edge', 'stays dark and steady',
  'warms a degree', 'narrows with interest', 'settles on the frame edge',
  'carries a quiet challenge', 'stays open and calm', 'dips toward the ground',
  'follows the light down', 'keeps its counsel', 'rests in the shadow line',
  'holds an even line', 'softens with a breath', 'turns half away',
  'takes the space in', 'stays fixed and silent', 'widens in surprise',
  'holds a dry amusement', 'settles into a stare', 'drifts down and back',
  'rests past the frame', 'keeps a slow watch', 'lifts to the horizon',
  'hardens for a moment', 'eases into calm', 'stays dark and level'
];
const PLACEMENTS_V110 = [
  'at her leading edge', 'past her near arm', 'within an arm reach', 'behind her stance',
  // 'along her shoulder line'은 어깨 높이를 함의해 바닥·책상 위 소품에 붙으면 어긋났다
  // (v110 교차검수 P3-4: 지면 소품 10장). 높이를 말하지 않는 어구로 바꾼다.
  'in the near foreground', 'at the frame edge beside her', 'a pace to her right', 'between her and the glow',
  'just past her knee', 'by her forward foot', 'beyond the frame corner', 'at her free hand'
];
const SPACES_V110 = [
  'the top of the frame stays open', 'clear air fills the upper band', 'the backdrop reads soft and plain',
  'a wide margin sits above her', 'the far depth falls away', 'the upper frame breathes',
  'the backdrop keeps its distance', 'headroom stays wide', 'the overhead band stays quiet',
  'the air clears overhead', 'the frame keeps its headroom', 'the distance stays pale',
  'the corners stay calm', 'depth thins behind her', 'the top of the picture stays bare',
  'the background lies flat', 'the upper frame stays clear', 'open air sits above her',
  'the backdrop falls off plain', 'a broad margin opens above', 'the top edge stays calm',
  'the depth behind her softens', 'the upper reach stays empty', 'the distance reads faint',
  'the frame holds its air', 'the backdrop keeps quiet', 'a still band sits overhead',
  'the far field stays open'
];

const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const LORA = 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)';

const capFirst = text => text.charAt(0).toUpperCase() + text.slice(1);
const wordRuns = text => {
  const words = String(text).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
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

// ── 기존 카탈로그 병합 (src/app.js의 mergeAnimeWorks와 같은 순서) ─────────────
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
merge(generalWorks, ANIME_V96_WORKS); merge(adultWorks, ANIME_V96_ADULT_WORKS);
merge(generalWorks, ANIME_V102_WORKS);
merge(generalWorks, ANIME_V103_WORKS);
merge(generalWorks, ANIME_V104_WORKS);
merge(generalWorks, ANIME_V105_WORKS);
merge(generalWorks, ANIME_V106_WORKS);
merge(generalWorks, ANIME_V108_WORKS);
merge(generalWorks, ANIME_V109_WORKS);

const existingBodies = new Set();
const existingTitles = new Set();
for (const cards of [...generalWorks.values(), ...adultWorks.values()]) {
  for (const card of cards) {
    existingBodies.add(card.body);
    existingTitles.add(card.title);
  }
}

// 카드 본문의 장면부(의상·표정·배경·빛) 8단어 묶음. v102 생성기와 같은 정의.
const LOCK_RE = /tasteful non-explicit framing[^.]*\./i;
function sceneRunsOf(body) {
  const blocks = String(body).split('\n\n');
  const scene = (blocks.length >= 7 ? blocks.slice(3, 7).join(' ') : String(body)).replace(LOCK_RE, ' ');
  return [...wordRuns(scene)];
}

// 작품 색인에서 캐릭터 표기(한글 라벨)를 가져온다.
const labelIndex = new Map();
for (const work of WORK_INDEX) {
  for (const character of work.characters) labelIndex.set(`${work.title}|${character.key}`, character.label);
}

const report = [];
const tasks = [];

for (const [identityKey, outfit] of Object.entries(ORIGINAL_OUTFITS)) {
  if ((outfit.batch ?? 1) !== 8) continue;
  const look = IDENTITY[identityKey];
  if (!look) throw new Error(`정본 아이덴티티 없음: ${identityKey}`);
  const workTitle = outfit.work;
  const workEntry = WORK_INDEX.find(work => work.title === workTitle);
  if (!workEntry) throw new Error(`작품 색인 없음: ${workTitle}`);
  const cards = [...(generalWorks.get(workTitle) ?? []), ...(adultWorks.get(workTitle) ?? [])];
  const own = cards.filter(card => characterKeyOfCard(workTitle, card) === workEntry.characters.find(character => character.label === outfit.ko)?.key);
  if (!own.length) throw new Error(`기존 카드 없음: ${workTitle} ${outfit.ko}`);

  const runs = new Set();
  for (const card of own) for (const run of sceneRunsOf(card.body)) runs.add(run);

  const originalNumbers = own
    .map(card => Number((String(card.title).match(new RegExp(`${outfit.ko}\\s*원작\\s*(\\d+)`)) ?? [])[1] ?? 0))
    .filter(Boolean);
  const battleNumbers = own
    .map(card => Number((String(card.title).match(new RegExp(`${outfit.ko}\\s*전투\\s*(\\d+)`)) ?? [])[1] ?? 0))
    .filter(Boolean);

  tasks.push({
    identityKey, outfit, look,
    // 한쪽 눈을 가리는 정본 시그니처(안대)면 5블록 시선을 '보이는 한 눈'으로 적는다.
    oneEye: Boolean(/eyepatch/i.test(look.identity ?? '')),
    workTitle,
    ko: outfit.ko,
    existing: own.length,
    runs,
    startOriginal: (originalNumbers.length ? Math.max(...originalNumbers) : 0) + 1,
    startBattle: (battleNumbers.length ? Math.max(...battleNumbers) : 0) + 1
  });
}

// ── 조립기 ───────────────────────────────────────────────────────────────────
const take = (pool, index) => pool[((index % pool.length) + pool.length) % pool.length];

function cameraSentence(task, index, attempt) {
  const salt = hashOf(`${task.outfit.prefix}|${index}|${attempt}|cam`);
  const shot = task.outfit.looks[index].shot === 'full' ? 'full' : 'upper';
  const plane = take(task.outfit.looks[index].planes, salt);
  const distance = take(DISTANCES, salt >>> 3);
  const anglePool = ANGLES.filter(item => !item.phrase.endsWith(' on'));
  // 상반신 크롭에서는 지면·무릎 높이 앵글을 쓰지 않는다(PR #94 교차검수 P3-7-1, PR #99 P2-3 소급).
  const LOWER_ANGLE = /\bfrom the floor\b|\bfrom knee height\b/i;
  let angle = take(anglePool, salt >>> 7);
  // PR #98 교차검수 P3-5: 앵글 높이와 근거 면 높이가 어긋나면 한 문장이 카메라 높이를 두 번 다르게 말한다.
  // v115~v117과 같은 짝 규칙(`scripts/lib/camera-pair.mjs`)으로 근거 면 등급에 맞는 앵글만 남긴다.
  // 어긋나지 않는 카드는 문장이 바뀌지 않는다(재생성 시 무변경).
  const planeLevel = planeClassOf(plane);
  if (!ALLOWED_PLANES[angleClassOf(angle.phrase)].includes(planeLevel)) {
    const fitPool = anglePool.filter(item => ANGLES_FOR_PLANE[planeLevel].includes(angleClassOf(item.phrase)));
    if (fitPool.length) angle = take(fitPool, salt >>> 17);
  }
  // PR #99 교차검수 P2-3: v115~v117의 상반신 예외(P3-7-1)를 v102~v114에 소급 적용한다. 상반신 크롭에서
  // 앵글이 지면·무릎 높이면 근거 면이 맞더라도 화면이 크롭 밖을 가리킨다. **최종 앵글이** 지면·무릎일
  // 때만 근거 면에 맞는 다른 앵글로 다시 고르므로, 그 밖의 카드는 문장이 한 글자도 바뀌지 않는다.
  if (shot === 'upper' && LOWER_ANGLE.test(angle.phrase)) {
    const upperPool = anglePool.filter(item => !LOWER_ANGLE.test(item.phrase) && ANGLES_FOR_PLANE[planeLevel].includes(angleClassOf(item.phrase)));
    if (upperPool.length) angle = take(upperPool, salt >>> 17);
  }
  const lens = take(LENSES, salt >>> 11);
  const lensText = `${lens === 85 ? 'an' : 'a'} ${lens}mm lens`;
  const top = take(CROP_TOP, salt >>> 13);
  const wearsBoots = /\bboots?\b/i.test(task.outfit.looks[index].outfit);
  const fullCrops = CROP_FULL.filter(entry => (wearsBoots ? /boots/.test(entry) : /shoes/.test(entry)));
  const bottom = shot === 'full'
    ? take(fullCrops, salt >>> 17).replace('{ground}', task.outfit.looks[index].ground)
    : take(CROP_UPPER, salt >>> 19);
  const variants = [
    `${distance}, ${angle.phrase}, ${lensText}; the frame opens on ${top} and closes at ${bottom}, ${plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${top} sits at the top of the frame and ${bottom} at the bottom, with ${plane} giving the lens its height.`,
    `${distance}, ${angle.phrase}, ${lensText}, framing from ${top} to ${bottom}; ${plane} fixes the camera height.`
  ];
  return { text: take(variants, salt >>> 23), shot };
}

function expressionSentence(task, index, attempt) {
  const salt = hashOf(`expr|${task.outfit.prefix}|${index}|${attempt}`);
  const mouthIndex = (hashOf(`mouth|${task.outfit.prefix}|${index}`) + attempt) % MOUTHS_V110.length;
  if (task.usedMouths.has(mouthIndex)) return null;
  const mouth = MOUTHS_V110[mouthIndex];
  const chin = take(CHINS_V110, salt + index * 5 + Math.floor(attempt / 30) * 7);
  const gaze = take(GAZES_V110, (salt >>> 7) + index * 7 + Math.floor(attempt / 900) * 11);
  // 안대처럼 한쪽 눈을 가리는 시그니처가 있으면 시선을 '보이는 한 눈'으로 적는다.
  if (task.oneEye) {
    const singleIndex = ((salt >>> 7) + index * 7 + Math.floor(attempt / 300) * 5) % GAZES_ONE_V110.length;
    if (task.usedGazes.has(singleIndex)) return null;
    const single = GAZES_ONE_V110[singleIndex];
    const oneVariants = [
      `Her mouth ${mouth}, her chin ${chin}, and her one visible eye ${single}.`,
      `Her mouth ${mouth}; her chin ${chin}; her one visible eye ${single}.`,
      `Her mouth ${mouth} while her chin ${chin} and her one visible eye ${single}.`
    ];
    return { text: take(oneVariants, salt >>> 13), mouthIndex, gazeIndex: singleIndex };
  }
  const variants = [
    `Her mouth ${mouth}, her chin ${chin}, and her eyes ${gaze}.`,
    `Her mouth ${mouth}; her chin ${chin}; her eyes ${gaze}.`,
    `Her mouth ${mouth} while her chin ${chin} and her eyes ${gaze}.`,
    `Her mouth ${mouth}, chin ${chin}, eyes ${gaze}.`,
    `Her mouth ${mouth} and her chin ${chin}; her eyes ${gaze}.`
  ];
  return { text: take(variants, salt >>> 13), mouthIndex };
}

function settingSentence(task, index, attempt) {
  const scene = task.outfit.looks[index];
  const salt = hashOf(`set|${task.outfit.prefix}|${index}|${attempt}`);
  // 장면이 자세와 맞지 않는 소품 위치 어휘를 물리치도록 `placement`를 직접 줄 수 있다
  // (PR #88 교차검수 P3-1: 두 손을 든 자세에 'at her free hand'가 붙은 카드).
  let placement = scene.placement ?? take(PLACEMENTS_V110, salt);
  // 두 손을 이미 쓴 자세에 'at her free hand'를 붙이면 카드가 자기모순이 된다(PR #88 교차검수 P3-1).
  // 장면이 placement를 지정하지 않은 경우에도 생성기가 마지막으로 피한다. 손이 둘 다 찬 표현은
  // `both hands`만이 아니라 `both palms`·`both fists`도 있으므로 세 가지를 모두 본다
  // (v110 교차검수 P3-2: SHOREKEEPERB05 의상 블록 `both palms turned out` + 5블록 `at her free hand`).
  // 대체 위치는 `at her side`를 쓴다. `at her feet`로 돌리면 카운터·책상 위 소품이 발밑에 있는 것으로
  // 읽혀 소품이 놓인 면과 어긋난다(v110 교차검수 P3-3: `A ribbon spool left on the counter, at her feet`).
  if (/\bboth (?:hands|palms|fists)\b/i.test(`${scene.outfit} ${scene.pose}`) && /\bfree hand\b/i.test(placement)) placement = 'at her side';
  const space = take(SPACES_V110, salt >>> 7);
  const variants = [
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}. ${capFirst(space)}.`,
    // 전치사 없이 시작하는 위치구(`a pace to her right`)는 쉼표 없이 붙으면 앞 명사구에 걸린다
    // (v110 교차검수 P3-3: `set down in the sand a pace to her right` 4장).
    `${capFirst(scene.setting)}, ${scene.detail}${/^a pace\b/.test(placement) ? ',' : ''} ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}; ${space}.`
  ];
  return take(variants, salt >>> 13);
}

// 빛이 닿는 소품을 말하는 동사 8종 × 소품 6종 = 48조합. 같은 (동사, 소품) 짝이 두 카드에
// 다시 오면 8단어 창이 소품 문장만으로 겹치므로, 카드마다 짝을 하나씩만 쓴다.
const ACCENT_VERBS = [
  accent => `The light catches ${accent}.`,
  accent => `The brightest edge falls on ${accent}.`,
  accent => `The highlight rests on ${accent}.`,
  accent => `The glow settles on ${accent}.`,
  accent => `A bright line runs along ${accent}.`,
  accent => `The rim of it finds ${accent}.`,
  accent => `The shine gathers at ${accent}.`,
  accent => `The light pools on ${accent}.`
];

function lightingSentence(task, index, attempt) {
  const scene = task.outfit.looks[index];
  // 장면이 `accent`를 주면 그 소품만 쓴다(사전 머리말의 약속을 실제로 구현). 비군복 장면에서
  // 정본 은 견장을 비추던 관상을 없애려고 쓴다(v110 교차검수 P3-5).
  const accents = scene.accent ? [scene.accent] : ACCENTS[task.identityKey];
  const salt = hashOf(`lit|${task.outfit.prefix}|${index}|${attempt}`);
  const verbIndex = (hashOf(`verb|${task.outfit.prefix}|${index}`) + attempt * 5) % ACCENT_VERBS.length;
  const accentIndex = (hashOf(`acc|${task.outfit.prefix}|${index}`) + attempt) % accents.length;
  // 짝 키는 소품 '문자열'까지 넣는다. 장면별 accent(배열 길이 1)를 쓰면 인덱스가 전부 0이라
  // 서로 다른 소품인데도 같은 짝으로 세어 조립이 막힌다.
  const pair = `${verbIndex}|${accents[accentIndex]}`;
  if (task.usedLightPairs.has(pair)) return null;
  const accentText = ACCENT_VERBS[verbIndex](accents[accentIndex]);
  const variants = [
    `${capFirst(scene.light)}, and ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}, while ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}, and ${accentText.charAt(0).toLowerCase()}${accentText.slice(1)} ${LOCK}`,
    // 다섯 번째 변형은 예전에 `with ${reflect}`였는데, v110의 reflect가 전부 절(주어+정동사)이라
    // `with the deck keeps …` 같은 비문이 26장 나왔다(PR #88 교차검수 P3-2). 절을 그대로 이어 붙이는
    // 세미콜론형으로 바꿔 144장 전부 문법이 맞게 한다.
    `${capFirst(scene.light)}; ${scene.reflect}. ${accentText} ${LOCK}`
  ];
  return { text: take(variants, salt >>> 5), pair };
}

// 카드마다 빛을 받는 소품 하나 — 그 캐릭터가 어떤 복장에서도 늘 지니는 시그니처.
// 정본 DNA가 모든 카드에 보장하는 것만 쓴다(복장·소품 위치 모순 방지).
const ACCENTS = {
  // 3차 3배치 6명 — 정본 DNA가 모든 카드에 보장하는 시그니처만 쓴다.
  jade: ['the jade ring on her finger', 'the green stone at her hand', 'the jade band on her finger',
    'the ring at her knuckle', 'the green gem on her hand', 'the jade ring above her knuckle'],
  aerith: ['the pink ribbon at her braid', 'the ribbon at the crown of her braid', 'the pink bow above her brow',
    'the ribbon in her hair', 'the pink ribbon above her ear', 'the ribbon tied at her braid'],
  esdeath: ['the silver epaulette on her shoulder', 'the epaulettes at her shoulders', 'the silver braid at her cuff',
    'the bright epaulette above her arm', 'the silver epaulettes on both shoulders', 'the epaulette edge at her shoulder'],
  sparkle: ['the white fox mask on her head', 'the fox mask above her brow', 'the white mask pushed up in her hair',
    'the mask edge above her fringe', 'the little fox mask at her crown', 'the white fox face above her hair'],
  furina: ['the small top hat on her head', 'the hat brim above her brow', 'the little top hat tilted at her crown',
    'the silver band around her hat', 'the hat edge above her fringe', 'the small hat at the crown of her head'],
  'astra-yao': ['the feathered ornament in her hair', 'the silver feather at her ear', 'the pale feathers above her brow',
    'the ornament in her dark waves', 'the feathered pin above her ear', 'the silver ornaments in her hair']
};
for (const task of tasks) {
  task.accentFor = index => take(ACCENTS[task.identityKey], index);
}

function compose(task, index, attempt) {
  const scene = task.outfit.looks[index];
  const battle = Boolean(scene.battle);
  const number = battle ? task.startBattle + task.battleSeen : task.startOriginal + task.originalSeen;
  const camera = cameraSentence(task, index, attempt);
  const expression = expressionSentence(task, index, attempt);
  if (!expression) return { collision: ['mouth already used'] };
  const lighting = lightingSentence(task, index, attempt);
  if (!lighting) return { collision: ['light pair used'] };
  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${task.outfit.tag}, ${task.outfit.series}, ${SPEC}`,
    camera.text,
    `${dnaSentence(task.look)} ${guardSentence(task.look)}`,
    // 의상 문장이 마침표로 끝나지 않으면 포즈 문장과 붙어 버린다. batch 1~7은 144/144 마침표가
    // 있었지만 batch 8 데이터는 0/144라 144장 전부 `…sash She takes a bow…`가 됐다
    // (PR #90 교차검수 P2-1). 데이터가 아니라 생성기에서 마침표를 보장해 다음 배치 실수까지 막는다.
    `${capFirst(scene.outfit.replace(/\.$/, ''))}. ${capFirst(scene.pose)}`,
    expression.text,
    settingSentence(task, index, attempt),
    lighting.text,
    TAIL
  ];
  const body = blocks.join('\n\n');
  const sceneText = blocks.slice(3, 7).join(' ').replace(LOCK_RE, ' ');
  const runs = wordRuns(sceneText);
  const hits = [...runs].filter(run => task.runs.has(run));
  if (hits.length) return { collision: hits };
  if (existingBodies.has(body)) return { collision: ['identical body'] };
  if (findWordJoinTrace(body) || findPunctDefect(body)) return { collision: ['word trace'] };

  const label = battle ? '전투' : '원작';
  const title = `${task.ko} ${label} ${String(number).padStart(2, '0')} · ${scene.ko} · LoRA 0.5`;
  if (existingTitles.has(title)) return { collision: [`title ${title}`] };
  const id = `KA-V110-${task.outfit.prefix}${battle ? 'B' : 'O'}${String(number).padStart(2, '0')}`;

  return {
    card: {
      id,
      title,
      category: task.ko,
      shot: camera.shot,
      ratio: '2:3 (832×1248)',
      lora: LORA,
      tags: battle
        ? ['일반', '카라 애니메', task.ko, '원작 재현', '전투', '액션']
        : ['일반', '카라 애니메', task.ko, task.outfit.grade === 'C' && index >= 16 ? '원작 배경' : '원작 재현'],
      body,
      ...(battle ? { battleTags: ['무기', '스킬'] } : {})
    },
    runs: [...runs],
    camera: camera.text,
    mouthIndex: expression.mouthIndex,
    gazeIndex: expression.gazeIndex,
    lightPair: lighting.pair
  };
}

// ── 생성 ─────────────────────────────────────────────────────────────────────
const failures = [];
for (const task of tasks) {
  task.originalSeen = 0;
  task.battleSeen = 0;
  task.usedMouths = new Set();
  task.usedGazes = new Set();
  task.usedLightPairs = new Set();
  task.cards = [];
  const cameras = new Set();
  for (let index = 0; index < task.outfit.looks.length; index += 1) {
    const scene = task.outfit.looks[index];
    let made = null;
    let lastHits = [];
    const tally = new Map();
    for (let attempt = 0; attempt < 600 && !made; attempt += 1) {
      const result = compose(task, index, attempt);
      if (result.collision) {
        lastHits = result.collision;
        for (const hit of result.collision) tally.set(hit, (tally.get(hit) ?? 0) + 1);
        continue;
      }
      if (cameras.has(result.camera)) { lastHits = ['camera repeat']; tally.set('camera repeat', (tally.get('camera repeat') ?? 0) + 1); continue; }
      made = result;
    }
    if (!made) {
      failures.push({ character: task.ko, no: index + 1, look: scene.ko, hits: lastHits.slice(0, 6), tally: [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8) });
      continue;
    }
    for (const run of made.runs) task.runs.add(run);
    cameras.add(made.camera);
    existingBodies.add(made.card.body);
    existingTitles.add(made.card.title);
    task.usedMouths.add(made.mouthIndex);
    task.usedLightPairs.add(made.lightPair);
    if (made.gazeIndex !== undefined) task.usedGazes.add(made.gazeIndex);
    if (scene.battle) task.battleSeen += 1; else task.originalSeen += 1;
    task.cards.push(made.card);
  }
  report.push({
    character: task.ko, work: task.workTitle, grade: task.outfit.grade,
    added: task.cards.length, original: task.originalSeen, battle: task.battleSeen,
    existingBefore: task.existing
  });
}

if (failures.length) {
  console.log(JSON.stringify({ failures }, null, 2));
  throw new Error(`v110 장면 조립 실패 ${failures.length}건 — 데이터 문장을 고쳐야 한다`);
}

// ── 파일 쓰기 ────────────────────────────────────────────────────────────────
const byWork = new Map();
for (const task of tasks) {
  if (!byWork.has(task.workTitle)) byWork.set(task.workTitle, []);
  byWork.get(task.workTitle).push(...task.cards);
}
const order = WORK_CATALOG.map(work => work.title);
const ordered = [...byWork.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));

const toLiteral = value => JSON.stringify(value, null, 2).replace(/"([A-Za-z_][A-Za-z0-9_]*|battleTags|tags|shot|ratio|lora|title|category|id|body|publicBody)":/g, '$1:');
const blocksOf = list => list.map(([title, anime]) => `  {\n    title: ${JSON.stringify(title)},\n    anime: ${toLiteral(anime)}\n  }`).join(',\n');

const total = tasks.reduce((sum, task) => sum + task.cards.length, 0);
const file = `// 카라 애니메(v110) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v110.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 3배치 — 캐릭터 6명 × 24장 = ${total}장.
// A형 3명(제이드·에어리스·에스데스) + B형 3명(스파클·푸리나·아스트라 야오).
// A 16+8 · B 20+4(전투 36장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 8에서만 뽑는다.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V110_WORKS = [
${blocksOf(ordered)}
];
`;
writeFileSync(new URL('src/prompts-anime-v110.js', root), file);

console.log(JSON.stringify({ cards: total, works: ordered.length, report }, null, 2));
