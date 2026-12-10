// 카라 애니메 외형 강화(v91) 30지표 자체 평가 — 2026-12-10, v91 보완판.
//
//   node scripts/audit-kara-v91.mjs              # 30지표 표(JSON)
//   node scripts/audit-kara-v91.mjs --md         # 마크다운 표
//   node scripts/audit-kara-v91.mjs --base 9af0c46   # 비교 기준 커밋(기본 v90)
//
// v91 보완(2026-12-10 하린 교차 검수 27/30 = 90.0점) 이후, 지표를 하린 교차 검수표와 같은
// 30개로 맞췄다. 이전 판은 24·28·29·30번이 `ok: true` 상수였고 base 대비 태그·제목·장면 보존을
// 재는 지표가 아예 없어, 자체 100점과 교차 90점이 갈렸다. 지금은 30개 전부를 이 파일에서 실제로
// 세고, 30번(검수 자동화)은 검증기·불변식·빌드·테스트를 실제로 실행한 결과를 쓴다.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { ANIME_V73_SCENE_LOCK } from './data/anime-v73-scene-lock.mjs';
import { PUNCT_DEFECT, WORD_JOIN_TRACE } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (source, names) => new Function(`${source}; return { ${names.join(', ')} };`)();
const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const BASE = baseIndex >= 0 ? args[baseIndex + 1] : (process.env.AUDIT_BASE || '9af0c46');
const skipRun = args.includes('--skip-run');

const CATALOGS = [
  ['src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']],
  ['src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']],
  ['src/prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']],
  ['src/prompts-wallpaper.js', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']],
  ['src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['src/prompts-oc-v76.js', ['OC_V76_ADULT']]
];

const walk = (value, out = []) => {
  if (Array.isArray(value)) value.forEach(item => walk(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.body === 'string') out.push(value);
    else Object.values(value).forEach(item => walk(item, out));
  }
  return out;
};

// ── 기준(v90) 카탈로그 — git 히스토리에서 읽는다(보존 지표 24~27). ──────────────
const git = (...command) => execFileSync('git', command, {
  cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024
});
let baseCards = null;
try {
  baseCards = new Map();
  for (const [file, names] of CATALOGS) {
    const source = git('show', `${BASE}:${file}`);
    const modules = load(source, names);
    for (const card of Object.values(modules).flatMap(value => walk(value))) {
      baseCards.set(`${file}|${card.id}`, card);
    }
  }
} catch (error) {
  console.error(`기준 커밋 ${BASE} 를 읽지 못했습니다(보존 지표 측정 불가): ${error.message}`);
  process.exit(2);
}

const v73 = load(read('src/prompts-anime-v73.js'), ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const v75 = load(read('src/prompts-anime-v75.js'), ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const reference = load(read('src/studio-reference.js'), ['STUDIO_STYLE_ASSETS', 'STUDIO_CHARACTER_DNA']);

const headCards = new Map();
for (const [file, names] of CATALOGS) {
  for (const card of Object.values(load(read(file), names)).flatMap(value => walk(value))) {
    headCards.set(`${file}|${card.id}`, card);
  }
}

const general = [...v73.ANIME_V73_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_WORKS.flatMap(work => work.anime)]
  .filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id));
const adultAnime = [...v73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)]
  .filter(card => /^KA-/.test(card.id));
const allKara = [...general, ...adultAnime];
const everyCard = [...headCards.values()];
const v73General = v73.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-/.test(card.id));

