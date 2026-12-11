// v100 1차 PR — 성인 억지 의상 교정 + 전투 태그/스키마 + 시노부 키 통합 적용기
//
// 이 스크립트는 카드 본문을 카드 ID 단위로 정확히 찾아 문장 하나만 바꾼다. 같은 문장이 여러 카드에
// 반복되는 경우(생성기 보일러플레이트)에도 다른 카드를 건드리지 않기 위해 파일 전체 치환이 아니라
// 해당 카드의 body 문자열 안에서만 치환하고, 치환 개수가 정확히 1회인지 확인한 뒤 저장한다.
//
// 실행: node scripts/apply-v100-costume-fix.mjs        (적용)
//       node scripts/apply-v100-costume-fix.mjs --dry   (확인만)
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const DRY = process.argv.includes('--dry');
const read = file => readFileSync(new URL(file, root), 'utf8');
const write = (file, text) => { if (!DRY) writeFileSync(new URL(file, root), text); };

/** 카드 하나의 `body` 문자열 구간(따옴표 안쪽)을 찾는다. */
function bodyRange(text, file, id) {
  const idRe = new RegExp(`(?:"id"|\\bid):\\s*"${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g');
  const hits = [...text.matchAll(idRe)];
  if (hits.length !== 1) throw new Error(`${file}: ${id} id 매치 ${hits.length}회`);
  const from = hits[0].index;
  const bodyKey = /(?:"body"|\bbody):\s*"/g;
  bodyKey.lastIndex = from;
  const bodyHit = bodyKey.exec(text);
  if (!bodyHit) throw new Error(`${file}: ${id} body 없음`);
  const start = bodyHit.index + bodyHit[0].length;
  let end = start;
  while (end < text.length) {
    if (text[end] === '\\') { end += 2; continue; }
    if (text[end] === '"') break;
    end += 1;
  }
  return { start, end, cardStart: text.lastIndexOf('{', from) };
}

function editBody(file, id, edits) {
  let text = read(file);
  const { start, end } = bodyRange(text, file, id);
  let body = text.slice(start, end);
  for (const [from, to] of edits) {
    const count = body.split(from).length - 1;
    if (count !== 1) throw new Error(`${file}: ${id} — "${from.slice(0, 60)}" ${count}회`);
    body = body.split(from).join(to);
  }
  const next = text.slice(0, start) + body + text.slice(end);
  write(file, next);
  return edits.length;
}

/** 카드 tags 배열 맨 앞에 태그를 넣는다(이미 있으면 그대로). */
function addTag(file, id, tag) {
  let text = read(file);
  const { start, cardStart } = bodyRange(text, file, id);
  const head = text.slice(cardStart, start);
  if (head.includes(`"${tag}"`)) return 0;
  const tagStart = head.lastIndexOf('tags');
  if (tagStart < 0) throw new Error(`${file}: ${id} tags 없음`);
  const bracket = head.indexOf('[', tagStart);
  const match = /\[\s*\n(\s*)"/.exec(head.slice(bracket));
  const insertAt = cardStart + bracket + 1;
  const indent = match ? match[1] : '          ';
  const next = text.slice(0, insertAt) + `\n${indent}"${tag}",` + text.slice(insertAt);
  write(file, next);
  return 1;
}

/** 파일 안의 모든 body 문자열 구간과 그 카드의 id·들여쓰기를 돌려준다. */
function allBodies(text) {
  const out = [];
  const key = /(?:"body"|\bbody):\s*"/g;
  let hit;
  let prevEnd = 0;
  while ((hit = key.exec(text))) {
    const start = hit.index + hit[0].length;
    let end = start;
    while (end < text.length) {
      if (text[end] === '\\') { end += 2; continue; }
      if (text[end] === '"') break;
      end += 1;
    }
    // 카드 하나의 앞부분(id·title·tags)은 직전 카드 body 끝과 이번 body 사이에 있다.
    const before = text.slice(prevEnd, hit.index);
    const idMatch = [...before.matchAll(/(?:"id"|\bid):\s*"([^"]+)"/g)].pop();
    const lineStart = text.lastIndexOf('\n', hit.index) + 1;
    const indent = text.slice(lineStart, hit.index).match(/^\s*/)[0];
    out.push({ id: idMatch?.[1], start, end, indent });
    prevEnd = end + 1;
    key.lastIndex = end;
  }
  return out;
}

/** 카드 객체에 battleTags 필드를 넣는다(이미 있으면 그대로). body는 카드의 마지막 필드다. */
function addBattleTags(file, id, facets, occurrences = null) {
  let text = read(file);
  const rows = allBodies(text).filter(row => row.id === id);
  if (!rows.length) throw new Error(`${file}: ${id} body 없음`);
  if (occurrences !== null && rows.length !== occurrences) throw new Error(`${file}: ${id} 발생 ${rows.length}회`);
  const value = `"battleTags": [${facets.map(f => `"${f}"`).join(', ')}]`;
  // 뒤에서부터 넣어 앞 구간의 인덱스가 밀리지 않게 한다.
  for (const row of rows.reverse()) {
    if (text.slice(row.start, row.end).includes('battleTags')) continue;
    text = text.slice(0, row.end + 1) + `,\n${row.indent}${value}` + text.slice(row.end + 1);
  }
  write(file, text);
  return rows.length;
}

// ── ① 유형① — 자세·동작과 의상의 물리적 충돌 ────────────────────────────────
const T1 = [
  ['src/prompts-adult.js', 'RAIDEN06', [
    ['her wet lavender kimono-style cover-up spread open around her on the water',
      'her wet lavender kimono-style cover-up pooled on the poolside stone']
  ]],
  ['src/prompts.js', 'RAIDEN06', [
    ['an opaque lavender kimono-style cover-up tied closed and spreading around her on the water',
      'an opaque lavender kimono-style cover-up tied closed and left folded on the poolside stone']
  ]],
  ['src/prompts-adult.js', 'NAVIA-X03', [
    ['she stands on tiptoe near the top of a rolling brass ladder, one hand gripping a rail and the other sliding a leather ledger onto the highest shelf',
      'she kneels with one knee braced on the top rung of a rolling brass ladder, both hands sliding a leather ledger onto the highest shelf'],
    ['her heels left at the foot of the ladder',
      'her heels hooked on a lower rung']
  ]],
  ['src/prompts-adult.js', 'SR-SE54', [
    ["One knee pushing it open a hand's width, stockings. One garter clasp open, the hem lifts with her breath,",
      "One knee pushing it open a hand's width, sheer stockings with one garter clasp open, the hem lifts with her breath,"]
  ]],
  ['src/prompts-adult.js', 'SR-RF49', [
    ['stockings. One garter clasp open, her fingerprints bloom on the fog',
      'sheer stockings peeled to one ankle, one garter clasp open, her fingerprints bloom on the fog']
  ]],
  ['src/prompts-adult.js', 'SR-CL74', [
    ['a robe belt trailing on the floor',
      'a robe slipping off one shoulder, its belt trailing on the floor']
  ]]
];

// ── ② 유형② — 장소·기후와 복장의 불일치 ─────────────────────────────────────
const T2 = [
  ['src/prompts-adult.js', 'SR-CL73', [
    ['a blazer with nothing under it, steam curls off her shoulders',
      'a thick cotton sauna towel wrapped under her arms, steam curls off her shoulders']
  ]],
  ['src/prompts-adult.js', 'SR-SE72', [
    ['a waistcoat over bare skin',
      'her waistcoat hung on the door hook']
  ]],
  ['src/prompts-adult.js', 'SR-RAIDEN10', [
    ['a fur coat open to the waist',
      'a thin yukata open at the waist']
  ]],
  ['src/prompts-adult.js', 'SERA-X61', [
    ['She wears a black silk chemise with a narrow strap slipped off one shoulder under a long grey wool coat worn open',
      'She wears a fitted black thermal top with a narrow strap slipped off one shoulder under a long grey wool coat worn open']
  ]],
  ['src/prompts-anime-v96.js', 'KA-V96-XIANYUNX04', [
    ['A black one-piece swimsuit with a low open back and thin ivory ties. She sits on a wet stone ledge',
      'A thin white onsen towel wrapped around her with the ends tucked at her chest, a black one-piece swimsuit folded on the rock beside her. She sits on a wet stone ledge']
  ]],
  ['src/prompts-anime-v96.js', 'KA-V96-JINGLIUX02', [
    ['A black lace bra and briefs under a long white coat. She sits on the bow of a frozen boat',
      "A black lace bra and briefs under a long white coat buttoned to her throat. She sits in the boat's open cabin"]
  ]],
  ['src/prompts-adult.js', 'AO-X37', [
    ['Her bare feet press into the snow, five toes on each foot.',
      'Her feet in thick wool socks press into the snow.']
  ]],
  ['src/prompts-adult.js', 'RIN-X20', [
    ['Her bare feet stand on the snow, five toes on each foot.',
      'Her bare feet stand on the lodge boards, five toes on each foot.']
  ]],
  ['src/prompts-adult.js', 'SI-X15', [
    ['She stands nude under a long open shearling coat drawn around her chest by her crossed forearms cradling a steaming mug, bare legs, bare collarbones and a bare shoulder, snowflakes in her silver hair.',
      'She stands nude under a long shearling coat drawn closed around her chest by her crossed forearms cradling a steaming mug, bare legs below the hem, only her collarbone showing, snowflakes in her silver hair.']
  ]]
];

// ── ③ 유형③ — 탈의 서술과 가드 문장 충돌(v95 성인·로맨스 22장) ─────────────
const GUARD_FROM = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const GUARD_TO = 'nothing is removed and no skin beyond the described neckline and shoulders is shown.';
const T3_IDS = ['KA-V95-MAKIMA-X02', 'KA-V95-MAKIMA-X03', 'KA-V95-HIMENO-X01', 'KA-V95-TIFA-X02',
  'KA-V95-N2B-X02', 'KA-V95-RAIDEN-X03', 'KA-V95-YAEMIKO-X03', 'KA-V95-KAFKA-X01', 'KA-V95-KAFKA-X02',
  'KA-V95-KAFKA-X03', 'KA-V95-JANEDOE-X01', 'KA-V95-MISATO-X02', 'KA-V95-MOTOKO-X01', 'KA-V95-SCATHACH-X02',
  'KA-V95-MAKIMA-R01', 'KA-V95-TIFA-R02', 'KA-V95-N2B-R02', 'KA-V95-RAIDEN-R02', 'KA-V95-KAFKA-R01',
  'KA-V95-KAFKA-R02', 'KA-V95-BLACKSWAN-R02', 'KA-V95-JANEDOE-R02'];

// ── ④ 유형④(a) — 시그니처 소품 단·복수 동사 일치 ───────────────────────────
const T4A = [
  ['src/prompts-anime-v93.js', 'KA-V93-KAFKAG01', [['her sunglasses catches the light', 'her sunglasses catch the light']]],
  ['src/prompts-anime-v93.js', 'KA-V93-YAEG01', [['her fox charms catches the light', 'her fox charms catch the light']]],
  ['src/prompts-anime-v93.js', 'KA-V93-DEHYAG01', [['her wrist bands catches the light', 'her wrist bands catch the light']]],
  ['src/prompts-anime-v93.js', 'KA-V93-ACHERONG01', [['her red hair cords catches the light', 'her red hair cords catch the light']]],
  ['src/prompts-anime-v93.js', 'KA-V93-YINLING01', [['her wrist rings catches the light', 'her wrist rings catch the light']]],
  ['src/prompts-anime-v93.js', 'KA-V93-CHISHAG01', [['her red cords catches the light', 'her red cords catch the light']]],
  ['src/prompts-anime-v94.js', 'KA-V94-YAEMIKO-S01', [['her gold fox charms catches the light', 'her gold fox charms catch the light']]],
  ['src/prompts-anime-v94.js', 'KA-V94-KAFKA-S01', [['the rim of her sunglasses catches the light', 'the rim of her sunglasses catches the light'.replace('catches', 'catch')]]],
  ['src/prompts-anime-v94.js', 'KA-V94-ESDEATH-S01', [['her silver epaulettes catches the light', 'her silver epaulettes catch the light']]],
  ['src/prompts-anime-v95.js', 'KA-V95-KAFKA-X02', [['her sunglasses picks the brightest edge', 'her sunglasses pick the brightest edge']]],
  ['src/prompts-anime-v95.js', 'KA-V95-SCATHACH-X02', [['her burning runes picks the brightest edge', 'her burning runes pick the brightest edge']]],
  ['src/prompts-anime-v95.js', 'KA-V95-JANEDOE-R02', [['Her gloves takes the light', 'Her gloves take the light']]]
];

// ── ⑤ 유형④(b) — 제목·본문 의상 불일치 (MITSURI06은 MINOR_KEYS 보호로 1-A 이월) ──
const T4B = [
  ['src/prompts-adult.js', 'AO-A27', [
    ['POV close shot in a mirrored elevator. She hooks two fingers',
      'POV close shot in a mirrored elevator, a black vinyl bra under a long open camel trench coat. She hooks two fingers']
  ]],
  ['src/prompts-adult.js', 'AO-X49', [
    ["Her right hand holds a small plush toy up by one ear, and her left is pulling the shirt's hem straight down over her hip.",
      'Her right hand holds a small plush toy up by one ear, her left arm carrying the cotton apron she has just taken off.']
  ]],
  ['src/prompts-adult.js', 'SR-CL154', [
    ['a long knitted dress unbuttoned from the hem so it falls open below her waist while her chest stays covered',
      'a long buttoned knit dress unfastened from the hem so it falls open below her waist while her chest stays covered']
  ]]
];

// 제목 수정(본문이 아니라 title 문자열)
const TITLE_FIX = [['src/prompts-adult.js', 'SI-X52', '방망이 모자를 쓴 채 셔츠를 벗겨', '방망이 모자를 쓴 채 작업복을 풀어헤친']];

const used = new Set();
const claim = (file, id, group) => {
  // 같은 카드에 서로 다른 편집(동사 일치 + 가드 문장)이 둘 다 필요할 수 있으므로 중복은 허용하고
  // 같은 편집을 두 번 넣는 것만 막는다(두 번째 호출은 editBody의 1회 검사에서 걸린다).
  used.add(`${file}:${id}:${group}`);
};

let changes = 0;
for (const [file, id, edits] of [...T1, ...T2, ...T4A, ...T4B]) {
  claim(file, id, 'body');
  changes += editBody(file, id, edits);
}
for (const id of T3_IDS) {
  claim('src/prompts-anime-v95.js', id, 'body');
  changes += editBody('src/prompts-anime-v95.js', id, [[GUARD_FROM, GUARD_TO]]);
}
for (const [file, id, from, to] of TITLE_FIX) {
  let text = read(file);
  const { cardStart } = bodyRange(text, file, id);
  const head = text.slice(cardStart, cardStart + 400);
  if (!head.includes(from)) throw new Error(`${file}: ${id} 제목 문자열 없음`);
  text = text.slice(0, cardStart) + head.replace(from, to) + text.slice(cardStart + 400);
  write(file, text);
  changes += 1;
}

// ── ⑥ 전투 태그·battleTags 스키마 ────────────────────────────────────────────
const BATTLE_ONLY_ACTION = [
  ['src/prompts.js', 'BURNICE03'], ['src/prompts-adult.js', 'BURNICE03'],
  ['src/prompts.js', 'ISHTAR03'], ['src/prompts-adult.js', 'ISHTAR03'],
  ['src/prompts.js', 'CHISATO02']
];
for (const [file, id] of BATTLE_ONLY_ACTION) {
  claim(file, id, 'tags');
  changes += addTag(file, id, '전투');
}

// ── ⑦ 시노부 두 벌 → 한 키 ──────────────────────────────────────────────────
// (a) 태그 표기 통일: `kochou shinobu` → `shinobu kocho` (카드 헤더 태그)
const SHINOBU_TAG_FILES = ['src/prompts.js', 'src/prompts-adult.js', 'src/prompts-anime-v73.js'];
for (const file of SHINOBU_TAG_FILES) {
  let text = read(file);
  const before = text.split('1girl, solo, kochou shinobu,').length - 1;
  text = text.split('1girl, solo, kochou shinobu,').join('1girl, solo, shinobu kocho,');
  // 카드 태그 배열의 한국어 표기와 카테고리도 한 이름으로
  const labelBefore = text.split('"코쵸우 시노부"').length - 1;
  if (file === 'src/prompts-anime-v73.js') {
    text = text.split('"코쵸우 시노부"').join('"시노부"');
  }
  write(file, text);
  changes += before + (file === 'src/prompts-anime-v73.js' ? labelBefore : 0);
  console.log(`${file}: 헤더 태그 ${before}장 통일` + (file === 'src/prompts-anime-v73.js' ? ` · 태그/카테고리 라벨 ${labelBefore}곳` : ''));
}

// (b) KA-KOCHOU 13장 — DNA 이름·제목 번호를 시노부 벌에 합친다.
let merged = 0;
for (let i = 1; i <= 13; i += 1) {
  const id = `KA-KOCHOUG${String(i).padStart(2, '0')}`;
  const file = 'src/prompts-anime-v73.js';
  const renumbered = String(17 + i).padStart(2, '0');
  editBody(file, id, [
    ['An anime illustration of Kochou Shinobu,', 'An anime illustration of Shinobu Kocho,'],
    ['She is Kochou Shinobu from Kimetsu no Yaiba.', 'She is Shinobu Kocho from Kimetsu no Yaiba.']
  ]);
  let text = read(file);
  const { cardStart } = bodyRange(text, file, id);
  const head = text.slice(cardStart, cardStart + 300);
  const oldTitle = `코쵸우 시노부 카라 ${String(i).padStart(2, '0')}`;
  if (!head.includes(oldTitle)) throw new Error(`${id} 제목 없음: ${oldTitle}`);
  text = text.slice(0, cardStart) + head.replace(oldTitle, `시노부 카라 ${renumbered}`) + text.slice(cardStart + 300);
  write(file, text);
  merged += 1;
}
changes += merged;
console.log(`시노부 KOCHOU 13장 → 시노부 카라 18~30 통합`);

// ── ⑧ 전투 카드 70장에 battleTags 스키마 ────────────────────────────────────
let battleCount = 0;
for (const file of ['src/prompts.js', 'src/prompts-adult.js', 'src/prompts-anime-v92.js', 'src/prompts-anime-v93.js']) {
  const text = read(file);
  const rows = allBodies(text);
  const ids = new Map();
  rows.forEach((row, index) => {
    const head = text.slice(index ? rows[index - 1].end : 0, row.start);
    // 카드 category가 `전투`인 경우(ELLEN07)는 태그 집계(설계안 70장)와 다르므로 태그 배열만 본다.
    const tags = head.match(/"tags":\s*\[([^\]]*)\]/)?.[1] ?? '';
    if (!/"전투"/.test(tags) && !/"액션"/.test(tags)) return;
    ids.set(row.id, (ids.get(row.id) ?? 0) + 1);
  });
  for (const [id, count] of ids) battleCount += addBattleTags(file, id, ['무기', '스킬'], count);
}
console.log(`battleTags 스키마: 전투·액션 카드 ${battleCount}장`);

console.log(DRY ? 'DRY RUN 완료(파일 미저장)' : `완료 — 본문 치환 ${changes}건 · battleTags ${battleCount}장`);
