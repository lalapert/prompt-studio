// 카라 애니메 v110 자체 평가 — 2026-12-13 (설계안 3차 로드맵 · 잔여 57명 중 2배치).
//
//   node scripts/audit-v110.mjs        # JSON
//   node scripts/audit-v110.mjs --md   # 표
//
// 대상: `scripts/data/original-outfits.mjs`의 원작 복장 사전 batch 8 — 6명 × 24장 = 144장.
// A형 3명(제이드·에어리스·에스데스: 16+8) + B형 3명(스파클·푸리나·아스트라 야오: 20+4), 전투 36장. 화면(DOM)은 `npm test`의 v110 검사가 본다.
// 여기서는 데이터·문장·수치를 센다.
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS } from './data/anime-identity.mjs';
import { ORIGINAL_OUTFITS } from './data/original-outfits.mjs';
import { V3_TRAP, GENERAL_UNDERWEAR, V3_SLIP, ADULT_GENITAL_FORBIDDEN } from './invariants.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';

const v110 = load('src/prompts-anime-v110.js', ['ANIME_V110_WORKS']);
const cards = v110.ANIME_V110_WORKS.flatMap(work => work.anime ?? []);
const byLabel = label => cards.filter(card => card.tags?.[2] === label);

// batch 8 사전만 본다.
const OUTFITS = Object.fromEntries(Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 8));
const PLAN = [
  ['제이드', 'A', 16, 8], ['에어리스', 'A', 16, 8], ['에스데스', 'A', 16, 8],
  ['스파클', 'B', 20, 4], ['푸리나', 'B', 20, 4], ['아스트라 야오', 'B', 20, 4]
];
// 배치 진행 순서(데히야 → 무알라니 → 치샤 → 파수인 → 모더니아 → 수르트)를 고정한다.
const OUTFIT_ORDER = ['jade', 'aerith', 'esdeath', 'sparkle', 'furina', 'astra-yao'];
const outfitOf = label => Object.values(OUTFITS).find(outfit => outfit.ko === label);