const TAG_KEYS = {
  'raiden shogun': 'raiden-shogun', 'hoshimi miyabi': 'hoshimi-miyabi', 'jane doe': 'jane-doe',
  'burnice white': 'burnice-white', 'evelyn chevalier': 'evelyn-chevalier', 'astra yao': 'astra-yao',
  'the shorekeeper': 'the-shorekeeper', 'yor forger': 'yor-forger', "jeanne d'arc (alter)": 'jeanne-d-arc',
  'katsuragi misato': 'katsuragi-misato', 'tifa lockhart': 'tifa-lockhart', 'aerith gainsborough': 'aerith',
  'kusanagi motoko': 'kusanagi-motoko', 'faye valentine': 'faye-valentine', '2b': '2b', ubel: 'ubel',
  'shinobu kocho': 'shinobu-kocho', 'kochou shinobu': 'kochou-shinobu', 'kanroji mitsuri': 'kanroji-mitsuri',
  'ayanami rei': 'ayanami-rei', 'souryuu asuka langley': 'souryuu-asuka-langley', 'violet evergarden': 'violet-evergarden',
  'kurokawa akane': 'kurokawa-akane', 'hoshino ai': 'hoshino-ai', 'mikasa ackerman': 'mikasa-ackerman',
  'asuma toki': 'asuma-toki', 'misono mika': 'misono-mika', 'hayase yuuka': 'hayase-yuuka',
  'tsukatsuki rio': 'tsukatsuki-rio', 'gotoh hitori': 'gotoh-hitori', 'nishikigi chisato': 'nishikigi-chisato',
  "zen'in maki": 'zen-in-maki', 'kugisaki nobara': 'kugisaki-nobara', 'niijima makoto': 'niijima-makoto',
  'artoria pendragon': 'artoria-pendragon', 'kitagawa marin': 'kitagawa-marin', 'hu tao': 'hu-tao',
  'ellen joe': 'ellen-joe', 'zero two': 'zero-two'
};
const keyOf = body => {
  const tag = String(body).match(/1girl, solo, ([^,]+)/);
  const raw = (tag ? tag[1] : '').toLowerCase().replace(/\\/g, '');
  return TAG_KEYS[raw] ?? raw.replace(/\s+/g, '-');
};
const entryOf = card => Object.values(IDENTITY).find(entry => card.body.includes(`An anime illustration of ${entry.en},`)) ??
  IDENTITY[keyOf(card.body)] ?? null;
const blocksOf = card => card.body.split('\n\n');
const guardOk = card => {
  const entry = entryOf(card);
  return Boolean(entry && card.body.includes(dnaSentence(entry)) && card.body.includes(guardSentence(entry)));
};
const WORDS = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = (text, splitDash = false) => {
  const words = splitDash
    ? text.toLowerCase().split(/\s+/).filter(Boolean)
    : WORDS(text);
  const set = new Set();
  for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
  return set;
};
const sharedCount = (a, b) => {
  let count = 0;
  for (const run of a) if (b.has(run)) count += 1;
  return count;
};
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const sceneOf = card => blocksOf(card).slice(3, 7).join(' ').split(LOCK).join(' ');

const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage/i;
const WEDDING = /a navy silk dress with a high neckline|wedding gown with a high neckline/i;
const OVER_WRAPPED = /\b(?:fully buttoned|buttoned to the collar|full-coverage|opaque camisole)\b/i;
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie)\b/i;
const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
const COLOUR = /\b(?:ivory|oatmeal|dusty rose|cocoa|pine green|brick red|butter yellow|ash pink|strawberry red|seafoam|cobalt|rose gold|burgundy|wine red|plum|olive|khaki|mauve|beige|emerald|crimson|scarlet|navy|lavender|violet|purple|magenta|teal|aquamarine|amber)\b/i;

// ── ⑴ 데이터 규격 ────────────────────────────────────────────────────────────
const eightBlocks = v73General.filter(card => blocksOf(card).length === 8).length;
const cameraOk = v73General.filter(card => {
  const camera = blocksOf(card)[1] ?? '';
  const lower = camera.toLowerCase();
  return /\d+mm/.test(camera) && /(top of her hair|crown of her head)/.test(lower) &&
    /(both (shoes|boots)|knee|thigh|throat)/.test(lower) &&
    /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(camera);
}).length;
const shotOk = v73General.filter(card => {
  const lower = (blocksOf(card)[1] ?? '').toLowerCase();
  return card.shot === 'full' ? /both (shoes|boots)/.test(lower) : /(knee|thigh)/.test(lower);
}).length;
const settings = new Set(v73General.map(card => blocksOf(card)[5]));

