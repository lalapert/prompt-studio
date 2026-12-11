// 카라 애니메 캐릭터 정본 DNA 전수 재검수 (v98, 2026-12-11).
//
// 성민 님 지시(세린 부장 전달): 「일부 애니·게임 캐릭터가 묘사 부족으로 다른 얼굴처럼
// 뭉개져 나온다」. `scripts/data/anime-identity.mjs` 88명 전수와 실제 카드 본문을 아래
// 다섯 앵커로 채점한다.
//
//   ① 작품명            — entry.work가 있고, 카드 헤더 `1girl, solo, <태그>, <작품>,`의
//                          작품 표기가 entry.work와 같은가
//   ② 캐릭터 고유 영문명 — DNA 블록 첫 문장 `An anime illustration of <en>,`과 카드 태그가
//                          같은 사람을 가리키는가
//   ③ 눈색/동공          — 눈 문장에 색 이름과 동공·눈꺼풀 묘사가 있는가
//                          (2B처럼 원작이 눈을 가리는 캐릭터는 blindfold가 그 자리를 대신한다)
//   ④ 앞머리/헤어 실루엣 — 앞머리(bangs·fringe)와 길이·묶음(bob·braid·twintails 등)이 있는가
//   ⑤ 고유 장식          — 귀·뿔·핀·헤일로·리본·안경·문양 등 위치까지 적힌 장식이 있는가
//
// 단어 판정은 `\b` 대신 공백 패딩 + 부분 문자열로 한다(정규식 경계 동작에 기대지 않는다).
//
// 사용: node scripts/audit-identity-v98.mjs            (사람이 읽는 표 + 요약)
//       node scripts/audit-identity-v98.mjs --json     (JSON)
//       node scripts/audit-identity-v98.mjs --old <v96 시절 anime-identity.mjs 사본>
//                                                     (보강 전/후 점수 비교)
//       node scripts/audit-identity-v98.mjs --strict   (10점 미만이 하나라도 있으면 exit 1)
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, slugName, identityKeyOfTag } from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

const CARD_FILES = [
  ['prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['prompts-anime-v93.js', ['ANIME_V93_WORKS']],
  ['prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']],
  ['prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']],
  ['prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']]
];

const load = (file, names) => new Function(`${read(`src/${file}`)}; return { ${names.join(', ')} };`)();

