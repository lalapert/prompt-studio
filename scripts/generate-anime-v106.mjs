// 카라 애니메(v106) 원작 의상·공식 스킨·전투씬 확장 생성기 — 2026-12-12 세린 부장 전달.
//
// 설계안 `2026-12-11_1315_[설계]_성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안_v1`
// 2차 로드맵 잔여 12명 중 5번째(마지막) 배치. 인기 24명의 잔여 성인 4명(모토코·카멜리아·
// 이슈타르·잔느 얼터) + 스킨·추가 컷 보강 2명(나비아·호시미 미야비) = 6명 × 24장 = 144장.
//
// 원칙
//  - 의상 블록은 `scripts/data/original-outfits.mjs`의 원작 복장 사전에서만 가져온다.
//    이번 배치는 `batch: 5` 항목만 쓴다(v102 1배치 ~ v105 4배치는 그대로 둔다).
//  - 카드 1장 = 8블록. 정본 DNA·가드·일반 잠금 문구·화풍 규격은 v102~v105와 같다.
//  - 같은 캐릭터의 기존 카드(v96 일반·성인, v102~v105)와 8단어가 겹치지 않는다.
//  - 전투 카드는 A·B형 캐릭터에만 만든다(이번 6명은 전원 A형, 전투 48장).
//
// 실행: node scripts/generate-anime-v106.mjs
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

// v106 전용 표정·소품 위치·여백 어휘. v105 어휘를 재사용하지 않고 새로 적었다(배치 간 문장 중복 방지).
const MOUTHS_V106 = [
  'holds a quiet curve', 'settles into a dry set', 'stays lightly closed',
  'opens on a slow breath', 'presses thin for a beat', 'lifts at the far corner',
  'eases open by a degree', 'keeps a private smile', 'tightens against her teeth',
  'stays open and easy', 'turns down at one end', 'hardens into a line',
  'warms into a small smile', 'stays even and still', 'shapes a word half formed',
  'closes with care', 'holds a thoughtful pause', 'brightens into a grin',
  'draws in at the corners', 'keeps a patient set', 'flickers with dry humour',
  'stays gently shut', 'opens on a held note', 'narrows in doubt',
  'relaxes at the edges', 'holds firm and level', 'rises into a challenge',
  'drops open in surprise', 'keeps a steady quiet', 'curves with old irony',
  'thins and lets go', 'stays closed under her breath', 'turns up all at once',
  'settles into a half smile', 'holds through the silence', 'opens for a low answer',
  'stays certain and firm', 'draws back from a laugh', 'lifts into a full smile',
  'keeps a tired curl', 'closes against the cold', 'stays set in thought',
  'eases into agreement', 'tightens for an instant', 'holds a slant of amusement',
  'softens on the out breath', 'stays open and quiet', 'curves at something remembered'
];
const CHINS_V106 = [
  'dips toward her collar', 'lifts by a fraction', 'turns half toward the light',
  'stays square to the frame', 'tilts back slightly', 'sits a little lower',
  'draws down to her throat', 'carries high and proud', 'leans toward the glow',
  'holds an easy line', 'falls with her breath', 'rests low and calm',
  'swings to the right', 'settles where it is', 'rises as she inhales',
  'tucks against her neck', 'angles off the centre', 'comes up level',
  'tips toward the shoulder', 'keeps a stubborn set', 'turns away a touch',
  'is drawn in', 'presses toward her chest', 'lifts with confidence',
  'eases back to centre', 'stays utterly still', 'is held level',
  'tips off the axis', 'settles into the collar', 'hangs a moment low'
];
const GAZES_V106 = [
  'hold the far edge', 'rest on the lens', 'slide a little right',
  'stay cool and level', 'narrow by a hair', 'settle low and clear',
  'travel off and back', 'stay wide and open', 'fix something past the frame',
  'lower under the lashes', 'turn aside and return', 'come home to the viewer',
  'rest quietly forward', 'stay calm and closed', 'lift a shade',
  'follow a slow curve', 'hold clear and steady', 'drift toward the ground',
  'settle on the near corner', 'stay dark and still', 'flick sideways',
  'hold an even line', 'rest in shadow', 'stay fixed and silent',
  'soften at the corners', 'move aside and back', 'keep their counsel',
  'rest on the foreground', 'stay wide and alert', 'settle into the quiet'
];
const GAZES_ONE_V106 = [
  'stays level on the lens', 'rests on the middle distance', 'narrows by a hair',
  'holds clear and steady', 'lifts a shade', 'drifts to the right',
  'stays wide and alert', 'settles low and clear', 'travels off and back',
  'fixes something past the frame', 'softens at the corner', 'settles into the quiet',
  'holds its line', 'eases open', 'turns toward the light',
  'keeps a cool level', 'slides to the near corner', 'rests on the foreground',
  'stays calm and closed', 'flickers sideways', 'lowers under the lid',
  'comes home to the viewer', 'holds the far edge', 'stays dark and still',
  'warms a little', 'narrows with interest', 'settles on the frame edge',
  'carries a quiet challenge', 'stays open and steady', 'dips toward the ground',
  'follows a slow curve', 'keeps its counsel', 'rests where the shadow falls',
  'holds an even line', 'softens with the breath', 'turns half away',
  'takes the measure of the room', 'stays fixed and silent', 'widens in surprise',
  'holds a dry amusement', 'settles into a stare', 'drifts down and back',
  'rests beyond the frame', 'keeps a tired watch', 'lifts to the horizon',
  'hardens for a moment', 'eases into calm', 'stays dark and level'
];
const PLACEMENTS_V106 = [
  'at her near side', 'past her far shoulder', 'within easy reach', 'behind her stance',
  'along her shoulder line', 'at the frame edge', 'a pace to her left', 'between her and the light',
  'just off her knee', 'by her leading foot', 'past the frame corner', 'at her trailing hand'
];
const SPACES_V106 = [
  'the upper third stays clear', 'open air fills the top of the frame', 'the backdrop reads plain and soft',
  'a clean margin sits above her', 'the far depth falls away', 'the top of the frame breathes',
  'the backdrop keeps its distance', 'headroom stays generous', 'the upper band stays quiet',
  'the air clears above her', 'the frame leaves room at the top', 'the distance stays pale and open',
  'the edges stay untroubled', 'depth thins out behind her', 'the top of the picture stays empty',
  'the background rests flat', 'the upper frame stays open', 'clear air sits above her',
  'the backdrop falls away plain', 'a wide margin opens overhead', 'the top edge stays quiet',
  'the depth behind her goes soft', 'the upper reach stays bare', 'the distance reads faint',
  'the frame holds its air at the top', 'the backdrop keeps to itself', 'a quiet band sits overhead',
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
  if ((outfit.batch ?? 1) !== 5) continue;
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
  const mouthIndex = (hashOf(`mouth|${task.outfit.prefix}|${index}`) + attempt) % MOUTHS_V106.length;
  if (task.usedMouths.has(mouthIndex)) return null;
  const mouth = MOUTHS_V106[mouthIndex];
  const chin = take(CHINS_V106, salt + index * 5 + Math.floor(attempt / 30) * 7);
  const gaze = take(GAZES_V106, (salt >>> 7) + index * 7 + Math.floor(attempt / 900) * 11);
  // 안대처럼 한쪽 눈을 가리는 시그니처가 있으면 시선을 '보이는 한 눈'으로 적는다.
  if (task.oneEye) {
    const singleIndex = ((salt >>> 7) + index * 7 + Math.floor(attempt / 300) * 5) % GAZES_ONE_V106.length;
    if (task.usedGazes.has(singleIndex)) return null;
    const single = GAZES_ONE_V106[singleIndex];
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
  const placement = take(PLACEMENTS_V106, salt);
  const space = take(SPACES_V106, salt >>> 7);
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
    `${capFirst(scene.light)}, with ${scene.reflect}; ${accentText.charAt(0).toLowerCase()}${accentText.slice(1)} ${LOCK}`
  ];
  return { text: take(variants, salt >>> 5), pair };
}