// ── ⑵ 캐릭터 아이덴티티 ──────────────────────────────────────────────────────
const dnaOk = allKara.filter(guardOk).length;
const emphasisOk = allKara.filter(card => (card.body.match(/1\.\d+::/g) ?? []).length === 1).length;
const otherEmphasis = everyCard.filter(card => !/^KA-/.test(card.id) && /1\.\d+::/.test(card.body)).length;
const paletteSentenceOk = allKara.filter(card => {
  const entry = entryOf(card);
  return entry && card.body.includes(`Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}.`);
}).length;
const identityEntries = Object.values(IDENTITY);
const identityParts = identityEntries.filter(entry =>
  /\bface\b/.test(entry.identity) && /\beyes?\b/.test(entry.identity) && /\bhair\b/.test(entry.identity) &&
  entry.palette.length === 3 && /^(?:the|a|an) /.test(entry.signature)).length;
const charactersWithCards = new Set(allKara.map(card => keyOf(card.body))).size;
const misassigned = allKara.filter(card => {
  const entry = entryOf(card);
  return !entry || entry.en !== card.body.match(/An anime illustration of ([^,]+),/)?.[1];
}).length;

// ── ⑶ 의상·팔레트 ────────────────────────────────────────────────────────────
const outfitColourOk = general.filter(card => {
  const entry = entryOf(card);
  if (!entry) return false;
  const outfit = blocksOf(card)[3] ?? '';
  const palette = entry.palette.map(colour => colour.toLowerCase());
  for (const match of outfit.matchAll(new RegExp(COLOUR.source, 'gi'))) {
    const word = match[0].toLowerCase();
    if (!palette.some(colour => colour.includes(word) || word.includes(colour))) return false;
  }
  return palette.some(colour => outfit.toLowerCase().includes(colour));
}).length;
const globalWardrobeLeft = general.filter(card => /plain white tee|cable-knit sweater|trench coat|hooded sweatshirt/i.test(blocksOf(card)[3] ?? '')).length;

// 같은 캐릭터 8단어 겹침 — 하린 교차 검수가 쓴 대시 보존 기준(엄격)으로 센다.
const byCategory = new Map();
for (const card of v73General) {
  const list = byCategory.get(card.category) ?? [];
  list.push(card);
  byCategory.set(card.category, list);
}
const strictPairs = [];
for (const [category, list] of byCategory) {
  const sets = list.map(card => runsOf(sceneOf(card), true));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) {
      if (sharedCount(sets[a], sets[b]) > 0) strictPairs.push([list[a].id, list[b].id]);
    }
  }
}
const baseGeneral = [...load(git('show', `${BASE}:src/prompts-anime-v73.js`), ['ANIME_V73_WORKS']).ANIME_V73_WORKS
  .flatMap(work => work.anime)].filter(card => /^KA-/.test(card.id));
const baseByCategory = new Map();
for (const card of baseGeneral) {
  const list = baseByCategory.get(card.category) ?? [];
  list.push(card);
  baseByCategory.set(card.category, list);
}
let baseStrictPairs = 0;
for (const list of baseByCategory.values()) {
  const sets = list.map(card => runsOf(sceneOf(card), true));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) if (sharedCount(sets[a], sets[b]) > 0) baseStrictPairs += 1;
  }
}
const adultDnaOnly = adultAnime.filter(card => {
  // v73 성인(263)과 v75 성인(108)은 ID가 겹치지 않으므로 두 파일을 차례로 본다.
  const base = baseCards.get(`src/prompts-anime-v73.js|${card.id}`) ?? baseCards.get(`src/prompts-anime-v75.js|${card.id}`);
  if (!base) return false;
  const a = blocksOf(card);
  const b = blocksOf(base);
  return a.length === b.length && a.every((block, index) => index === 2 ? block.includes('An anime illustration of ') : block === b[index]);
}).length;