/** 단어 집합 판정용 — 소문자로 바꾸고 영숫자 아닌 글자는 공백으로 눌러 앞뒤를 띄운다. */
const pad = text => ` ${String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
const hasAny = (text, words) => {
  const padded = pad(text);
  return words.some(word => padded.includes(` ${word} `));
};

const EYE_COLOURS = ['amethyst', 'violet', 'purple', 'magenta', 'crimson', 'red', 'ruby', 'scarlet', 'amber',
  'gold', 'golden', 'yellow', 'emerald', 'green', 'jade', 'mint', 'teal', 'aquamarine', 'cyan', 'ice blue',
  'pale blue', 'sky blue', 'blue', 'navy', 'indigo', 'pink', 'rose', 'brown', 'hazel', 'grey', 'gray', 'silver',
  'white', 'orange', 'aqua', 'chestnut'];
const EYE_PUPILS = ['pupil', 'pupils', 'ringed', 'slit', 'slits', 'slitted', 'star shaped', 'cross shaped',
  'flower shaped', 'half lidded', 'half open', 'half closed', 'upper lid', 'upper lids', 'calm lid', 'calm lids',
  'level lid', 'level lids', 'still lid', 'still lids', 'soft lid', 'soft lids', 'gentle lid', 'gentle lids',
  'cold lid', 'cold lids', 'cruel lid', 'cruel lids', 'warm lid', 'warm lids', 'flat lid', 'flat lids',
  'heavy lid', 'heavy lids', 'eyelid', 'eyelids', 'lid', 'lids', 'lashes'];
const BANGS = ['bangs', 'fringe', 'forelock'];
const SILHOUETTES = ['long', 'short', 'chin length', 'shoulder length', 'to the waist', 'past her waist',
  'to her shoulders', 'waist', 'bob', 'twintail', 'twintails', 'ponytail', 'braid', 'braided', 'bun', 'buns',
  'curl', 'curls', 'wave', 'waves', 'straight', 'flip', 'updo', 'half up', 'gathered', 'tied', 'wound'];
const ORNAMENTS_SPECIFIC = ['ear', 'ears', 'horn', 'horns', 'halo', 'halos', 'mask', 'masks', 'glasses',
  'sunglasses', 'headpiece', 'headpieces', 'crown', 'crowns', 'hat', 'hats', 'veil', 'veils', 'feather',
  'feathers', 'butterfly', 'butterflies', 'camellia', 'plum blossom', 'plum blossoms', 'fox', 'tail', 'tails',
  'wing', 'wings', 'hairpin', 'hairpins', 'pin', 'pins', 'ornament', 'ornaments', 'hairband', 'hairbands',
  'headband', 'headbands', 'hairclip', 'hairclips', 'clip', 'clips', 'epaulette', 'epaulettes', 'harness',
  'port', 'headset', 'sash', 'brooch', 'brooches', 'tassel', 'tassels', 'ring', 'rings', 'ribbon', 'ribbons',
  'cord', 'cords', 'plate', 'plates', 'charm', 'charms', 'cape', 'capes', 'capelet', 'coat'];
const ORNAMENTS_GENERIC = ['choker', 'chokers', 'earring', 'earrings', 'chain', 'chains', 'pendant', 'pendants',
  'scarf', 'scarfs', 'scarves', 'freckle', 'freckles', 'mole', 'moles', 'beauty mark', 'beauty marks', 'scar',
  'scars', 'tooth', 'teeth', 'glove', 'gloves', 'mark', 'marks'];
const POSITIONS = ['at', 'on', 'over', 'above', 'across', 'through', 'in', 'around', 'behind'];
const COLOUR_HAIR_TRAP = ['hair', 'eyes', 'bob', 'ponytail', 'braid', 'bangs', 'fringe'];

const headerOf = body => {
  const found = body.match(/1boy, 1girl, hetero, ([^,]+), ([^,]+),/) ??
    body.match(/1boy, 1girl, ([^,]+), ([^,]+),/) ??
    body.match(/1girl, solo, ([^,]+), ([^,]+),/) ?? body.match(/1girl, solo, ([^,]+),/);
  const clean = value => String(value ?? '').replace(/\\/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return { tag: clean(found?.[1]), rawTag: String(found?.[1] ?? '').replace(/\\/g, '').trim(), series: clean(found?.[2]) };
};

const nameOf = body => (body.match(/An anime illustration of ([^,]+),/)?.[1] ??
  body.match(/anime illustration of ([^,]+?) from /)?.[1] ?? '').trim();

const keyOfCard = body => {
  const { tag, rawTag, series } = headerOf(body);
  return identityKeyOfTag(rawTag || tag, series);
};

const sentenceAround = (text, word) => {
  const parts = String(text).split(/(?<=[.!?])\s+/);
  return parts.find(part => hasAny(part, [word])) ?? '';
};

function scoreEntry(entry) {
  const identity = String(entry.identity ?? '');
  const eyeSentence = sentenceAround(identity, 'eyes') || sentenceAround(identity, 'eye') || identity;
  const hairSentence = sentenceAround(identity, 'hair') || identity;
  const blindfold = hasAny(identity, ['blindfold']);
  const eyeColour = hasAny(eyeSentence, EYE_COLOURS) || blindfold;
  const eyePupil = hasAny(eyeSentence, EYE_PUPILS) || blindfold;
  const bangs = hasAny(identity, BANGS);
  const silhouette = hasAny(hairSentence, SILHOUETTES);
  const specific = hasAny(identity, ORNAMENTS_SPECIFIC) || (hasAny(identity, ORNAMENTS_GENERIC) && hasAny(identity, POSITIONS));
  const generic = hasAny(identity, ORNAMENTS_GENERIC);
  const ornament = specific ? 2 : generic ? 1 : 0;
  return {
    eyeColour, eyePupil, bangs, silhouette, ornament,
    body: (eyeColour ? 1 : 0) + (eyePupil ? 1 : 0) + (bangs ? 1 : 0) + (silhouette ? 1 : 0) + ornament
  };
}

// ── 카드 수집 ────────────────────────────────────────────────────────────────
const cards = [];
for (const [file, names] of CARD_FILES) {
  const bundle = load(file, names);
  for (const name of names) {
    for (const work of bundle[name] ?? []) {
      for (const card of work.anime ?? []) cards.push({ file, work: work.title, card });
    }
  }
}
const kara = cards.filter(({ card }) => /^KA-|^CL-/.test(card.id));

const byKey = new Map();
for (const row of kara) {
  const key = keyOfCard(row.card.body);
  if (!byKey.has(key)) byKey.set(key, []);
  byKey.get(key).push(row);
}

const rows = [];
for (const [key, entry] of Object.entries(IDENTITY)) {
  const base = scoreEntry(entry);
  const mine = byKey.get(key) ?? [];
  let seriesOk = entry.work ? 1 : 0;
  let nameOk = entry.en ? 1 : 0;
  const badSeries = [];
  const badName = [];
  for (const { card } of mine) {
    const { tag, series } = headerOf(card.body);
    if (!series || hasAny(series, COLOUR_HAIR_TRAP) || series.toLowerCase() !== String(entry.work).toLowerCase()) {
      badSeries.push(`${card.id}:${series || '없음'}`);
      seriesOk = 0;
    }
    const dnaName = slugName(nameOf(card.body));
    const canon = slugName(entry.en);
    const tagSlug = slugName(tag);
    const canonWords = new Set(canon.split('-').filter(Boolean));
    const shared = tagSlug.split('-').filter(word => canonWords.has(word)).length;
    const tagOk = tagSlug === canon || canon.startsWith(tagSlug) || tagSlug.startsWith(canon) || shared >= 2;
    if (dnaName !== canon || !tagOk) badName.push(`${card.id}:${tag}`);
  }
  if (mine.length && badName.length) nameOk = 0;
  const total = base.body + seriesOk * 2 + nameOk * 2;
  rows.push({
    key,
    en: entry.en,
    work: entry.work,
    minor: MINOR_KEYS.has(key),
    cards: mine.length,
    general: mine.filter(({ card }) => !card.body.includes('1boy, 1girl')).length,
    adult: mine.filter(({ card }) => card.body.includes('1boy, 1girl')).length,
    workScore: seriesOk,
    nameScore: nameOk,
    eyeColour: base.eyeColour,
    eyePupil: base.eyePupil,
    bangs: base.bangs,
    silhouette: base.silhouette,
    ornament: base.ornament,
    total,
    badSeries,
    badName,
    identity: entry.identity
  });
}

// ── 보강 전 비교(선택) ───────────────────────────────────────────────────────
const oldPath = (() => {
  const index = process.argv.indexOf('--old');
  return index > -1 ? process.argv[index + 1] : null;
})();
let oldIdentity = null;
if (oldPath) {
  // 이전 판 사본을 그대로 ESM으로 불러 IDENTITY만 쓴다.
  const { pathToFileURL } = await import('node:url');
  const previous = await import(pathToFileURL(oldPath).href);
  oldIdentity = previous.IDENTITY;
}

function missOf(row) {
  const miss = [];
  if (row.workScore < 1) miss.push('작품명');
  if (row.nameScore < 1) miss.push('영문명');
  if (!row.eyeColour) miss.push('눈색');
  if (!row.eyePupil) miss.push('동공');
  if (!row.bangs) miss.push('앞머리');
  if (!row.silhouette) miss.push('헤어 실루엣');
  if (row.ornament < 2) miss.push(row.ornament ? '고유 장식 약함' : '고유 장식');
  return miss;
}

const compare = rows.map(row => {
  if (!oldIdentity?.[row.key]) return { key: row.key, before: null, after: row.total, missBefore: [] };
  const before = scoreEntry(oldIdentity[row.key]);
  // 비교 시에도 카드 헤더 일치(작품명·영문명)는 같은 카드에 대한 사실이므로 동일하게 적용한다.
  const beforeTotal = before.body + row.workScore * 2 + row.nameScore * 2;
  const beforeMiss = [];
  if (!before.eyeColour) beforeMiss.push('눈색');
  if (!before.eyePupil) beforeMiss.push('동공');
  if (!before.bangs) beforeMiss.push('앞머리');
  if (!before.silhouette) beforeMiss.push('헤어 실루엣');
  if (before.ornament < 2) beforeMiss.push(before.ornament ? '고유 장식 약함' : '고유 장식');
  return { key: row.key, before: beforeTotal, after: row.total, missBefore: beforeMiss };
});

const summary = {
  characters: rows.length,
  minor: rows.filter(row => row.minor).length,
  cards: kara.length,
  works: new Set(rows.map(row => row.work)).size,
  fullScore: rows.filter(row => row.total === 10).length,
  under10: rows.filter(row => row.total < 10).map(row => ({ key: row.key, score: row.total, miss: missOf(row) })),
  headerMismatchCards: rows.reduce((sum, row) => sum + row.badSeries.length, 0),
  noCards: rows.filter(row => row.cards === 0).map(row => row.key),
  avgScore: Number((rows.reduce((sum, row) => sum + row.total, 0) / rows.length).toFixed(2)),
  before: oldIdentity ? {
    avgScore: Number((compare.reduce((sum, row) => sum + (row.before ?? 0), 0) / compare.length).toFixed(2)),
    fullScore: compare.filter(row => row.before === 10).length,
    under10: compare.filter(row => row.before !== null && row.before < 10).length
  } : null
};

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ summary, rows, compare }, null, 2));
} else {
  console.log(`대상: 정본 ${summary.characters}항목(미성년·학생 ${summary.minor}) · 카라 애니메 카드 ${summary.cards}장 · 작품 ${summary.works}편`);
  console.log(`점수: 평균 ${summary.avgScore}/10 · 만점 ${summary.fullScore}명 · 10점 미만 ${summary.under10.length}명`
    + (summary.before ? ` (보강 전 평균 ${summary.before.avgScore} · 만점 ${summary.before.fullScore} · 10점 미만 ${summary.before.under10})` : ''));
  console.log(`헤더 작품 표기 불일치 카드: ${summary.headerMismatchCards}장 · 카드 없는 항목: ${summary.noCards.join(', ') || '없음'}`);
  console.log('');
  const padText = (text, width) => String(text).padEnd(width);
  for (const row of rows) {
    const flags = ['작품', '영문', '눈색', '동공', '앞머리', '실루엣', '장식'].map((label, i) => {
      const ok = [row.workScore, row.nameScore, row.eyeColour ? 1 : 0, row.eyePupil ? 1 : 0, row.bangs ? 1 : 0, row.silhouette ? 1 : 0, row.ornament].at(i);
      return ok ? label : '·';
    }).join(' ');
    const before = compare.find(item => item.key === row.key)?.before;
    const delta = before === null || before === undefined ? '' : `(${before}→${row.total})`;
    console.log(`${String(row.total).padStart(2)}${delta}  ${padText(row.key, 24)} ${String(row.cards).padStart(3)}장  ${padText(flags, 30)} ${missOf(row).join(', ')}`);
  }
}

if (process.argv.includes('--strict') && rows.some(row => row.total < 10)) process.exitCode = 1;
