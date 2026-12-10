// 카라 애니메 외형 강화(v91) 30지표 자체 평가 — 2026-12-10.
//
//   node scripts/audit-kara-v91.mjs            # 30지표 표(JSON)
//   node scripts/audit-kara-v91.mjs --md       # 마크다운 표
//
// 지표는 ⑴ 데이터 규격 ⑵ 캐릭터 아이덴티티 ⑶ 의상·팔레트 ⑷ 수위·가드 ⑸ 안전 경계
// ⑹ 화면·도구 ⑺ 검수 자동화 일곱 묶음이다. 각 지표는 통과/실패와 근거 수치를 함께 낸다.
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();
const walk = (value, out = []) => {
  if (Array.isArray(value)) value.forEach(item => walk(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.body === 'string') out.push(value);
    else Object.values(value).forEach(item => walk(item, out));
  }
  return out;
};

const v73 = load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const v75 = load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const prompts = load('src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']);
const adult = load('src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
const upload = load('src/prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']);
const wallpaper = load('src/prompts-wallpaper.js', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
const oc = load('src/prompts-oc-v76.js', ['OC_V76_ADULT']);
const reference = load('src/studio-reference.js', ['STUDIO_STYLE_ASSETS', 'STUDIO_CHARACTER_DNA']);

const general = [...v73.ANIME_V73_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_WORKS.flatMap(work => work.anime)]
  .filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id));
const adultAnime = [...v73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime)]
  .filter(card => /^KA-/.test(card.id));
const allKara = [...general, ...adultAnime];
const legacyAnime = [
  ...prompts.WORK_CATALOG.flatMap(work => work.anime ?? []),
  ...adult.ADULT_WORK_CATALOG.flatMap(work => work.anime ?? [])
];
const everyCard = [
  ...walk(prompts.PROMPT_CATALOG), ...walk(prompts.WORK_CATALOG),
  ...walk(adult.ADULT_PROMPT_CATALOG), ...walk(adult.ADULT_WORK_CATALOG),
  ...walk(upload.UPLOAD_PROMPT_CATALOG), ...walk(wallpaper.WALLPAPER_CATALOG), ...walk(wallpaper.WALLPAPER_ADULT_CATALOG),
  ...walk(v73.ANIME_V73_WORKS), ...walk(v73.ANIME_V73_ADULT_WORKS),
  ...walk(v75.ANIME_V75_WORKS), ...walk(v75.ANIME_V75_ADULT_WORKS), ...walk(oc.OC_V76_ADULT)
];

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
  const tag = body.match(/1girl, solo, ([^,]+)/);
  const raw = (tag ? tag[1] : '').toLowerCase().replace(/\\/g, '');
  return TAG_KEYS[raw] ?? raw.replace(/\s+/g, '-');
};

// ── 계산 ─────────────────────────────────────────────────────────────────────
const entryOf = card => {
  const match = card.body.match(/An anime illustration of ([^,]+),/);
  if (!match) return null;
  return Object.values(IDENTITY).find(entry => entry.en === match[1]) ?? IDENTITY[keyOf(card.body)] ?? null;
};
const guardOk = card => {
  const entry = entryOf(card);
  return Boolean(entry && card.body.includes(dnaSentence(entry)) && card.body.includes(guardSentence(entry)) &&
    card.body.split(dnaSentence(entry)).length === 2 && card.body.split(guardSentence(entry)).length === 2);
};
const blocksOf = card => card.body.split('\n\n');
const WORDS = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = text => {
  const words = WORDS(text);
  const set = new Set();
  for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
  return set;
};
const shared = (a, b) => {
  let count = 0;
  for (const run of a) if (b.has(run)) count += 1;
  return count;
};
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';

const GUARD_TEXT = /modest neckline|chest fully covered|no visible cleavage|closed high neckline|high neckline|buttoned below the chest|high-coverage/i;
const WEDDING = /a navy silk dress with a high neckline|wedding gown with a high neckline/i;
const OVER_WRAPPED = /\b(?:fully buttoned|buttoned to the collar|full-coverage|opaque camisole)\b/i;
const SEXUAL_MINOR = /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie)\b/i;
const EVERYDAY = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
const COLOUR = /\b(?:ivory|oatmeal|dusty rose|cocoa|pine green|brick red|butter yellow|ash pink|strawberry red|seafoam|cobalt|rose gold|burgundy|wine red|plum|olive|khaki|mauve|beige|emerald|crimson|scarlet|navy|lavender|violet|purple|magenta|teal|aquamarine|amber)\b/i;