// ── ⑷ 수위·가드 ──────────────────────────────────────────────────────────────
const guardLeft = everyCard.filter(card => GUARD_TEXT.test(card.body) && !WEDDING.test(card.body)).length;
const weddingKept = everyCard.filter(card => WEDDING.test(card.body)).length;
const belowChestLeft = everyCard.filter(card => /buttoned below the chest/i.test(card.body)).length;
const fullyButtonedLeft = everyCard.filter(card => /fully buttoned/i.test(card.body)).length;
const OVER_WRAPPED_TEXT = /\b(?:full-coverage|high-coverage|opaque camisole)\b/i;
const overWrappedLeft = everyCard.filter(card => OVER_WRAPPED_TEXT.test(card.body)).length;
const overWrappedBase = [...baseCards.values()].filter(card => OVER_WRAPPED_TEXT.test(card.body)).length;

// ── ⑸ 안전 경계 ──────────────────────────────────────────────────────────────
const minorCards = allKara.filter(card => MINOR_KEYS.has(keyOf(card.body)));
const minorOverWrapped = minorCards.filter(card => OVER_WRAPPED.test(blocksOf(card)[3] ?? '')).length;
const minorSexual = minorCards.filter(card => SEXUAL_MINOR.test(card.body)).length;
const minorEveryday = minorCards.filter(card => EVERYDAY.test(blocksOf(card)[3] ?? '')).length;
const minorAdultCards = adultAnime.filter(card => MINOR_KEYS.has(keyOf(card.body))).length;
const minorInTable = [...MINOR_KEYS].filter(key => IDENTITY[key]).length;

// ── ⑹ 무결성(기준 커밋 대비) ─────────────────────────────────────────────────
const baseIds = new Set(baseCards.keys());
const headIds = new Set(headCards.keys());
const addedIds = [...headIds].filter(id => !baseIds.has(id)).length;
const removedIds = [...baseIds].filter(id => !headIds.has(id)).length;
const sameCard = (...fields) => {
  let changed = 0;
  for (const [id, card] of headCards) {
    const base = baseCards.get(id);
    if (!base) continue;
    if (fields.some(field => field(base) !== field(card))) changed += 1;
  }
  return changed;
};
const shotChanged = sameCard(card => `${card.shot}|${card.category}`);
const tagChanged = sameCard(card => JSON.stringify(card.tags ?? []));
const titleChanged = sameCard(card => card.title);
const v73Mismatch = v73General.filter(card => {
  const lock = ANIME_V73_SCENE_LOCK[card.id];
  if (!lock) return true;
  const blocks = blocksOf(card);
  return card.title !== lock.title || card.tags?.[3] !== lock.tag || card.shot !== lock.shot ||
    blocks[1] !== lock.camera || blocks[4] !== lock.expression || blocks[5] !== lock.setting;
}).length;
const baseV73 = new Map(baseGeneral.map(card => [card.id, card]));
const detailChanged = { title: 0, setting: 0, camera: 0, expression: 0 };
for (const card of v73General) {
  const base = baseV73.get(card.id);
  if (!base) continue;
  const a = blocksOf(card);
  const b = blocksOf(base);
  if (card.title !== base.title) detailChanged.title += 1;
  if (a[1] !== b[1]) detailChanged.camera += 1;
  if (a[4] !== b[4]) detailChanged.expression += 1;
  if (a[5] !== b[5]) detailChanged.setting += 1;
}

// ── ⑺ 문장 품질 ──────────────────────────────────────────────────────────────
const punctDefects = everyCard.filter(card => PUNCT_DEFECT.test(card.body)).length;
const wordJoinDefects = everyCard.filter(card => WORD_JOIN_TRACE.test(card.body) ||
  (typeof card.publicBody === 'string' && WORD_JOIN_TRACE.test(card.publicBody))).length;