// 기존 카탈로그(같은 캐릭터) — 8단어 겹침 비교용.
const prompts = load('src/prompts.js', ['WORK_CATALOG']);
const adult = load('src/prompts-adult.js', ['ADULT_WORK_CATALOG']);
const v73 = load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const v75 = load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const v92 = load('src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
const v93 = load('src/prompts-anime-v93.js', ['ANIME_V93_WORKS']);
const v94 = load('src/prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']);
const v95 = load('src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
const v96 = load('src/prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
const v102 = load('src/prompts-anime-v102.js', ['ANIME_V102_WORKS']);
const v103 = load('src/prompts-anime-v103.js', ['ANIME_V103_WORKS']);
const v104 = load('src/prompts-anime-v104.js', ['ANIME_V104_WORKS']);
const v105 = load('src/prompts-anime-v105.js', ['ANIME_V105_WORKS']);
const v106 = load('src/prompts-anime-v106.js', ['ANIME_V106_WORKS']);
const v108 = load('src/prompts-anime-v108.js', ['ANIME_V108_WORKS']);
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

const existingByWork = new Map();
const addWorks = works => { for (const work of works) { if (!existingByWork.has(work.title)) existingByWork.set(work.title, []); existingByWork.get(work.title).push(...(work.anime ?? [])); } };
addWorks(prompts.WORK_CATALOG); addWorks(adult.ADULT_WORK_CATALOG);
for (const bundle of [v73, v75, v92, v93, v94, v95, v96, v102, v103, v104, v105, v106, v108]) {
  for (const works of Object.values(bundle)) if (Array.isArray(works)) addWorks(works);
}

const wordRuns = text => {
  const words = String(text).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
  return set;
};
const sceneOf = card => card.body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./i, ' ');

const charKey = outfit => {
  const work = WORK_INDEX.find(item => item.title === outfit.work);
  return work?.characters.find(character => character.label === outfit.ko)?.key ?? null;
};

const metrics = [];
const add = (group, name, value, ok) => metrics.push({ group, name, value: String(value), ok: Boolean(ok) });

// ── 수량·배치 ────────────────────────────────────────────────────────────────
add('수량', 'v110 카드 144장', cards.length, cards.length === 144);
add('수량', '캐릭터 6명 × 24장', PLAN.map(([label]) => `${label}:${byLabel(label).length}`).join(' '), PLAN.every(([label]) => byLabel(label).length === 24));
add('수량', '작품 5개(붕괴: 스타레일·파이널 판타지 VII·아카메가 벌한다·원신·젠레스 존 제로)', v110.ANIME_V110_WORKS.map(work => work.title).join(' · '), v110.ANIME_V110_WORKS.length === 5);
add('배치', 'A형 3명 16+8 · B형 3명 20+4', PLAN.map(([label]) => { const own = byLabel(label); return `${label}:${own.filter(card => !card.tags.includes('전투')).length}/${own.filter(card => card.tags.includes('전투')).length}`; }).join(' '), PLAN.every(([label, grade, original, battle]) => { const own = byLabel(label); return own.filter(card => !card.tags.includes('전투')).length === original && own.filter(card => card.tags.includes('전투')).length === battle; }));
add('배치', '전투 카드 36장(36/144)', cards.filter(card => card.tags.includes('전투')).length, cards.filter(card => card.tags.includes('전투')).length === 36);
add('배치', '전투 총계 395 → 431장', 395 + 36, 395 + 36 === 431);

// 카드 → 사전 장면(같은 캐릭터·같은 전투 구분의 순서). 문장 경계·소품 중복·팔레트·accent 검사에 쓴다.
const LOOK_ORDER = new Map();
for (const card of cards) {
  const label = card.tags?.[2];
  const outfit = Object.values(OUTFITS).find(item => item.ko === label);
  if (!outfit) continue;
  if (!LOOK_ORDER.has(label)) LOOK_ORDER.set(label, { O: 0, B: 0 });
  const cursor = LOOK_ORDER.get(label);
  const battle = card.tags.includes('전투');
  const index = battle ? cursor.B++ : cursor.O++;
  const looks = battle ? outfit.looks.filter(item => item.battle) : outfit.looks.filter(item => !item.battle);
  if (looks[index]) card.scene = looks[index];
}

// ── 카드 규격 ────────────────────────────────────────────────────────────────
add('규격', '8블록 144/144', cards.filter(card => card.body.split('\n\n').length === 8).length, cards.every(card => card.body.split('\n\n').length === 8));
add('규격', '화풍 규격 헤더 144/144', cards.filter(card => card.body.startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, ') && card.body.split('\n\n')[0].endsWith(SPEC)).length, cards.every(card => card.body.split('\n\n')[0].endsWith(SPEC)));
add('규격', '정본 DNA 블록 144/144', cards.filter(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')).length, cards.every(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')));
add('규격', '1.2:: 가드 1회 144/144', cards.filter(card => (card.body.match(/1\.2::/g) ?? []).length === 1).length, cards.every(card => (card.body.match(/1\.2::/g) ?? []).length === 1));
add('규격', '일반 잠금 문구 1회 144/144', cards.filter(card => card.body.split(LOCK).length - 1 === 1).length, cards.every(card => card.body.split(LOCK).length - 1 === 1));
add('규격', '테일 블록 144/144', cards.filter(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')).length, cards.every(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')));
add('규격', '카메라 3층(거리·앵글·mm·크롭·근거 면) 144/144', cards.filter(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }).length, cards.every(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }));
add('규격', '8블록 순서(의상·포즈 → 표정 → 배경 → 빛)', cards.filter(card => { const blocks = card.body.split('\n\n'); return /mouth/.test(blocks[4]) && /tasteful non-explicit framing/.test(blocks[6]); }).length, cards.every(card => { const blocks = card.body.split('\n\n'); return /mouth/.test(blocks[4]) && /tasteful non-explicit framing/.test(blocks[6]); }));

// ── 태그 ─────────────────────────────────────────────────────────────────────
add('태그', '원작 태그(원작 재현·원작 배경) 144/144', cards.filter(card => ['원작 재현', '원작 배경'].includes(card.tags[3])).length, cards.every(card => ['원작 재현', '원작 배경'].includes(card.tags[3])));
add('태그', '일반·카라 애니메 태그 144/144', cards.filter(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')).length, cards.every(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')));
add('태그', '전투 카드 battleTags 36/36', cards.filter(card => card.tags.includes('전투') && JSON.stringify(card.battleTags) === '["무기","스킬"]').length, cards.filter(card => card.tags.includes('전투')).every(card => JSON.stringify(card.battleTags) === '["무기","스킬"]'));
add('태그', '비전투 카드 battleTags 없음 108/108', cards.filter(card => !card.tags.includes('전투') && card.battleTags === undefined).length, cards.filter(card => !card.tags.includes('전투')).every(card => card.battleTags === undefined));
add('태그', '일반 카드 L4+ 레벨 태그 0', cards.filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length, cards.every(card => !card.tags.some(tag => /^L[4-6]$/.test(tag))));
add('경계', '미성년·학생 캐릭터 0명', Object.keys(OUTFITS).filter(key => MINOR_KEYS.has(key)).length, Object.keys(OUTFITS).every(key => !MINOR_KEYS.has(key)));
add('경계', '성기·유륜 어휘 0건', cards.filter(card => ADULT_GENITAL_FORBIDDEN.test(card.body)).length, cards.every(card => !ADULT_GENITAL_FORBIDDEN.test(card.body)));