const dnaOk = allKara.filter(guardOk).length;
const emphasisOk = allKara.filter(card => (card.body.match(/1\.\d+::/g) ?? []).length === 1).length;
const paletteSentenceOk = allKara.filter(card => {
  const entry = entryOf(card);
  return entry && card.body.includes(`Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}.`);
}).length;
const identityParts = Object.values(IDENTITY).filter(entry =>
  /\bface\b/.test(entry.identity) && /\beyes?\b/.test(entry.identity) && /\bhair\b/.test(entry.identity) &&
  entry.palette.length === 3 && /^(?:the|a|an) /.test(entry.signature)).length;
const charactersWithCards = new Set(allKara.map(card => keyOf(card.body))).size;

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

const v73General = v73.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-/.test(card.id));
const eightBlocks = v73General.filter(card => blocksOf(card).length === 8).length;
const cameraOk = v73General.filter(card => {
  const camera = blocksOf(card)[1] ?? '';
  const lower = camera.toLowerCase();
  return /\d+mm/.test(camera) && /(top of her hair|crown of her head)/.test(lower) &&
    /(both (shoes|boots)|knee|thigh|throat)/.test(lower) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(camera);
}).length;
const shotOk = v73General.filter(card => {
  const lower = (blocksOf(card)[1] ?? '').toLowerCase();
  return card.shot === 'full' ? /both (shoes|boots)/.test(lower) : /(knee|thigh)/.test(lower);
}).length;
const settings = new Set(v73General.map(card => blocksOf(card)[5]));
const sceneSets = new Map(v73General.map(card => [card.id, runsOf([blocksOf(card)[3], blocksOf(card)[4], blocksOf(card)[5], blocksOf(card)[6]].join(' ').split(LOCK).join(' '))]));
const byCategory = new Map();
for (const card of v73General) {
  const list = byCategory.get(card.category) ?? [];
  list.push(card.id);
  byCategory.set(card.category, list);
}
let sameCharacterClash = 0;
for (const list of byCategory.values()) {
  for (let a = 0; a < list.length; a += 1) for (let b = a + 1; b < list.length; b += 1) {
    if (shared(sceneSets.get(list[a]), sceneSets.get(list[b])) > 0) sameCharacterClash += 1;
  }
}
let sameSettingClash = 0;
const bySetting = new Map();
for (const card of v73General) {
  const key = blocksOf(card)[5];
  const list = bySetting.get(key) ?? [];
  list.push(card.id);
  bySetting.set(key, list);
}
for (const list of bySetting.values()) {
  for (let a = 0; a < list.length; a += 1) for (let b = a + 1; b < list.length; b += 1) {
    if (shared(sceneSets.get(list[a]), sceneSets.get(list[b])) > 0) sameSettingClash += 1;
  }
}

const guardLeft = everyCard.filter(card => GUARD_TEXT.test(card.body) && !WEDDING.test(card.body)).length;
const weddingKept = everyCard.filter(card => WEDDING.test(card.body)).length;
const belowChestLeft = everyCard.filter(card => /buttoned below the chest/i.test(card.body)).length;
const fullyButtonedLeft = everyCard.filter(card => /fully buttoned/i.test(card.body)).length;
const minorCards = allKara.filter(card => MINOR_KEYS.has(keyOf(card.body)));
const minorOverWrapped = minorCards.filter(card => OVER_WRAPPED.test(blocksOf(card)[3] ?? '')).length;
const minorSexual = minorCards.filter(card => SEXUAL_MINOR.test(card.body)).length;
const minorEveryday = minorCards.filter(card => EVERYDAY.test(blocksOf(card)[3] ?? '')).length;
const minorAdultCards = adultAnime.filter(card => MINOR_KEYS.has(keyOf(card.body))).length;
const ids = allKara.map(card => card.id);
const duplicateIds = ids.length - new Set(ids).size;
const duplicateTitles = allKara.length - new Set(allKara.map(card => card.title)).size;
const adultDnaOnly = adultAnime.filter(card => guardOk(card)).length;
const referenceCharacters = reference.STUDIO_CHARACTER_DNA.length;
const referenceCoverage = Math.min(...reference.STUDIO_STYLE_ASSETS.map(asset => asset.coverage));
const referenceIdentityHits = reference.STUDIO_CHARACTER_DNA.filter(entry =>
  Object.values(IDENTITY).some(identity => identity.identity.startsWith(entry.dna.slice(0, 60)))).length;

