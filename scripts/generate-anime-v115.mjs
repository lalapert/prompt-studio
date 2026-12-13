// 카라 애니메(v115) 원작 의상·공식 스킨·전투씬 확장 생성기 — 2026-12-13 세린 부장 전달.
// (직전 배치 v114 생성기에서 파생. 3차 로드맵 8배치 = A형 6명 × 24장 = 144장.)
//
// 설계안 `2026-12-11_1315_[설계]_성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안_v1`
// 3차 로드맵(잔여 57명 / 1,368장) 8배치. 블루 아카이브 A형 6명(호시노·시로코·아리스·미카·아스나(블루 아카이브)·토키)
// = 6명 × 24장 = 144장(전원 A형 16+8 → 전투 48장).
// 6명 전원이 **미성년·학생 정본 명단(MINOR_KEYS)** 이라 **작중 의장·전투**만 쓰고,
// 수영복·란제리·유혹 구도를 쓰지 않는다(§47-5 · §54-3).
//
// 원칙
//  - 의상 블록은 `scripts/data/original-outfits.mjs`의 원작 복장 사전에서만 가져온다.
//    이번 배치는 `batch: 13` 항목만 쓴다(v102 1배치 ~ v114 7배치는 그대로 둔다).
//  - 카드 1장 = 8블록. 정본 DNA·가드·일반 잠금 문구·화풍 규격은 v102~v112와 같다.
//  - 같은 캐릭터의 기존 카드(v73·v93·v96, v102~v112)와 8단어가 겹치지 않는다.
//  - 전투 카드는 A형 캐릭터에만 만든다(이번 6명 전원 A형 6명×8 = 전투 48장).
//  - `detail` 소품이 포즈가 다루는 물건과 겹치면 조립 전에 멈춘다(scripts/lib/prop-words.mjs).
//    의상 블록과 `detail`이 같은 물건을 두 번 그리는 경우도 함께 막는다(outfitPropOverlap).
//  - 미성년·학생 캐릭터에게 옷자락 들림 어휘(`dress lifting`·`hem lifting`·`cloak lifting`)를 쓰지 않는다.
//  - 상반신 크롭 카드의 카메라 높이 근거는 지면·발밑 면을 쓰지 않고, 소품 위치 어구도
//    발·무릎 높이를 쓰지 않는다(PR #91 교차검수 P3-2).
//  - 상반신 크롭에서는 앵글 문구도 지면·무릎 높이를 쓰지 않는다(PR #94 교차검수 P3-7-1).
//    v102~v114에 `from the floor, tilted upward`·`from knee height, angled up`가 근거 면과
//    충돌한 채 73장 누적됐고 v114가 11장이었다. 이 생성기는 상반신 풀에서 두 문구를 뺀다.
//
// 실행: node scripts/generate-anime-v115.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import {
  DISTANCES, ANGLES, LENSES, CROP_TOP, CROP_UPPER, CROP_FULL
} from './data/anime-v73-scenes.mjs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';
import { detailPropOverlap, outfitPropOverlap } from './lib/prop-words.mjs';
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
const { ANIME_V110_WORKS } = load('src/prompts-anime-v110.js', ['ANIME_V110_WORKS']);
const { ANIME_V111_WORKS } = load('src/prompts-anime-v111.js', ['ANIME_V111_WORKS']);
const { ANIME_V112_WORKS } = load('src/prompts-anime-v112.js', ['ANIME_V112_WORKS']);
const { ANIME_V113_WORKS } = load('src/prompts-anime-v113.js', ['ANIME_V113_WORKS']);
const { ANIME_V114_WORKS } = load('src/prompts-anime-v114.js', ['ANIME_V114_WORKS']);
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

