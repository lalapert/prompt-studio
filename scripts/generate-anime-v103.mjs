// 카라 애니메(v103) 원작 의상·공식 스킨·전투씬 확장 생성기 — 2026-12-12 세린 부장 전달.
//
// 설계안 `2026-12-11_1315_[설계]_성인-억지의상-전수검수-및-원작의상-전투씬-확충설계안_v1`
// 2차 로드맵 잔여 24명 중 2번째 배치(신규 6명). 캐릭터 6명 × 24장 = 144장(A 6명 16+8).
//
// 원칙
//  - 의상 블록은 `scripts/data/original-outfits.mjs`의 원작 복장 사전에서만 가져온다.
//    이번 배치는 `batch: 2` 항목만 쓴다(v102 1배치는 그대로 둔다).
//  - 카드 1장 = 8블록. 정본 DNA·가드·일반 잠금 문구·화풍 규격은 v102와 같다.
//  - 같은 캐릭터의 기존 카드(v96 일반·성인)와 8단어가 겹치지 않는다.
//  - 전투 카드는 A·B형 캐릭터에만 만든다(이번 6명은 전원 A형).
//
// 실행: node scripts/generate-anime-v103.mjs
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
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

// v103 전용 표정·소품 위치·여백 어휘. v102와 같은 방식으로 새로 적었다.
const MOUTHS_V103 = [
  'holds a small private smile', 'sets in a level line', 'opens on a drawn breath',
  'curves down at one end', 'stays quietly closed', 'presses thin for a moment',
  'warms as it closes', 'stays level and unreadable', 'turns up at the corner',
  'draws back from the teeth', 'holds a faint disbelief', 'relaxes by a degree',
  'narrows into displeasure', 'parts and closes again', 'keeps a dry amusement',
  'settles into patience', 'firms at the jaw line', 'holds a thin frown',
  'eases into a half smile', 'stays pursed and still', 'opens on a quiet word',
  'lifts at one corner', 'stays closed and flat', 'curves with a private joke',
  'holds its shape calmly', 'falls into a straight line', 'tightens then lets go',
  'rests slightly open', 'turns down and recovers', 'warms into an answer',
  'keeps a cool set', 'barely shifts at all', 'presses shut against the cold',
  'softens at the edge', 'holds a considering tilt', 'moves as if counting',
  'stays slack and easy', 'draws into a thin line', 'shapes a silent syllable',
  'keeps a small hard line', 'opens with a sharp breath', 'eases after the effort',
  'holds a tired curve', 'settles into stillness', 'quirks with irony',
  'presses and releases', 'stays firm against doubt', 'lifts into something almost kind'
];
const CHINS_V103 = [
  'dips a fraction', 'lifts a little', 'turns half aside',
  'holds perfectly even', 'tilts off its axis', 'settles lower',
  'sinks an inch', 'is carried high', 'eases forward',
  'draws back slightly', 'angles over her shoulder', 'holds its own line',
  'drops as she listens', 'rests very low', 'inclines the other way',
  'is held easily', 'lifts with the breath', 'stays tucked in',
  'squares to the camera', 'eases back again', 'tips down',
  'comes up slowly', 'holds a stubborn set', 'turns a touch to one side',
  'is held quite still', 'presses forward', 'swings back',
  'settles level', 'rises with the breath', 'stays low and easy'
];
const GAZES_V103 = [
  'hold steady and level', 'drift aside', 'rest quietly',
  'slide to the bright side', 'settle past the frame', 'stay low and calm',
  'narrow a fraction', 'fix the distance', 'wander a little',
  'lower beneath the lashes', 'cut aside and return', 'stay steady and cold',
  'rest downward', 'lift above the lens', 'follow a slow line',
  'stay unreadable', 'turn aside', 'settle low',
  'travel downward', 'meet the viewer squarely', 'drop and return',
  'hold level and far', 'move slowly', 'rest where the light lands',
  'flick aside', 'stay wide and open', 'fix the middle distance',
  'settle on the lens', 'drift down and aside', 'hold level and quiet'
];
const PLACEMENTS_V103 = [
  'at her near hip', 'past her shoulder line', 'a half step behind', 'inside her reach',
  'by her far heel', 'off the centre line', 'at the frame edge', 'between her and the lamp'
];
const SPACES_V103 = [
  'the top stays open and quiet', 'empty air holds the upper third', 'the back reads soft and flat',
  'a clear margin sits overhead', 'the far depth drops away', 'the top reads open and airy',
  'the backdrop keeps its distance', 'the headroom breathes', 'the upper band stays empty',
  'air opens above her', 'the frame leaves room overhead', 'the distance reads light and open',
  'the edges go quiet', 'depth thins out behind her', 'the top register stays plain',
  'the background stays undisturbed'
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
  if ((outfit.batch ?? 1) !== 2) continue;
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
  const variants = shot === 'full' ? [
    `${distance}, ${angle.phrase}, ${lensText}; the frame opens on ${top} and closes at ${bottom}, ${plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${top} sits at the top of the frame and ${bottom} at the bottom, with ${plane} giving the lens its height.`,
    `${distance}, ${angle.phrase}, ${lensText}, framing from ${top} to ${bottom}; ${plane} fixes the camera height.`
  ] : [
    `${distance}, ${angle.phrase}, ${lensText}; the frame opens on ${top} and closes at ${bottom}, ${plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${top} sits at the top of the frame and ${bottom} at the bottom, with ${plane} giving the lens its height.`,
    `${distance}, ${angle.phrase}, ${lensText}, framing from ${top} to ${bottom}; ${plane} fixes the camera height.`
  ];
  return { text: take(variants, salt >>> 23), shot };
}