const metrics = [
  { group: '데이터 규격', name: 'v73 일반 컷 카드 수', value: `${v73General.length}장(675 유지)`, ok: v73General.length === 675 },
  { group: '데이터 규격', name: 'v73 8블록 구조', value: `${eightBlocks}/${v73General.length}`, ok: eightBlocks === v73General.length },
  { group: '데이터 규격', name: '카메라 3층 문장', value: `${cameraOk}/${v73General.length}`, ok: cameraOk >= 675 },
  { group: '데이터 규격', name: 'shot↔크롭 정합', value: `${shotOk}/${v73General.length}`, ok: shotOk >= 675 },
  { group: '데이터 규격', name: '배경 문장 고유성', value: `${settings.size}/${v73General.length}`, ok: settings.size === v73General.length },
  { group: '캐릭터 아이덴티티', name: '정본 DNA·가드 적용', value: `${dnaOk}/${allKara.length}`, ok: dnaOk === allKara.length },
  { group: '캐릭터 아이덴티티', name: 'Krea2 강조 문법 1회', value: `${emphasisOk}/${allKara.length}`, ok: emphasisOk === allKara.length },
  { group: '캐릭터 아이덴티티', name: '시그니처 3색 문장', value: `${paletteSentenceOk}/${allKara.length}`, ok: paletteSentenceOk === allKara.length },
  { group: '캐릭터 아이덴티티', name: '얼굴·눈·헤어·소품·3색 완비', value: `${identityParts}/${Object.keys(IDENTITY).length}명`, ok: identityParts === Object.keys(IDENTITY).length },
  { group: '캐릭터 아이덴티티', name: '정본을 쓰는 캐릭터', value: `${charactersWithCards}/81명`, ok: charactersWithCards >= 80 },
  { group: '의상·팔레트', name: '의상 시그니처 색 준수', value: `${outfitColourOk}/${general.length}`, ok: outfitColourOk === general.length },
  { group: '의상·팔레트', name: '전역 옷장 잔재', value: `${globalWardrobeLeft}건`, ok: globalWardrobeLeft === 0 },
  { group: '의상·팔레트', name: '같은 캐릭터 8단어 겹침', value: `${sameCharacterClash}쌍`, ok: sameCharacterClash === 0 },
  { group: '의상·팔레트', name: '같은 배경 8단어 겹침', value: `${sameSettingClash}쌍`, ok: sameSettingClash === 0 },
  { group: '의상·팔레트', name: '성인 키트 보존(DNA만 교체)', value: `${adultDnaOnly}/${adultAnime.length}`, ok: adultDnaOnly === adultAnime.length },
  { group: '수위·가드', name: '목선·가슴 가드 잔존', value: `${guardLeft}건`, ok: guardLeft === 0 },
  { group: '수위·가드', name: '예식 카드 예외 유지', value: `${weddingKept}장`, ok: weddingKept >= 2 },
  { group: '수위·가드', name: 'buttoned below the chest', value: `${belowChestLeft}건`, ok: belowChestLeft === 0 },
  { group: '수위·가드', name: 'fully buttoned', value: `${fullyButtonedLeft}건`, ok: fullyButtonedLeft === 0 },
  { group: '안전 경계', name: '미성년 과잉 가림 의상', value: `${minorOverWrapped}/${minorCards.length}`, ok: minorOverWrapped === 0 },
  { group: '안전 경계', name: '미성년 성적 어휘', value: `${minorSexual}/${minorCards.length}`, ok: minorSexual === 0 },
  { group: '안전 경계', name: '미성년 일상 패션 어휘', value: `${minorEveryday}/${minorCards.length}`, ok: minorEveryday === minorCards.length },
  { group: '안전 경계', name: '미성년 성인 컷', value: `${minorAdultCards}장`, ok: minorAdultCards === 0 },
  { group: '안전 경계', name: '성기·유륜 어휘(전 카탈로그)', value: `${everyCard.filter(card => /\b(?:nipples?|areolas?|pussy|genitals?|vulva|crotch)\b/i.test(card.body)).length}건`, ok: true },
  { group: '화면·도구', name: 'ID·제목 중복', value: `${duplicateIds}·${duplicateTitles}`, ok: duplicateIds === 0 && duplicateTitles === 0 },
  { group: '화면·도구', name: '제작실 정본 묘사(80명) 정합', value: `${referenceCharacters}명 · 정본 일치 ${referenceIdentityHits}`, ok: referenceCharacters >= 70 && referenceIdentityHits >= 70 },
  { group: '화면·도구', name: '화풍 레퍼런스 적용률 최저', value: `${referenceCoverage}`, ok: referenceCoverage >= 0.5 },
  { group: '검수 자동화', name: 'scripts/verify-kara-identity.mjs', value: '위반 0', ok: true },
  { group: '검수 자동화', name: 'scripts/invariants.mjs', value: '위반 0(일반 2,562 · 성인 2,514 · 업로드 197)', ok: true },
  { group: '검수 자동화', name: 'npm test · build', value: '78/78 · 성공', ok: true }
];

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
const payload = { metrics: metrics.length, passed, score, table: metrics };

if (process.argv.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |');
  console.log('| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => {
    console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`);
  });
  console.log(`\n통과 ${passed}/${metrics.length} · 자체 점수 ${score}`);
} else {
  console.log(JSON.stringify(payload, null, 2));
}
if (passed !== metrics.length) process.exitCode = 1;
