// 카라 애니메(v108) 원작 의상·공식 스킨·전투씬 확장 생성기 — 2026-12-12 세린 부장 전달.
//
// 설계안 `2026-12-11_1315_[설계]_성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안_v1`
// 3차 로드맵(잔여 57명 / 1,368장) 1배치. 인기·수요 상위 성인 A형 6명
// (감우·클로린드·히메코·반디·이블린·라피) = 6명 × 24장 = 144장.
//
// 원칙
//  - 의상 블록은 `scripts/data/original-outfits.mjs`의 원작 복장 사전에서만 가져온다.
//    이번 배치는 `batch: 6` 항목만 쓴다(v102 1배치 ~ v106 5배치는 그대로 둔다).
//  - 카드 1장 = 8블록. 정본 DNA·가드·일반 잠금 문구·화풍 규격은 v102~v106과 같다.
//  - 같은 캐릭터의 기존 카드(v96 일반·성인, v102~v106)와 8단어가 겹치지 않는다.
//  - 전투 카드는 A·B형 캐릭터에만 만든다(이번 6명은 전원 A형, 전투 48장).
//
// 실행: node scripts/generate-anime-v108.mjs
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
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

// v108 전용 표정·소품 위치·여백 어휘. 3차 로드맵 1배치(감우·클로린드·히메코·반디·이블린·라피)는
// 기존 어휘를 재사용하지 않고 새로 적었다(같은 캐릭터 기존 카드와 문장 중복 방지).
const MOUTHS_V108 = [
  'rests in a calm line', 'curves by slow degrees', 'stays softly parted',
  'presses into a thin seam', 'lifts at one edge', 'holds a level stillness',
  'opens on a quiet word', 'settles into a grave curve', 'keeps a faint curve',
  'draws taut for a breath', 'eases into a small smile', 'looks carved and calm',
  'stays firmly closed', 'turns down at the very edge', 'parts around a slow breath',
  'holds a dry humour', 'narrows into a line', 'opens and closes once',
  'rests easy and open', 'stays gentle and shut', 'tightens at the centre',
  'curves with old patience', 'holds an amused tilt', 'drops open a fraction',
  'sets with quiet resolve', 'softens as she exhales', 'stays wide and easy',
  'keeps a cool reserve', 'lifts into a warm smile', 'presses flat and still',
  'opens on an answer half given', 'stays still and certain', 'curves at a memory',
  'thins with weariness', 'holds a stubborn set', 'eases back to neutral',
  'stays closed under her breath', 'turns up in one corner', 'settles into a frown',
  'keeps a patient line', 'holds a small knowing curl', 'opens on a held note',
  'stays gravely composed', 'lifts with a challenge', 'draws in and holds',
  'softens into a laugh', 'stays even and grave', 'curves at the far corner'
];
const CHINS_V108 = [
  'turns a touch to the left', 'lifts clear of her collar', 'sits level with the lens',
  'droops in thought', 'tilts into the light', 'stays firm and forward',
  'draws back by an inch', 'angles toward her shoulder', 'holds its height',
  'dips toward the ground', 'settles low against her neck', 'swings right of centre',
  'rises with a breath', 'tucks toward her chest', 'stays lifted and proud',
  'eases down a little', 'turns from the frame', 'holds perfectly still',
  'tips back a degree', 'presses into her fingertips', 'keeps a quiet angle',
  'lifts toward the light', 'falls with her shoulders', 'settles into a square line',
  'turns to the near side', 'stays drawn in and low', 'lifts on the inhale',
  'hangs a moment below centre', 'comes up even', 'angles off the vertical',
  'rests against her hand', 'is held level and calm', 'sets with her jaw'
];
const GAZES_V108 = [
  'rest beyond the frame', 'hold the lens level', 'slide toward the light',
  'stay calm and grey', 'narrow at the corners', 'settle low and steady',
  'travel back to the viewer', 'hold a cool distance', 'fix on the middle distance',
  'lower beneath the lashes', 'turn aside and return', 'stay open and quiet',
  'rest on the near edge', 'hold a steady watch', 'lift toward the light',
  'follow the light down', 'stay level and clear', 'settle near the ground',
  'hold the far corner', 'settle into shadow', 'flick to the side and back',
  'rest unblinking', 'keep a private focus', 'stay wide and calm',
  'soften at the edges', 'hold a stubborn line', 'move off and return',
  'settle on the distance', 'stay quiet and level', 'carry a quiet weight',
  'warm by a degree', 'hold the foreground', 'narrow with interest',
  'stay dark and level', 'rest where the light falls', 'turn toward the sound',
  'keep their own counsel', 'hold the open air', 'ease into calm', 'rise to meet the view',
  'stay fixed and sure', 'drift down and back', 'hold a dry amusement',
  'settle into a stare', 'stay open and grey', 'keep a slow watch',
  'rest past the shoulder', 'harden for an instant'
];
const GAZES_ONE_V108 = [
  'holds the lens level', 'rests beyond the frame', 'narrows by a hair',
  'stays calm and grey', 'lifts toward the light', 'drifts to the left',
  'holds a steady watch', 'settles low and clear', 'travels off and back',
  'fixes the middle distance', 'softens at the corner', 'settles into shadow',
  'keeps its line', 'opens a little', 'turns toward the glow',
  'holds a cool level', 'slides to the far corner', 'rests on the foreground',
  'stays still as glass', 'flickers aside', 'lowers beneath the lid',
  'comes back to the viewer', 'holds the near edge', 'stays dark and steady',
  'warms by a degree', 'narrows with interest', 'settles on the frame edge',
  'carries a quiet challenge', 'stays open and calm', 'dips toward the ground',
  'follows the light down', 'keeps its counsel', 'rests in the shadow line',
  'holds an even line', 'softens with a breath', 'turns half away',
  'takes the room in', 'stays fixed and silent', 'widens in surprise',
  'holds a dry amusement', 'settles into a stare', 'drifts down and back',
  'rests past the frame', 'keeps a slow watch', 'lifts to the horizon',
  'hardens for an instant', 'eases into calm', 'stays dark and level'
];
const PLACEMENTS_V108 = [
  'at her leading side', 'past her near shoulder', 'within a hand reach', 'behind her stance',
  'across her shoulder line', 'at the near frame edge', 'a step to her right', 'between her and the glow',
  'just past her knee', 'by her front foot', 'beyond the frame corner', 'at her free hand'
];
const SPACES_V108 = [
  'the top of the frame stays open', 'clean air fills the upper band', 'the backdrop reads soft and plain',
  'a wide margin sits above her', 'the far depth falls off', 'the upper frame breathes',
  'the backdrop holds its distance', 'headroom stays wide', 'the overhead band stays quiet',
  'the air clears overhead', 'the frame keeps its room above', 'the distance stays pale',
  'the corners stay calm', 'depth thins behind her', 'the top of the picture stays bare',
  'the background lies flat', 'the upper frame stays clear', 'open air sits above her',
  'the backdrop falls away plain', 'a broad margin opens above', 'the top edge stays calm',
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
  if ((outfit.batch ?? 1) !== 6) continue;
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
  const mouthIndex = (hashOf(`mouth|${task.outfit.prefix}|${index}`) + attempt) % MOUTHS_V108.length;
  if (task.usedMouths.has(mouthIndex)) return null;
  const mouth = MOUTHS_V108[mouthIndex];
  const chin = take(CHINS_V108, salt + index * 5 + Math.floor(attempt / 30) * 7);
  const gaze = take(GAZES_V108, (salt >>> 7) + index * 7 + Math.floor(attempt / 900) * 11);
  // 안대처럼 한쪽 눈을 가리는 시그니처가 있으면 시선을 '보이는 한 눈'으로 적는다.
  if (task.oneEye) {
    const singleIndex = ((salt >>> 7) + index * 7 + Math.floor(attempt / 300) * 5) % GAZES_ONE_V108.length;
    if (task.usedGazes.has(singleIndex)) return null;
    const single = GAZES_ONE_V108[singleIndex];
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
  // (PR #88 교차검수 P3-1: 두 손을 든 자세에 'at her free hand'가 붙은 감우 냉기 연꽃 컷).
  let placement = scene.placement ?? take(PLACEMENTS_V108, salt);
  // 두 손을 이미 쓴 자세에 'at her free hand'를 붙이면 카드가 자기모순이 된다(PR #88 교차검수 P3-1).
  // 장면이 placement를 지정하지 않은 경우에도 생성기가 마지막으로 피한다.
  if (/\bboth hands\b/i.test(scene.pose) && /\bfree hand\b/i.test(placement)) placement = 'at her feet';
  const space = take(SPACES_V108, salt >>> 7);
  const variants = [
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}, ${scene.detail} ${placement}. ${capFirst(space)}.`,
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
  const accents = ACCENTS[task.identityKey];
  const salt = hashOf(`lit|${task.outfit.prefix}|${index}|${attempt}`);
  const verbIndex = (hashOf(`verb|${task.outfit.prefix}|${index}`) + attempt * 5) % ACCENT_VERBS.length;
  const accentIndex = (hashOf(`acc|${task.outfit.prefix}|${index}`) + attempt) % accents.length;
  const pair = `${verbIndex}|${accentIndex}`;
  if (task.usedLightPairs.has(pair)) return null;
  const accentText = ACCENT_VERBS[verbIndex](accents[accentIndex]);
  const variants = [
    `${capFirst(scene.light)}, and ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}, while ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}, and ${accentText.charAt(0).toLowerCase()}${accentText.slice(1)} ${LOCK}`,
    // 다섯 번째 변형은 예전에 `with ${reflect}`였는데, v108의 reflect가 전부 절(주어+정동사)이라
    // `with the deck keeps …` 같은 비문이 26장 나왔다(PR #88 교차검수 P3-2). 절을 그대로 이어 붙이는
    // 세미콜론형으로 바꿔 144장 전부 문법이 맞게 한다.
    `${capFirst(scene.light)}; ${scene.reflect}. ${accentText} ${LOCK}`
  ];
  return { text: take(variants, salt >>> 5), pair };
}

// 카드마다 빛을 받는 소품 하나 — 그 캐릭터가 어떤 복장에서도 늘 지니는 시그니처.
// 정본 DNA가 모든 카드에 보장하는 것만 쓴다(복장·소품 위치 모순 방지).
const ACCENTS = {
  // 3차 1배치 6명 — 정본 DNA가 모든 카드에 보장하는 시그니처만 쓴다.
  // 라피의 정본 시그니처는 'tactical harness'지만, 작성 4블록의 harness 금지 검사(v100)에 걸리므로
  // 빛이 닿는 소품은 같은 하네스의 스트랩·버클로 적는다(DNA가 부품 구성을 보장한다).
  ganyu: ['the gold tassel at her belt', 'the tassel at her waist', 'the gold tassel end',
    'the gold knot at her sash', 'the tassel swinging at her hip', 'the tassel at her belt'],
  clorinde: ['the silver chain across her collar', 'the chain at her collar', 'the thin silver chain',
    'the silver links at her throat', 'the chain resting on her collar', 'the silver clasp at her collar'],
  himeko: ['the thin gold chain from her glasses', 'the gold chain', 'the chain at her temple',
    'the gold rim of her glasses', 'the chain running to her ear', 'the gold frame at her eye'],
  firefly: ['the black hairband over her crown', 'the hairband', 'the black band in her hair',
    'the hairband above her fringe', 'the dark band across her crown', 'the hairband knot'],
  'evelyn-chevalier': ['the red ribbon at her throat', 'the red ribbon', 'the red bow at her collar',
    'the ribbon ends at her collar', 'the red knot at her neck', 'the ribbon against her collar'],
  rapi: ['the buckle on her chest strap', 'the black strap across her chest', 'the strap plate at her shoulder',
    'the clasp of the chest strap', 'the webbing at her ribs', 'the buckle at her collarbone']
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
    `${capFirst(scene.outfit)} ${capFirst(scene.pose)}`,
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
  const id = `KA-V108-${task.outfit.prefix}${battle ? 'B' : 'O'}${String(number).padStart(2, '0')}`;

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
  throw new Error(`v108 장면 조립 실패 ${failures.length}건 — 데이터 문장을 고쳐야 한다`);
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
const file = `// 카라 애니메(v108) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v108.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 3차 로드맵(잔여 57명) 1배치 — 캐릭터 6명 × 24장 = ${total}장.
// 인기·수요 상위 성인 A형 6명(감우·클로린드·히메코·반디·이블린·라피).
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 6에서만 뽑는다.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V108_WORKS = [
${blocksOf(ordered)}
];
`;
writeFileSync(new URL('src/prompts-anime-v108.js', root), file);

console.log(JSON.stringify({ cards: total, works: ordered.length, report }, null, 2));