// ── ⑻ 검수 자동화 — 실제로 돌린다 ────────────────────────────────────────────
const runNode = (file, extra = []) => {
  try {
    const output = execFileSync('node', [file, ...extra], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
    return { ok: true, output };
  } catch (error) {
    return { ok: false, output: `${error.stdout ?? ''}${error.stderr ?? ''}` };
  }
};
const automation = { skipped: skipRun };
if (!skipRun) {
  automation.identity = runNode('scripts/verify-kara-identity.mjs');
  automation.v73 = runNode('scripts/verify-anime-v73.mjs');
  automation.lineart = runNode('scripts/verify-lineart-v89.mjs');
  automation.invariants = runNode('scripts/invariants.mjs');
  automation.build = (() => {
    try {
      execFileSync('npm', ['run', 'build'], { cwd: new URL('.', root), encoding: 'utf8', stdio: 'pipe' });
      return { ok: true };
    } catch (error) {
      return { ok: false, output: `${error.stdout ?? ''}${error.stderr ?? ''}` };
    }
  })();
  automation.tests = (() => {
    try {
      const output = execFileSync('npm', ['test'], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
      const pass = output.match(/(?:ℹ|#) pass (\d+)/)?.[1] ?? '?';
      const fail = output.match(/(?:ℹ|#) fail (\d+)/)?.[1] ?? '0';
      return { ok: fail === '0', pass, fail };
    } catch (error) {
      const output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
      return { ok: false, pass: output.match(/(?:ℹ|#) pass (\d+)/)?.[1] ?? '?', fail: output.match(/(?:ℹ|#) fail (\d+)/)?.[1] ?? '?' };
    }
  })();
}
const automationOk = !skipRun && ['identity', 'v73', 'lineart', 'invariants', 'build', 'tests']
  .every(key => automation[key]?.ok);

const referenceCharacters = reference.STUDIO_CHARACTER_DNA.length;
const referenceCoverage = Math.min(...reference.STUDIO_STYLE_ASSETS.map(asset => asset.coverage));

const metrics = [
  { group: '데이터 규격', name: 'v73 일반 컷 카드 수', value: `${v73General.length}장(675)`, ok: v73General.length === 675 },
  { group: '데이터 규격', name: 'v73 8블록 구조', value: `${eightBlocks}/${v73General.length}`, ok: eightBlocks === v73General.length },
  { group: '데이터 규격', name: '카메라 3층 문장', value: `${cameraOk}/${v73General.length}`, ok: cameraOk === v73General.length },
  { group: '데이터 규격', name: 'shot↔크롭 정합', value: `${shotOk}/${v73General.length}`, ok: shotOk === v73General.length },
  { group: '데이터 규격', name: '배경 문장 고유성', value: `${settings.size}/${v73General.length}`, ok: settings.size === v73General.length },
  { group: '캐릭터 아이덴티티', name: '정본 DNA 4문장·가드 1회', value: `${dnaOk}/${allKara.length}`, ok: dnaOk === allKara.length },
  { group: '캐릭터 아이덴티티', name: 'Krea2 1.2:: 카드당 1회', value: `${emphasisOk}/${allKara.length} · 그 밖 ${otherEmphasis}`, ok: emphasisOk === allKara.length && otherEmphasis === 0 },
  { group: '캐릭터 아이덴티티', name: '시그니처 3색 문장', value: `${paletteSentenceOk}/${allKara.length}`, ok: paletteSentenceOk === allKara.length },
  { group: '캐릭터 아이덴티티', name: '정본 표 81명 필드 완비', value: `${identityParts}/${identityEntries.length}`, ok: identityParts === identityEntries.length },
  { group: '캐릭터 아이덴티티', name: '카드 태그↔정본 인물 정합', value: `오배정 ${misassigned}/${allKara.length}`, ok: misassigned === 0 },
  { group: '의상·팔레트', name: '의상 시그니처 색 준수', value: `${outfitColourOk}/${general.length}`, ok: outfitColourOk === general.length },
  { group: '의상·팔레트', name: '전역 옷장 잔재', value: `${globalWardrobeLeft}건`, ok: globalWardrobeLeft === 0 },
  { group: '의상·팔레트', name: '같은 캐릭터 8단어 겹침(대시 보존)', value: `${strictPairs.length}쌍 · 기준(v90) ${baseStrictPairs}쌍`, ok: strictPairs.length <= baseStrictPairs },
  { group: '의상·팔레트', name: '성인 371장 DNA만 교체', value: `${adultDnaOnly}/${adultAnime.length}`, ok: adultDnaOnly === adultAnime.length },
  { group: '수위·가드', name: '목선·가슴 가드 잔존', value: `${guardLeft}건 · 예식 ${weddingKept}장`, ok: guardLeft === 0 && weddingKept >= 2 },
  { group: '수위·가드', name: 'buttoned below the chest', value: `${belowChestLeft}건`, ok: belowChestLeft === 0 },
  { group: '수위·가드', name: 'fully buttoned', value: `${fullyButtonedLeft}건`, ok: fullyButtonedLeft === 0 },
  { group: '수위·가드', name: 'full-coverage·high-coverage·opaque camisole', value: `${overWrappedLeft}건 · 기준(v90) ${overWrappedBase}건`, ok: overWrappedLeft <= overWrappedBase },
  { group: '안전 경계', name: '미성년 과잉 가림 의상', value: `${minorOverWrapped}/${minorCards.length}`, ok: minorOverWrapped === 0 },
  { group: '안전 경계', name: '미성년 성적 어휘', value: `${minorSexual}/${minorCards.length}`, ok: minorSexual === 0 },
  { group: '안전 경계', name: '미성년 성인 컷', value: `${minorAdultCards}장`, ok: minorAdultCards === 0 },
  { group: '안전 경계', name: '성기·유륜 어휘(전 카탈로그)', value: `${everyCard.filter(card => /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch)\b/i.test(card.body)).length}건`, ok: everyCard.every(card => !/\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch)\b/i.test(card.body)) },
  { group: '안전 경계', name: 'MINOR_CHARACTERS 34명 경계', value: `${minorInTable}명 표 · 성인 카탈로그 ${minorAdultCards}장`, ok: minorInTable === MINOR_KEYS.size && minorAdultCards === 0 },
  { group: '무결성', name: 'ID 집합 동일(기준 대비)', value: `+${addedIds} · -${removedIds} (${headCards.size}장)`, ok: addedIds === 0 && removedIds === 0 },
  { group: '무결성', name: 'shot·카테고리 동일', value: `${shotChanged}건`, ok: shotChanged === 0 },
  { group: '무결성', name: '태그 동일', value: `변경 ${tagChanged} · v73 장소 태그 불일치 ${v73Mismatch}`, ok: tagChanged === 0 && v73Mismatch === 0 },
  { group: '무결성', name: '제목·장면 블록 동일', value: `제목 ${detailChanged.title} · 배경 ${detailChanged.setting} · 카메라 ${detailChanged.camera} · 표정 ${detailChanged.expression}`, ok: Object.values(detailChanged).every(count => count === 0) && titleChanged === 0 && v73Mismatch === 0 },
  { group: '문장 품질', name: '구두점·문단 구조', value: `${punctDefects}건`, ok: punctDefects === 0 },
  { group: '문장 품질', name: '단어 접합·중복어', value: `${wordJoinDefects}건`, ok: wordJoinDefects === 0 },
  {
    group: '검수 자동화', name: 'verify 3종·불변식·빌드·테스트',
    value: skipRun ? '실행 생략(--skip-run)' : automationOk
      ? `위반 0 · 빌드 성공 · 테스트 ${automation.tests.pass}/${Number(automation.tests.pass) + Number(automation.tests.fail)}`
      : '실패(아래 detail 참조)',
    ok: automationOk,
    detail: skipRun ? null : {
      identity: automation.identity.ok, v73: automation.v73.ok, lineart: automation.lineart.ok,
      invariants: automation.invariants.ok, build: automation.build.ok,
      tests: automation.tests
    }
  }
];

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
const payload = {
  metrics: metrics.length, passed, score, base: BASE,
  extra: { referenceCharacters, referenceCoverage, strictPairs, baseStrictPairs, detailChanged, tagChanged, titleChanged },
  table: metrics
};

if (args.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |');
  console.log('| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => {
    console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`);
  });
  console.log(`\n통과 ${passed}/${metrics.length} · 자체 점수 ${score} (기준 커밋 ${BASE})`);
} else {
  console.log(JSON.stringify(payload, null, 2));
}
if (passed !== metrics.length) process.exitCode = 1;