// v115 전용 표정·소품 위치·여백 어휘. 3차 로드맵 8배치(블루 아카이브 6명)는 기존 카드(v92·v93)
// 와 문장이 겹치지 않도록 표정·여백 어휘를 v114와 다른 문자열로 새로 적었다.
// 표정 블록에는 사물·장소 지시를 쓰지 않는다(감사 #6: window·door·wall·room·sky·street 금지).
// 시각 부정어(no·without·never·nothing)도 쓰지 않는다(감사 #15) — `without`이 들어간 어휘는 배제.
const MOUTHS_V115 = [
  'folds into a tired curve', 'pulls straight for a second', 'opens on a quiet breath',
  'closes with a small swallow', 'lifts at the far corner', 'sets into a stubborn line',
  'softens by slow degrees', 'holds a sleepy weight', 'turns wry at one tip',
  'presses into a thin line', 'buds into a stubborn pout', 'eases into an easy hum',
  'quirks to the left', 'settles into a patient curve', 'draws in on a held breath',
  'opens around a single word', 'stays firm at the centre', 'melts into a quiet laugh',
  'tightens at the corners', 'lifts into a bright edge', 'falls open a moment',
  'keeps a closed calm', 'turns down at the middle', 'widens by a hair',
  'settles back to neutral', 'holds a crooked question', 'rolls into a private smile',
  'flattens into patience', 'gathers into a pout', 'opens on a short intake',
  'keeps its own counsel', 'curves with dry humour', 'stays small and shut',
  'rises into a light tease', 'draws a slow line', 'breaks into a soft grin',
  'sets with quiet resolve', 'trembles once and steadies', 'holds a half formed word',
  'eases at the seams', 'puckers at the edge', 'stretches into a yawn',
  'narrows into focus', 'carries a faint weight', 'turns up on one side',
  'closes on a held note', 'opens wide and bright', 'rests in a lazy tilt'
];
const CHINS_V115 = [
  'sits a touch high', 'drops toward her chest', 'turns into her shoulder',
  'holds a stubborn angle', 'settles at a lazy tilt', 'lifts to meet the frame',
  'draws back a breath', 'stays square and firm', 'swings half aside',
  'falls toward her collar', 'rises with a slow breath', 'tips up at the point',
  'sinks into her collar', 'turns from the middle', 'keeps a proud line',
  'angles toward her ear', 'lowers by a degree', 'eases into a straight',
  'hangs at an easy angle', 'rests low and still', 'holds its height a moment',
  'lifts as she listens', 'settles with a small nod', 'turns toward the light',
  'tips away and back', 'keeps a level set', 'draws up slowly',
  'stays softly lowered', 'angles down and holds', 'sits easy and forward',
  'comes up on a laugh', 'holds a quiet poise', 'settles back to rest'
];
const GAZES_V115 = [
  'rest far away', 'hold an easy level', 'stay bright and open',
  'narrow with interest', 'drift to the side', 'keep a cool watch',
  'settle into calm', 'open on a spark', 'hold a private joke',
  'warm at the edges', 'stay wide and clear', 'lift in surprise',
  'fix on the middle air', 'turn with attention', 'keep a level stare',
  'soften into patience', 'slide away and back', 'hold a steady line',
  'narrow into a grin', 'stay half lidded', 'ease into stillness',
  'flicker with thought', 'hold a quiet challenge', 'rest beneath the lashes',
  'brighten by a degree', 'keep their own counsel', 'carry a mild question',
  'settle on the near air', 'stay even and cool', 'lift with a slow breath',
  'hold an open look', 'narrow at a thought', 'drift into focus',
  'keep a sleepy calm', 'stay clear and steady', 'turn toward a sound',
  'hold a long look', 'sharpen for a moment', 'rest in lazy humour',
  'widen at the corners', 'stay dark and level', 'glint with mischief',
  'ease off and return', 'hold the distance', 'sit quiet and bright',
  'narrow and hold', 'keep a soft focus', 'settle with a blink'
];
const GAZES_ONE_V115 = [
  'holds a cool watch', 'rests far away', 'narrows by a hair', 'stays even and cool',
  'lifts with a breath', 'drifts to her left', 'holds a long look', 'settles low and clear',
  'travels off and back', 'fixes the middle air', 'softens at the corner', 'settles into stillness',
  'keeps its line', 'opens a little', 'turns toward the light', 'holds a cool level',
  'slides to the far edge', 'rests on the near air', 'stays perfectly still', 'flickers aside',
  'lowers under the lid', 'comes back to the lens', 'holds the near field', 'stays dark and steady'
];
const PLACEMENTS_V115 = [
  'at her left hand', 'just past her right side', 'in the open at her flank',
  'near her outer hip', 'a half step behind her', 'at the frame border',
  'beyond her far elbow', 'within a hand span', 'beside her forward arm',
  'just inside the edge', 'behind her near arm', 'at the lower border'
];
const SPACES_V115 = [
  'the upper air stays clear', 'open space rests above her', 'the far depth lies soft',
  'headroom holds its quiet', 'the top margin stays bare', 'the backdrop keeps its hush',
  'the overhead band sits empty', 'the distance reads pale', 'the far field softens',
  'a wide breath opens above', 'the upper frame sits open', 'the rearmost plane fades',
  'the top edge keeps still', 'depth gathers behind her', 'the open band holds',
  'the far line stays faint', 'the upper reach lies wide', 'the distance settles pale',
  'the backdrop thins away', 'a still margin sits above', 'the top of the frame holds',
  'the far side stays quiet', 'the air above lies open', 'the depth keeps its calm',
  'the upper reach breathes', 'the far plane pales', 'the backdrop lies plain',
  'the margin above stays wide'
];