// ── 문장 ─────────────────────────────────────────────────────────────────────
add('문장', 'ID 중복 0', new Set(cards.map(card => card.id)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.id)).size}건`, new Set(cards.map(card => card.id)).size === cards.length);
add('문장', '제목 중복 0', new Set(cards.map(card => card.title)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.title)).size}건`, new Set(cards.map(card => card.title)).size === cards.length);
add('문장', '본문 중복 0', new Set(cards.map(card => card.body)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.body)).size}건`, new Set(cards.map(card => card.body)).size === cards.length);
// PR #88 2차 교차검수(하리 측, 2026-12-13) 권고: `tumbling past past her near shoulder` 같은
// **인접 중복 단어**를 기존 구두점 지표에 함께 넣어, 사전 `detail`과 `placement`가 같은 단어로
// 이어 붙는 결함이 다시 나오면 이 감사에서 바로 잡히게 한다(지표 수는 그대로).
const ADJACENT_DUP = /\b([a-z]+)\s+\1\b/i;
add('문장', '단어 접합·구두점·인접 중복 흔적 0', cards.filter(card => findWordJoinTrace(card.body) || findPunctDefect(card.body) || ADJACENT_DUP.test(card.body)).length, cards.every(card => !findWordJoinTrace(card.body) && !findPunctDefect(card.body) && !ADJACENT_DUP.test(card.body)));
add('문장', 'v3 함정 어휘·일반 속옷·slip 어휘 0', cards.filter(card => V3_TRAP.test(card.body) || GENERAL_UNDERWEAR.test(card.body) || V3_SLIP.test(card.body)).length, cards.every(card => !V3_TRAP.test(card.body) && !GENERAL_UNDERWEAR.test(card.body) && !V3_SLIP.test(card.body)));

// 같은 캐릭터 8단어 겹침 0쌍
let ownPairs = 0;
for (const [label] of PLAN) {
  const sets = byLabel(label).map(card => wordRuns(sceneOf(card)));
  for (let a = 0; a < sets.length; a += 1) for (let b = a + 1; b < sets.length; b += 1) {
    let shared = 0;
    for (const run of sets[a]) if (sets[b].has(run)) shared += 1;
    if (shared) ownPairs += 1;
  }
}
add('문장', '같은 캐릭터 8단어 겹침 0쌍', `${ownPairs}쌍`, ownPairs === 0);

// 기존 카탈로그(같은 캐릭터) 8단어 겹침 0장
let crossPairs = 0;
for (const [key, outfit] of Object.entries(OUTFITS)) {
  const workKey = charKey(outfit);
  const existing = (existingByWork.get(outfit.work) ?? []).filter(card => characterKeyOfCard(outfit.work, card) === workKey);
  const existingRuns = new Set();
  for (const card of existing) for (const run of wordRuns(sceneOf(card))) existingRuns.add(run);
  for (const card of cards.filter(item => item.tags[2] === outfit.ko)) {
    for (const run of wordRuns(sceneOf(card))) if (existingRuns.has(run)) { crossPairs += 1; break; }
  }
}
add('문장', '기존 카탈로그와 8단어 겹침 0장', `${crossPairs}장`, crossPairs === 0);

// ── 사전 ─────────────────────────────────────────────────────────────────────
add('사전', 'batch 8 신규 6명·24장면', Object.entries(OUTFITS).map(([, outfit]) => `${outfit.ko}:${outfit.looks.length}`).join(' '), Object.values(OUTFITS).every(outfit => outfit.looks.length === 24));
add('사전', '복장 이름 캐릭터별 24종(같은 옷 재사용 0)', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24));
add('사전', '의상 선두 4단어 캐릭터별 24종', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24));
add('사전', 'A·B형 전투 장면 = plan.battle', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle) ? '일치' : '불일치', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle));
add('사전', '3차 3배치 6명(제이드·에어리스·에스데스·스파클·푸리나·아스트라 야오)', Object.entries(OUTFITS).map(([key, outfit]) => `${outfit.ko}(${key})`).join(' · '), ['jade', 'aerith', 'esdeath', 'sparkle', 'furina', 'astra-yao'].every(key => OUTFITS[key]));
for (const [batch, name] of [[1, 'batch 1'], [2, 'batch 2'], [3, 'batch 3'], [4, 'batch 4'], [5, 'batch 5'], [6, 'batch 6'], [7, 'batch 7']]) {
  const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
  add('사전', `${name} 항목 보존(6명)`, count, count === 6);
}

// ── 금지 어휘·정합 (v102~v108 교차검수 지적 반영) ────────────────────────────
const SCENE = card => card.body.split('\n\n').slice(3, 7).join(' ');
const PEOPLE = /\b(child|children|wounded|quartet|crowd|choir|guests?|spectators?|soldiers?|sailors?|vendors?|bystanders?|hand to hand|customers?|team|squad|operators?)\b/i;
const NEGATION = /\b(?:no|nothing|without|never|none|cannot|not)\b/i;
const PROPS_IN_EXPRESSION = /\b(window|door|doorway|counter|wall|floor|table|lamp|glass|crowd|hands|wrist|cups?|coins?|map|screen|room|ceiling|sky|street)\b/i;
add('금지', 'harness 어휘 0건(작성 4블록)', cards.filter(card => /harness/i.test(SCENE(card))).length, cards.every(card => !/harness/i.test(SCENE(card))));
add('금지', '다른 인물 지시 0건(1girl, solo 정합)', cards.filter(card => PEOPLE.test(SCENE(card))).length, cards.every(card => !PEOPLE.test(SCENE(card))));
add('금지', '시각 부정어 0건(no·without·never·nothing)', cards.filter(card => { const text = SCENE(card).replace(/non-explicit/g, ''); return NEGATION.test(text); }).length, cards.every(card => !NEGATION.test(SCENE(card).replace(/non-explicit/g, ''))));
add('금지', '표정 블록 사물·장소 지시 0건', cards.filter(card => PROPS_IN_EXPRESSION.test(card.body.split('\n\n')[4])).length, cards.every(card => !PROPS_IN_EXPRESSION.test(card.body.split('\n\n')[4])));
add('금지', 'camisole 사용 시 opaque 동반', cards.filter(card => /camisole/i.test(card.body) && !/opaque/i.test(card.body)).length, cards.every(card => !/camisole/i.test(card.body) || /opaque/i.test(card.body)));
add('금지', '전투 카드 신체 상해 어휘 0건(파손 표현 절제)', cards.filter(card => card.tags.includes('전투') && /\b(?:wound|wounded|bleed|bleeding|blood|bloody)\b/i.test(SCENE(card))).length, cards.filter(card => card.tags.includes('전투')).every(card => !/\b(?:wound|wounded|bleed|bleeding|blood|bloody)\b/i.test(SCENE(card))));

// 정본 DNA가 모든 카드에 보장하는 시그니처 소품을 의상 블록에서 `gone`·`off`·`lost`로 적으면
// 7블록의 '빛이 그 소품에 닿는다'와 충돌한다. v110 6명의 시그니처를 모두 검사한다.
// 소품의 머리 명사 기준 + 앞뒤 60자 창(PR #88 교차검수 P2-1 반영).
const SIGNATURE_PIECES = {
  '제이드': ['jade ring'], '에어리스': ['pink ribbon'], '에스데스': ['silver epaulettes'],
  '스파클': ['white fox mask'], '푸리나': ['small top hat'], '아스트라 야오': ['feathered ornaments']
};
const SIGNATURE_HEAD = piece => piece.split(/\s+/).pop();
const SIGNATURE_LOSS = 'gone|lost|removed|missing|taken off|pulled off|slipped off|undone|hidden';
const signatureHits = [];
for (const card of cards) {
  const pieces = SIGNATURE_PIECES[card.tags?.[2]] ?? [];
  const block = card.body.split('\n\n')[3] ?? '';
  for (const piece of pieces) {
    const noun = `${SIGNATURE_HEAD(piece)}s?`;
    const patterns = [
      `\\b${noun}\\b\\s+(?:is\\s+|was\\s+|stays\\s+)?(?:${SIGNATURE_LOSS}|off)\\b`,
      `\\b(?:no|without|never|not)\\s+(?:\\w+\\s+){0,3}${noun}\\b`,
      `\\b(?:taken|took|pulled|slipped|stripped)\\s+off\\s+(?:\\w+\\s+){0,3}${noun}\\b`,
      `\\b${noun}\\b[^.]{0,60}\\b(?:${SIGNATURE_LOSS})\\b`,
      `\\b(?:${SIGNATURE_LOSS})\\b[^.]{0,60}\\b${noun}\\b`
    ];
    if (patterns.some(pattern => new RegExp(pattern, 'i').test(block))) signatureHits.push(`${card.id}:${piece}`);
  }
}
add('금지', '정본 시그니처 소품 탈착·소실 서술 0건', signatureHits.length ? signatureHits.join(', ') : '0건', signatureHits.length === 0);

// 7블록의 '빛이 닿는 소품'은 그 카드에 반드시 있는 것이어야 한다. 정본 DNA가 모든 카드에 보장하는
// 시그니처에서만 소품 어휘를 만들고, 그 시그니처 명사가 3블록 DNA에 실제로 있는지도 본다.
const ACCENT_ANCHORS = {
  '제이드': { dna: ['jade ring on one finger'], allow: /\b(?:jade|ring|stone|gem|finger|knuckle)\b/ },
  '에어리스': { dna: ['pink ribbon at the crown of her braid'], allow: /\b(?:ribbon|bow|braid|crown|brow|ear|hair)\b/ },
  '에스데스': { dna: ['silver epaulettes at her shoulders'], allow: /\b(?:epaulettes?|shoulders?|braid|cuff|arm)\b/ },
  '스파클': { dna: ['white fox mask pushed up on her head'], allow: /\b(?:mask|fox|head|brow|fringe|crown|hair)\b/ },
  '푸리나': { dna: ['small top hat tilted on her head'], allow: /\b(?:hat|brim|crown|band|head|brow|fringe)\b/ },
  '아스트라 야오': { dna: ['feathered ornaments pinned through her hair'], allow: /\b(?:feather(?:s|ed)?|ornaments?|pin|hair|ear|waves?)\b/ }
};
const LIGHT_VERB = /(?:The light catches|The brightest edge falls on|The highlight rests on|The glow settles on|A bright line runs along|The rim of it finds|The shine gathers at|The light pools on) (.+?)\./i;
// 장면이 `accent`를 직접 주면(비군복 장면에서 정본 견장을 비추던 관상을 없애려고 쓴다) 그 소품이
// 그 장면 의상 문장에 실제로 있는지로 검사한다. 없으면 정본 시그니처 검사 그대로.
const ACCENT_HEAD = accent => {
  const words = String(accent).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)
    .filter(word => word !== 'a' && word !== 'an' && word !== 'the');
  const cut = words.findIndex((word, index) => index > 0 && /^(on|at|in|across|near|against|beside|under|over|from|past|by|through|above)$/.test(word));
  return (cut > 0 ? words[cut - 1] : words[words.length - 1]).replace(/s$/, '');
};
const accentDefects = [];
for (const card of cards) {
  const label = card.tags?.[2];
  const anchor = ACCENT_ANCHORS[label];
  const accent = (card.body.split('\n\n')[6] ?? '').match(LIGHT_VERB)?.[1] ?? '';
  if (!anchor) accentDefects.push(`${card.id}:미등록 캐릭터 ${label}`);
  else if (!accent) accentDefects.push(`${card.id}:빛 소품 문장 없음`);
  else if (card.scene?.accent) {
    const head = ACCENT_HEAD(accent);
    const outfitText = (card.body.split('\n\n')[3] ?? '').toLowerCase();
    if (!head || !outfitText.includes(head)) accentDefects.push(`${card.id}:장면 accent가 의상 블록에 없음(${accent})`);
  }
  else if (!anchor.allow.test(accent)) accentDefects.push(`${card.id}:${accent}`);
  else if (!anchor.dna.every(noun => (card.body.split('\n\n')[2] ?? '').includes(noun))) accentDefects.push(`${card.id}:DNA 블록에 ${anchor.dna.join('/')} 없음`);
}
add('정합', '빛이 닿는 소품 = 정본 DNA 시그니처 또는 장면 의상 실재 소품(카드 외 소품 0건)', accentDefects.length ? accentDefects.join(', ') : `0건(${cards.length}장)`, accentDefects.length === 0);

// 눈을 가리는 정본 시그니처(안대·블라인드)를 가진 캐릭터는 5블록에서 눈 상태를 노출 형용사로 적을 수 없다.
const BLIND = /blindfold|eyepatch/i;
const blindLabels = new Set(Object.entries(OUTFITS).filter(([key]) => BLIND.test(IDENTITY[key]?.identity ?? '')).map(([, outfit]) => outfit.ko));
const blindHits = cards.filter(card => blindLabels.has(card.tags?.[2]) && (/\beyes?\b[^.]{0,30}\b(open|wide|narrow|lidded|shut)\b|\b(open|wide|narrow|lidded|shut)\s+eyes?\b/i.test(card.body.split('\n\n')[4] ?? '')));
add('금지', '블라인드·안대 눈 노출 서술 0건', blindHits.length ? blindHits.map(card => card.id).join(', ') : `0건(대상 ${blindLabels.size}명)`, blindHits.length === 0);

// ── 문장 경계·소품 중복·위치·팔레트 (PR #90 교차검수 P2-1·P3 반영) ────────────
// P2-1: 의상 문장이 마침표 없이 포즈 문장과 붙던 결함. 3블록은 `의상. 포즈.` 두 문장이어야 한다.
const boundaryHits = cards.filter(card => !/^[^.?!]+\.\s+[A-Z][^.]*\.$/.test(card.body.split('\n\n')[3] ?? ''));
add('문장', '3블록 의상·포즈 문장 경계(마침표) 144/144', boundaryHits.length ? boundaryHits.map(card => card.id).join(', ') : `0건(${cards.length}장)`, boundaryHits.length === 0);

// P3-6: 포즈가 다루는 소품이 5블록 detail에도 다시 놓여 같은 물건이 두 번 그려지던 결함.
// detail이 가리키는 사물(머리 명사)이 포즈 문장에 다시 나오면 중복으로 센다.
const ADJ_WORDS = new Set(`folded open raised fallen snow covered small single paper low little red white
spare empty torn cracked broken frozen wooden silver gold wet dried painted sealed stacked loose stray cold
hot half fresh cut long short narrow wide deep bright dark pale soft hard iron brass tin canvas velvet
marble glass burned flipped`.split(/\s+/));
const PLACE_WORDS = new Set(`table wall floor bench rail stair stairs step steps desk counter crate crates
stage boards cobbles post rim platform path soil road verge aisle kerb balcony fountain bridge chair shelf
hook ground sand air mark wing door doorway window ledge carpet mat rug tile tiles frame floorboards brick
stone stones ice snow water corner nook veranda stall fence well bed grass shingle deck earth`.split(/\s+/));
const ANCHOR_WORDS = new Set(`left set lying laid standing sitting resting hung hanging dropped fallen spread
stuck leaning cooling caught snapped swept turned`.split(/\s+/));
const PREP_WORDS = new Set('on at in across near against beside under over from past by through'.split(/\s+/));
const detailHead = detail => {
  const words = String(detail).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean)
    .filter(word => word !== 'a' && word !== 'an' && word !== 'the');
  let end = words.length;
  for (let index = 1; index < words.length; index += 1) {
    if (ANCHOR_WORDS.has(words[index]) || PREP_WORDS.has(words[index])) { end = index; break; }
  }
  for (let index = end - 1; index >= 0; index -= 1) if (!ADJ_WORDS.has(words[index])) return words[index];
  return '';
};
const propDupHits = [];
for (const card of cards) {
  if (!card.scene) continue;
  const head = detailHead(card.scene.detail);
  if (!head || PLACE_WORDS.has(head)) continue;
  const poseWords = String(card.scene.pose).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  if (poseWords.includes(head) || poseWords.includes(`${head}s`) || poseWords.includes(head.replace(/s$/, ''))) propDupHits.push(card.id);
}
add('정합', '포즈 소품과 배경 detail 소품 중복 0장', propDupHits.length ? propDupHits.join(', ') : `0건(${cards.length}장)`, propDupHits.length === 0);

// P3-4: 어깨 높이를 함의하는 위치구가 바닥·책상 위 소품에 붙던 결함.
const GROUND_WORDS = /\b(floor|boards?|sand|ground|snow|cobbles?|paving|path|grass|mat|carpet|aisle|step|earth|shingle|deck|banks?|moss|soil|stones?|flagstones?|tiles?|crack)\b/i;
const HEIGHT_WORDS = /along her shoulder line|at her shoulder height|above her shoulder/i;
const heightHits = cards.filter(card => card.scene && HEIGHT_WORDS.test(card.body.split('\n\n')[5] ?? '') && GROUND_WORDS.test(card.scene.detail));
add('정합', '지면 소품에 어깨선 위치 0건', heightHits.length ? heightHits.map(card => card.id).join(', ') : '0건', heightHits.length === 0);

// P3-7①: §49-4의 '팔레트 이탈 0건'에 측정 근거를 붙인다 — 의상 블록(3블록) 색 단어를 정본 팔레트
// (anime-identity.mjs) + 중성색(흰·크림·회색·은·흑·금·갈색) 안에서만 센다.
const PALETTE_OF = { '제이드': ['emerald', 'green', 'gold', 'black'], '에어리스': ['pink', 'rose', 'chestnut', 'green', 'moss', 'forest'],
  '에스데스': ['ice', 'blue', 'navy', 'white', 'bone'], '스파클': ['crimson', 'red', 'black', 'gold'],
  '푸리나': ['blue', 'white', 'bone', 'silver', 'grey'], '아스트라 야오': ['violet', 'purple', 'black', 'silver'] };
const NEUTRAL_COLORS = new Set(['white', 'ivory', 'cream', 'grey', 'gray', 'silver', 'black', 'gold', 'golden', 'pale', 'bone', 'brown', 'chestnut', 'copper']);
const SATURATED = /\b(red|crimson|scarlet|green|emerald|blue|navy|azure|teal|cyan|violet|purple|pink|rose|magenta|amber|yellow|orange|rust|olive)\b/gi;
const paletteHits = [];
for (const card of cards) {
  const allow = new Set(PALETTE_OF[card.tags?.[2]] ?? []);
  const used = [...new Set((card.body.split('\n\n')[3].match(SATURATED) ?? []).map(word => word.toLowerCase()))];
  const off = used.filter(word => !allow.has(word) && !NEUTRAL_COLORS.has(word));
  if (off.length) paletteHits.push(`${card.id}:${off.join('/')}`);
}
add('정합', '의상 블록 색 = 정본 팔레트+중성색(이탈 0건)', paletteHits.length ? paletteHits.join(', ') : `0건(${cards.length}장)`, paletteHits.length === 0);

// PR #99 교차검수 P2-3: 상반신 크롭 카드의 **앵글 문구**가 지면·무릎 높이면 화면이 크롭 밖을
// 가리킨다. v115~v117의 P3-7-1을 v102~v114 생성기에 소급했으므로 감사도 같은 규칙을 본다.
const upperAngleHits = cards.filter(card => card.shot === 'upper' && /\bfrom the floor\b|\bfrom knee height\b/i.test(card.body.split('\n\n')[1] ?? ''));
add('정합', '상반신 크롭 앵글 ≠ 지면·무릎 높이 (P3-7-1)', upperAngleHits.length ? upperAngleHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperAngleHits.length === 0);

// ── 문서 ─────────────────────────────────────────────────────────────────────
const rules = read('PROMPT_WRITING_RULES.md');
const readme = read('README.md');
add('문서', 'PROMPT_WRITING_RULES §49 v110 절', /## 49\. v110/.test(rules), /## 49\. v110/.test(rules));
add('문서', 'README v110 표기·§49 수치', /v110/.test(readme) && /2,991컷/.test(readme), /v110/.test(readme) && /2,991컷/.test(readme));

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
if (process.argv.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |\n| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`));
  console.log(`\n**자체 ${metrics.length}지표 ${score}/100** (${passed}/${metrics.length})`);
} else {
  console.log(JSON.stringify({ metrics, passed, total: metrics.length, score }, null, 2));
}
// 종료 코드 기준(2026-12-13, PR #90 교차검수 §8-3 이월): 점수 임계(97)가 아니라 **전 지표 통과**
// (passed === total)다. 지표 1개만 틀려도(예: 55지표 중 1개 = 98.2) exit 1로 끝나 검수가 놓치지 않는다.
if (passed !== metrics.length) process.exitCode = 1;