// 카드마다 빛을 받는 소품 하나 — 그 캐릭터가 어떤 복장에서도 늘 지니는 시그니처.
// 정본 DNA가 모든 카드에 보장하는 것만 쓴다(복장·소품 위치 모순 방지).
const ACCENTS = {
  'kusanagi-motoko': ['the cable port at her neck', 'the port at her nape', 'the cable port',
    'the port seam', 'the metal port', 'the port under her hair'],
  camellya: ['the red camellia at her ear', 'the camellia', 'the red petal',
    'the crimson bloom at her ear', 'the flower above her ear', 'the petal at her temple'],
  ishtar: ['the golden crown', 'the crown', 'the gold arm band',
    'the jewels at her arm', 'the gold at her brow', 'the arm bands'],
  // PR #86 교차검수 P3-1(2026-12-12): 소품 6종은 정본 DNA가 모든 카드에 보장하는 것만 쓴다.
  // `the silver edge of it`(선행사 없는 `it`)·`the gold buttons`(단추 없는 복장)는 카드에 없는 소품을
  // 가리켜 카드 내부 모순이 됐으므로, 정본 DNA 문장(`a black headpiece across her brow`·
  // `a wide feathered hat on her head`)이 보장하는 머리장식·챙으로 바꿨다.
  'jeanne-d-arc': ['the black headpiece', 'the headpiece', 'the headpiece across her brow',
    'the metal at her brow', 'the dark band across her brow', 'the silver at her temple'],
  navia: ['the feathered hat', 'the hat brim', 'the brim above her brow',
    'the feather in her hat', 'the wide brim', 'the crown of the hat'],
  'hoshimi-miyabi': ['the white fur collar', 'the fur collar', 'the tall fox ears',
    'the ears above her hair', 'the white fur at her throat', 'the fox ear tips']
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
  const id = `KA-V106-${task.outfit.prefix}${battle ? 'B' : 'O'}${String(number).padStart(2, '0')}`;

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
  throw new Error(`v106 장면 조립 실패 ${failures.length}건 — 데이터 문장을 고쳐야 한다`);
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
const file = `// 카라 애니메(v106) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v106.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 5배치(마지막) — 캐릭터 6명 × 24장 = ${total}장.
// 인기 24명 잔여 성인 4명(모토코·카멜리아·이슈타르·잔느 얼터) + 스킨·추가 컷 보강 2명(나비아·호시미 미야비).
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 5에서만 뽑는다.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V106_WORKS = [
${blocksOf(ordered)}
];
`;
writeFileSync(new URL('src/prompts-anime-v106.js', root), file);

console.log(JSON.stringify({ cards: total, works: ordered.length, report }, null, 2));