const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const LORA = 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)';

const capFirst = text => text.charAt(0).toUpperCase() + text.slice(1);
// 캐릭터 라벨에 괄호가 있으면(`아스나 (블루 아카이브)`) 정규식이 라벨을 그대로 못 찾는다.
const escapeRegExp = text => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
merge(generalWorks, ANIME_V110_WORKS);
merge(generalWorks, ANIME_V111_WORKS);
merge(generalWorks, ANIME_V112_WORKS);
merge(generalWorks, ANIME_V113_WORKS);
merge(generalWorks, ANIME_V114_WORKS);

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
  if ((outfit.batch ?? 1) !== 13) continue;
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
    .map(card => Number((String(card.title).match(new RegExp(`${escapeRegExp(outfit.ko)}\\s*원작\\s*(\\d+)`)) ?? [])[1] ?? 0))
    .filter(Boolean);
  const battleNumbers = own
    .map(card => Number((String(card.title).match(new RegExp(`${escapeRegExp(outfit.ko)}\\s*전투\\s*(\\d+)`)) ?? [])[1] ?? 0))
    .filter(Boolean);

  tasks.push({
    identityKey, outfit, look,
    // 한쪽 눈을 가리는 정본 시그니처(안대)면 5블록 시선을 '보이는 한 눈'으로 적는다.
    oneEye: Boolean(/eyepatch/i.test(look.identity ?? '')),
    // 미성년·학생 경계: 정본 명단(MINOR_KEYS) + 데이터의 금지 태그 세 항목.
    // 아스나(SAO)는 정본 명단에 아직 없지만 데이터가 금지 태그를 들고 있어 같은 경계가 적용된다.
    minor: MINOR_KEYS.has(identityKey) || (outfit.forbidden ?? []).length > 0,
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
  // 상반신 크롭에 `… at her boots`·`the floor …` 같은 지면 높이 근거를 붙이면 카메라 높이가
  // 바닥에 있는 것으로 읽힌다(PR #90 교차검수 §8-4). 크롭에 맞는 면만 고른다.
  const GROUND_PLANE = /\b(floor|floorboards|sand|gravel|ground|cobbles?|paving|path|grass|mat|carpet|aisle|steps?|earth|shingle|deck|dock|soil|stones?|tiles?|boards?|asphalt|pavement|planks?|snow|ice|water|kerb|curb)\b|\bboots?\b|\bshoes?\b|\btoes\b|\bheels\b/i;
  const planePool = shot === 'full'
    ? task.outfit.looks[index].planes
    : task.outfit.looks[index].planes.filter(item => !GROUND_PLANE.test(item));
  const plane = take(planePool.length ? planePool : task.outfit.looks[index].planes, salt);
  const distance = take(DISTANCES, salt >>> 3);
  // 상반신 크롭에서는 지면·무릎 높이 앵글을 쓰지 않는다(PR #94 교차검수 P3-7-1).
  // 근거 면은 GROUND_PLANE으로 걸러 놓고 앵글만 `from the floor…`·`from knee height…`로 남으면
  // 한 문장이 카메라 높이를 두 번 다르게 말한다(v102~v114 누적 73장, v114 11장).
  const LOWER_ANGLE = /\bfrom the floor\b|\bfrom knee height\b/i;
  const anglePool = ANGLES.filter(item => !item.phrase.endsWith(' on') && !(shot === 'upper' && LOWER_ANGLE.test(item.phrase)));
  let angle = take(anglePool, salt >>> 7);
  // PR #95 교차검수 P3-1: 앵글 높이와 근거 면 높이가 어긋나면(예: `from knee height, angled up` +
  // `the door frame at her shoulder`) 한 문장이 카메라 높이를 두 번 다르게 말한다. 근거 면의
  // 높이 등급에 맞는 앵글만 다시 고른다. 어긋나지 않는 카드는 문장이 바뀌지 않는다(소급 수정 최소화).
  const planeLevel = planeClassOf(plane);
  if (!ALLOWED_PLANES[angleClassOf(angle.phrase)].includes(planeLevel)) {
    const fitPool = anglePool.filter(item => ANGLES_FOR_PLANE[planeLevel].includes(angleClassOf(item.phrase)));
    if (fitPool.length) angle = take(fitPool, salt >>> 17);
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
  const mouthIndex = (hashOf(`mouth|${task.outfit.prefix}|${index}`) + attempt) % MOUTHS_V115.length;
  if (task.usedMouths.has(mouthIndex)) return null;
  const mouth = MOUTHS_V115[mouthIndex];
  const chin = take(CHINS_V115, salt + index * 5 + Math.floor(attempt / 30) * 7);
  const gaze = take(GAZES_V115, (salt >>> 7) + index * 7 + Math.floor(attempt / 900) * 11);
  if (task.oneEye) {
    const singleIndex = ((salt >>> 7) + index * 7 + Math.floor(attempt / 300) * 5) % GAZES_ONE_V115.length;
    if (task.usedGazes.has(singleIndex)) return null;
    const single = GAZES_ONE_V115[singleIndex];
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

function settingentence(task, index, attempt, shot) {
  const scene = task.outfit.looks[index];
  const salt = hashOf(`set|${task.outfit.prefix}|${index}|${attempt}`);
  let placement = scene.placement ?? take(PLACEMENTS_V115, salt);
  // 상반신 크롭에서 소품을 발·무릎 높이에 두면 그 부위가 화면 밖이라 지시가 어긋난다(PR #91 P3-2).
  const LOWER_BODY = /\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i;
  if (shot === 'upper' && LOWER_BODY.test(placement)) {
    const upperPool = PLACEMENTS_V115.filter(item => !LOWER_BODY.test(item));
    placement = scene.placement && !LOWER_BODY.test(scene.placement) ? scene.placement : take(upperPool, salt);
  }
  // 두 손을 이미 쓴 자세에 `at her free hand`를 붙이면 카드가 자기모순이 된다(PR #88 P3-1).
  if (/\bboth (?:hands|palms|fists)\b/i.test(`${scene.outfit} ${scene.pose}`) && /\bfree hand\b/i.test(placement)) placement = 'at her side';
  const space = take(SPACES_V115, salt >>> 7);
  const variants = [
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}, ${scene.detail}${/^a pace\b/.test(placement) ? ',' : ''} ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}; ${space}.`
  ];
  return take(variants, salt >>> 13);
}
const settingSentence = settingentence;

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
  const accents = scene.accent ? [scene.accent] : ACCENTS[task.identityKey];
  const salt = hashOf(`lit|${task.outfit.prefix}|${index}|${attempt}`);
  // v114 수정(이번 배치 유지): (동사, 소품) 짝을 attempt로 **평면 순회**한다. 예전 식(`attempt*5`·`attempt`)은
  // 두 지수 함수의 주기가 lcm(8,6)=24라서 24쌍까지만 탐색했고, 24장 배치에서 짝이 다 차면
  // 남은 24쌍을 찾지 못하고 조립이 멈췄다(파워 20번·치사토 9번).
  const pairIndex = (hashOf(`pair|${task.outfit.prefix}|${index}`) + attempt) % (ACCENT_VERBS.length * accents.length);
  const verbIndex = pairIndex % ACCENT_VERBS.length;
  const accentIndex = Math.floor(pairIndex / ACCENT_VERBS.length) % accents.length;
  const pair = `${verbIndex}|${accents[accentIndex]}`;
  if (task.usedLightPairs.has(pair)) return null;
  const accentText = ACCENT_VERBS[verbIndex](accents[accentIndex]);
  const variants = [
    `${capFirst(scene.light)}, and ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}, while ${scene.reflect}. ${accentText} ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}, and ${accentText.charAt(0).toLowerCase()}${accentText.slice(1)} ${LOCK}`,
    `${capFirst(scene.light)}; ${scene.reflect}. ${accentText} ${LOCK}`
  ];
  return { text: take(variants, salt >>> 5), pair };
}

// 카드마다 빛을 받는 소품 하나 — 그 캐릭터가 어떤 복장에서도 늘 지니는 시그니처.
// 정본 DNA가 모든 카드에 보장하는 것만 쓴다(복장·소품 위치 모순 방지).
const ACCENTS = {
  // 3차 8배치 6명 — 정본 DNA가 모든 카드에 보장하는 시그니처만 쓴다.
  hoshino: ['the pink halo above her head', 'the halo above her hair', 'the fringe over her brow',
    'the pink hair at her shoulder', 'the ends of her pink hair', 'the halo at her crown'],
  shiroko: ['the wolf-ear tufts on her head', 'the pale blue halo above her head',
    'the silver hair at her shoulder', 'the ears above her hair', 'the fringe over her brow',
    'the ends of her silver hair'],
  aris: ['the white headband over her crown', 'the band across her hair',
    'the navy hair at her shoulder', 'the fringe over her brow', 'the ends of her long hair',
    'the headband at her crown'],
  'misono-mika': ['the pastel halo above her head', 'the small wings at her back',
    'the pastel pink hair at her shoulder', 'the fringe over her brow', 'the feathers at her back',
    'the ends of her pink hair'],
  asuna: ['the short summer scarf looped at her neck', 'the sandy blonde hair at her shoulder',
    'the scarf looped at her throat', 'the fringe over her brow', 'the ends of her blonde hair',
    'the scarf at her collar'],
  'asuma-toki': ['the cyan halo above her head', 'the halo above her hair',
    'the ash blonde hair at her shoulder', 'the blunt fringe over her brow', 'the halo at her crown',
    'the ends of her pale hair']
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
    // 의상 문장이 마침표로 끝나지 않으면 포즈 문장과 붙어 버린다(PR #90 P2-1).
    // 데이터가 아니라 생성기에서 마침표를 보장해 다음 배치 실수까지 막는다.
    `${capFirst(scene.outfit.replace(/\.$/, ''))}. ${capFirst(scene.pose)}`,
    expression.text,
    settingSentence(task, index, attempt, camera.shot),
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
  const id = `KA-V115-${task.outfit.prefix}${battle ? 'B' : 'O'}${String(number).padStart(2, '0')}`;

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

// ── 사전 자체 검사 — detail 소품이 포즈가 다루는 물건과 겹치면 조립하지 않는다 ──────────
const propFailures = [];
const HOLLOW_OUTFIT = /\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i;
for (const task of tasks) {
  for (const scene of task.outfit.looks) {
    const overlap = detailPropOverlap(scene);
    if (overlap.length) propFailures.push({ character: task.ko, look: scene.ko, overlap, detail: scene.detail, pose: scene.pose });
    const outfitOverlap = outfitPropOverlap(scene);
    if (outfitOverlap.length) propFailures.push({ character: task.ko, look: scene.ko, overlap: outfitOverlap, outfit: scene.outfit, detail: scene.detail, kind: 'outfit↔detail' });
    // 미성년·학생의 옷자락이 들리는 연출은 쓰지 않는다(PR #91 P3-6).
    if (task.minor && HOLLOW_OUTFIT.test(`${scene.outfit} ${scene.pose} ${scene.reflect}`)) {
      propFailures.push({ character: task.ko, look: scene.ko, kind: '미성년 옷자락 어휘', pose: scene.pose });
    }
  }
}
if (propFailures.length) {
  console.log(JSON.stringify({ propFailures }, null, 2));
  throw new Error(`v115 사전 소품·경계 결함 ${propFailures.length}건 — 데이터 문장을 고쳐야 한다`);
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
  throw new Error(`v115 장면 조립 실패 ${failures.length}건 — 데이터 문장을 고쳐야 한다`);
}

// ── 파일 쓰기 ────────────────────────────────────────────────────────────────
// PR #99 교차검수 P2-2: 여백 문장이 목적어 없이 끝나(`The top of the frame holds.`·`The open band holds.`)
// 문장이 미완결이었다. v116·v117과 같은 방식으로, 중복 검사·회피가 끝난 뒤 출력 단계에서 동사만
// 완결형으로 바꾼다 — 풀(`SPACES_V115`)을 직접 고치면 뒤 카드의 중복 회피 결과까지 흔들리므로
// 문장 한 줄만 손본다. 대문자 시작 문장은 첫 글자를 그대로 두고 동사만 바꾼다.
const BLANK_REPAIRS = [
  [/the top of the frame holds/gi, m => `${m[0] === 'T' ? 'The' : 'the'} top edge stays clear`],
  [/the open band holds/gi, m => `${m[0] === 'T' ? 'The' : 'the'} open band stays clear`]
];
for (const task of tasks) {
  for (const card of task.cards) {
    for (const [pattern, fixed] of BLANK_REPAIRS) card.body = card.body.replace(pattern, fixed);
  }
}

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
const file = `// 카라 애니메(v115) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v115.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 8배치 — 캐릭터 6명 × 24장 = ${total}장.
// 블루 아카이브 A형 6명(호시노·시로코·아리스·미카·아스나(블루 아카이브)·토키).
// 전원 A 16+8(전투 48장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 13에서만 뽑는다.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V115_WORKS = [
${blocksOf(ordered)}
];
`;
writeFileSync(new URL('src/prompts-anime-v115.js', root), file);

console.log(JSON.stringify({ cards: total, works: ordered.length, report }, null, 2));