function expressionSentence(task, index, attempt) {
  const salt = hashOf(`expr|${index}|${attempt}`);
  const mouthIndex = (index * 7 + attempt) % MOUTHS_V103.length;
  if (task.usedMouths.has(mouthIndex)) return null;
  const mouth = MOUTHS_V103[mouthIndex];
  const chin = take(CHINS_V103, index * 5 + Math.floor(attempt / 30) * 7);
  const gaze = take(GAZES_V103, index * 7 + Math.floor(attempt / 900) * 11);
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
  const placement = take(PLACEMENTS_V103, salt);
  const space = take(SPACES_V103, salt >>> 7);
  const variants = [
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}, ${scene.detail} ${placement}. ${capFirst(space)}.`,
    `${capFirst(scene.setting)}. ${capFirst(scene.detail)}, ${placement}; ${space}.`
  ];
  return take(variants, salt >>> 13);
}

function lightingSentence(task, index, attempt) {
  const scene = task.outfit.looks[index];
  const accent = task.accentFor(index);
  const salt = hashOf(`lit|${task.outfit.prefix}|${index}|${attempt}`);
  const variants = [
    `${capFirst(scene.light)}, and ${scene.reflect}. The light catches ${accent}. ${LOCK}`,
    `${capFirst(scene.light)}. ${capFirst(scene.reflect)}. The brightest edge falls on ${accent}. ${LOCK}`,
    `${capFirst(scene.light)}, while ${scene.reflect}. The highlight rests on ${accent}. ${LOCK}`
  ];
  return take(variants, salt >>> 5);
}

// 카드마다 빛을 받는 소품 하나 — 그 캐릭터가 어떤 복장에서도 늘 지니는 시그니처.
const ACCENTS = {
  yelan: ['the die', 'her die', 'the dice', 'her charm'],
  xianyun: ['the feather', 'her feather', 'the pin', 'her pin'],
  'ruan-mei': ['the pin', 'her pin', 'the ornament', 'her plum'],
  jingliu: ['the clasp', 'her clasp', 'the crescent', 'her pin'],
  'tsukishiro-yanagi': ['her glasses', 'the frames', 'her frames', 'the lenses'],
  zani: ['the key', 'her key', 'the earring', 'her earring']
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
  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${task.outfit.tag}, ${task.outfit.series}, ${SPEC}`,
    camera.text,
    `${dnaSentence(task.look)} ${guardSentence(task.look)}`,
    `${capFirst(scene.outfit)} ${capFirst(scene.pose)}`,
    expression.text,
    settingSentence(task, index, attempt),
    lightingSentence(task, index, attempt),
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
  const id = `KA-V103-${task.outfit.prefix}${battle ? 'B' : 'O'}${String(number).padStart(2, '0')}`;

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
    mouthIndex: expression.mouthIndex
  };
}

// ── 생성 ─────────────────────────────────────────────────────────────────────
const failures = [];
for (const task of tasks) {
  task.originalSeen = 0;
  task.battleSeen = 0;
  task.usedMouths = new Set();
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
  throw new Error(`v103 장면 조립 실패 ${failures.length}건 — 데이터 문장을 고쳐야 한다`);
}

// ── 파일 쓰기 ────────────────────────────────────────────────────────────────
// PR #99 교차검수 P2-2: 전투 포즈 문장이 목적어 없이 끝나는 카드 1장(`KA-V103-YANAGIB07` —
// `She sets the shaft across the doorway and holds.`). 사전(`original-outfits.mjs`)의 포즈를 직접
// 고치면 뒤 카드의 중복 회피 결과가 바뀌므로, 조립이 끝난 뒤 출력 단계에서 목적어만 붙여 완결한다.
const POSE_REPAIRS = [[/\band holds\./g, 'and holds it there.']];
for (const task of tasks) {
  for (const card of task.cards) {
    for (const [pattern, fixed] of POSE_REPAIRS) card.body = card.body.replace(pattern, fixed);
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
const file = `// 카라 애니메(v103) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v103.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 2배치(신규 6명) — 캐릭터 6명 × 24장 = ${total}장.
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 2에서만 뽑는다.
// 카드 본문은 빈 줄(\\n\\n) 8블록이다.

const ANIME_V103_WORKS = [
${blocksOf(ordered)}
];
`;
writeFileSync(new URL('src/prompts-anime-v103.js', root), file);

console.log(JSON.stringify({ cards: total, works: ordered.length, report }, null, 2));
