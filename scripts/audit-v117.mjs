// 카라 애니메 v117 자체 평가 — 2026-12-14 (설계안 3차 로드맵 마지막 10배치, 3명/72장).
//
//   node scripts/audit-v117.mjs        # JSON
//   node scripts/audit-v117.mjs --md   # 표
//
// 대상: `scripts/data/original-outfits.mjs`의 원작 복장 사전 batch 15 — 3명 × 24장 = 72장.
// 칸로지 미츠리·코쵸 시노부(귀멸의 칼날)·호시노 아이(최애의 아이) C형 24장씩, 전투 0장.
// 3명 전원이 미성년·학생 정본 명단(MINOR_KEYS)이라 작중 의장·일상만 쓴다. 화면(DOM)은 `npm test`의 v117 검사가 본다.
//
// v116의 지표를 그대로 이어받고, PR #96 교차검수 P3 소형 4건을 지표로 고정한다 —
//   P3-1 §55-1 원작 번호 01~24 표기 · P3-2 표정 풀 관사 `an open smile` ·
//   P3-3 카드 파일 머리 주석 템플릿 정합 · P3-4 `camera-pair` 주석 ②와 ALLOWED_PLANES.above 일치.
// 종료 코드는 `score < 97`이 아니라 **`passed !== total`** — 지표 1개만 틀려도 exit 1.
import { readFileSync, readdirSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, signatureIsPlural } from './data/anime-identity.mjs';
import { ORIGINAL_OUTFITS } from './data/original-outfits.mjs';
import { V3_TRAP, GENERAL_UNDERWEAR, V3_SLIP, ADULT_GENITAL_FORBIDDEN } from './invariants.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';
import { detailPropOverlap, outfitPropOverlap } from './lib/prop-words.mjs';
import { cameraPairDefect } from './lib/camera-pair.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';

const v117 = load('src/prompts-anime-v117.js', ['ANIME_V117_WORKS']);
const cards = v117.ANIME_V117_WORKS.flatMap(work => work.anime ?? []);
const byLabel = label => cards.filter(card => card.tags?.[2] === label);

// batch 15 사전만 본다.
const OUTFITS = Object.fromEntries(Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 15));
const PLAN = [
  ['미츠리', 'C', 24, 0], ['시노부', 'C', 24, 0], ['호시노 아이', 'C', 24, 0]
];
// 배치 진행 순서(미츠리 → 시노부 → 호시노 아이)를 고정한다.
const OUTFIT_ORDER = ['kanroji-mitsuri', 'shinobu-kocho', 'hoshino-ai'];
// 미성년·학생 경계는 정본 명단(MINOR_KEYS)과 데이터의 금지 태그 세 항목을 함께 본다.
// 10배치 3명은 전원 정본 명단에 있고, 데이터도 금지 태그 세 항목을 들고 있다.
const MINORS = PLAN.map(([label]) => label).filter(label => {
  const key = Object.keys(OUTFITS).find(item => OUTFITS[item].ko === label);
  return MINOR_KEYS.has(key) || (OUTFITS[key]?.forbidden ?? []).length === 3;
});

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
const v109 = load('src/prompts-anime-v109.js', ['ANIME_V109_WORKS']);
const v110 = load('src/prompts-anime-v110.js', ['ANIME_V110_WORKS']);
const v111 = load('src/prompts-anime-v111.js', ['ANIME_V111_WORKS']);
const v112 = load('src/prompts-anime-v112.js', ['ANIME_V112_WORKS']);
const v113 = load('src/prompts-anime-v113.js', ['ANIME_V113_WORKS']);
const v114 = load('src/prompts-anime-v114.js', ['ANIME_V114_WORKS']);
const v115 = load('src/prompts-anime-v115.js', ['ANIME_V115_WORKS']);
const v116 = load('src/prompts-anime-v116.js', ['ANIME_V116_WORKS']);
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

const existingByWork = new Map();
const addWorks = works => { for (const work of works) { if (!existingByWork.has(work.title)) existingByWork.set(work.title, []); existingByWork.get(work.title).push(...(work.anime ?? [])); } };
addWorks(prompts.WORK_CATALOG); addWorks(adult.ADULT_WORK_CATALOG); addWorks(v114.ANIME_V114_WORKS); addWorks(v115.ANIME_V115_WORKS); addWorks(v116.ANIME_V116_WORKS);
for (const bundle of [v73, v75, v92, v93, v94, v95, v96, v102, v103, v104, v105, v106, v108, v109, v110, v111, v112, v113]) {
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
add('수량', 'v117 카드 72장', cards.length, cards.length === 72);
add('수량', '캐릭터 3명 × 24장', PLAN.map(([label]) => `${label}:${byLabel(label).length}`).join(' '), PLAN.every(([label]) => byLabel(label).length === 24));
add('수량', '작품 2개(귀멸의 칼날·최애의 아이)', v117.ANIME_V117_WORKS.map(work => `${work.title}:${work.anime.length}`).join(' · '), v117.ANIME_V117_WORKS.length === 2);
add('배치', 'C형 3명 24+0', PLAN.map(([label]) => { const own = byLabel(label); return `${label}:${own.filter(card => !card.tags.includes('전투')).length}/${own.filter(card => card.tags.includes('전투')).length}`; }).join(' '), PLAN.every(([label, , original, battle]) => { const own = byLabel(label); return own.filter(card => !card.tags.includes('전투')).length === original && own.filter(card => card.tags.includes('전투')).length === battle; }));
add('배치', '전투 카드 0장(C형 3명, design §4.5)', cards.filter(card => card.tags.includes('전투')).length, cards.filter(card => card.tags.includes('전투')).length === 0);
// PR #95 교차검수 P3-2: 총계를 산수 상수(`607 + 48`)로 통과시키지 않고 카탈로그에서 센다.
// 이전 배치 카탈로그(v116 제외: 기본·성인·v73~v115)의 전투 태그를 직접 세고, v116 8장을 더한다.
const isBattleCard = card => (card.tags ?? []).includes('전투');
const priorBattle = [...existingByWork.values()].reduce((sum, list) => sum + list.filter(isBattleCard).length, 0);
const batchBattle = cards.filter(isBattleCard).length;
const catalogBattle = [...existingByWork.values()].reduce((sum, list) => sum + list.filter(isBattleCard).length, 0) + batchBattle;
add('배치', '전투 총계 = 이전 카탈로그 실측 + v117 0장', `${priorBattle} + ${batchBattle} = ${catalogBattle}`, priorBattle === 663 && batchBattle === 0 && catalogBattle === 663);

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
add('규격', '8블록 72/72', cards.filter(card => card.body.split('\n\n').length === 8).length, cards.every(card => card.body.split('\n\n').length === 8));
add('규격', '화풍 규격 헤더 72/72', cards.filter(card => card.body.startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, ') && card.body.split('\n\n')[0].endsWith(SPEC)).length, cards.every(card => card.body.split('\n\n')[0].endsWith(SPEC)));
add('규격', '정본 DNA 블록 72/72', cards.filter(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')).length, cards.every(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')));
add('규격', '1.2:: 가드 1회 72/72', cards.filter(card => (card.body.match(/1\.2::/g) ?? []).length === 1).length, cards.every(card => (card.body.match(/1\.2::/g) ?? []).length === 1));
add('규격', '일반 잠금 문구 1회 72/72', cards.filter(card => card.body.split(LOCK).length - 1 === 1).length, cards.every(card => card.body.split(LOCK).length - 1 === 1));
add('규격', '테일 블록 72/72', cards.filter(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')).length, cards.every(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')));
add('규격', '카메라 3층(거리·앵글·mm·크롭·근거 면) 72/72', cards.filter(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }).length, cards.every(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }));
add('규격', '8블록 순서(의상·포즈 → 표정 → 배경 → 빛)', cards.filter(card => { const blocks = card.body.split('\n\n'); return /mouth/.test(blocks[4]) && /tasteful non-explicit framing/.test(blocks[6]); }).length, cards.every(card => { const blocks = card.body.split('\n\n'); return /mouth/.test(blocks[4]) && /tasteful non-explicit framing/.test(blocks[6]); }));

// ── 태그 ─────────────────────────────────────────────────────────────────────
add('태그', '원작 태그(원작 재현·원작 배경) 72/72', cards.filter(card => ['원작 재현', '원작 배경'].includes(card.tags[3])).length, cards.every(card => ['원작 재현', '원작 배경'].includes(card.tags[3])));
add('태그', '일반·카라 애니메 태그 72/72', cards.filter(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')).length, cards.every(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')));
add('태그', '전투 카드 battleTags 8/8', cards.filter(card => card.tags.includes('전투') && JSON.stringify(card.battleTags) === '["무기","스킬"]').length, cards.filter(card => card.tags.includes('전투')).every(card => JSON.stringify(card.battleTags) === '["무기","스킬"]'));
add('태그', '비전투 카드 battleTags 없음 72/72', cards.filter(card => !card.tags.includes('전투') && card.battleTags === undefined).length, cards.filter(card => !card.tags.includes('전투')).every(card => card.battleTags === undefined));
add('태그', '일반 카드 L4+ 레벨 태그 0', cards.filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length, cards.every(card => !card.tags.some(tag => /^L[4-6]$/.test(tag))));
add('경계', '미성년·학생 3명은 작중 의장·일상만(노출·유혹 연출 0)', MINORS.join('·') || '0명', MINORS.length === 3 && MINORS.every(label => { const own = byLabel(label); const key = Object.keys(OUTFITS).find(k => OUTFITS[k].ko === label); return OUTFITS[key].forbidden.length === 3 && own.every(card => !/\b(?:bikini|swimsuit|swimwear|lingerie|nightgown|nude|naked|topless|cleavage|panties)\b/i.test(card.body)); }));
// PR #94 교차검수 P3-7-3: 정본 명단 등록을 문서 문구가 아니라 **코드**로 확인한다(6명 전부 + 명단 35명).
const minorCodeHits = OUTFIT_ORDER.filter(key => MINOR_KEYS.has(key));
add('경계', '정본 미성년 명단 코드 확인 3/3 (P3-7-3)', `${minorCodeHits.length}/3 · 명단 ${MINOR_KEYS.size}명`, minorCodeHits.length === 3 && MINOR_KEYS.size === 35);
add('경계', '미성년 옷자락 들림 어휘 0건', cards.filter(card => /\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)).length, cards.every(card => !/\b(?:dress lifting|lifting at the hem|hem lifting|cloak lifting)\b/i.test(card.body)));
add('경계', '성기·유륜 어휘 0건', cards.filter(card => ADULT_GENITAL_FORBIDDEN.test(card.body)).length, cards.every(card => !ADULT_GENITAL_FORBIDDEN.test(card.body)));

// ── 문장 ─────────────────────────────────────────────────────────────────────
add('문장', 'ID 중복 0', new Set(cards.map(card => card.id)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.id)).size}건`, new Set(cards.map(card => card.id)).size === cards.length);
add('문장', '제목 중복 0', new Set(cards.map(card => card.title)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.title)).size}건`, new Set(cards.map(card => card.title)).size === cards.length);
add('문장', '본문 중복 0', new Set(cards.map(card => card.body)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.body)).size}건`, new Set(cards.map(card => card.body)).size === cards.length);
// 인접 중복 단어(`tumbling past past her`) — PR #88 교차검수 권고를 그대로 유지한다.
const ADJACENT_DUP = /\b([a-z]+)\s+\1\b/i;
add('문장', '단어 접합·구두점·인접 중복 흔적 0', cards.filter(card => findWordJoinTrace(card.body) || findPunctDefect(card.body) || ADJACENT_DUP.test(card.body)).length, cards.every(card => !findWordJoinTrace(card.body) && !findPunctDefect(card.body) && !ADJACENT_DUP.test(card.body)));
add('문장', 'v3 함정 어휘·일반 속옷·slip 어휘 0', cards.filter(card => V3_TRAP.test(card.body) || GENERAL_UNDERWEAR.test(card.body) || V3_SLIP.test(card.body)).length, cards.every(card => !V3_TRAP.test(card.body) && !GENERAL_UNDERWEAR.test(card.body) && !V3_SLIP.test(card.body)));

// PR #91 교차검수 P3-1: 카드 정본 가드 문장의 주어-동사 수 일치.
// v112 카드가 모두 템플릿(복수 → `are … pieces`)과 같은지 보고, 카탈로그 전체에서 복수 시그니처 +
// `is … signature piece` 문장이 남아 있는지 다시 센다(전 배치 카드 파일 스캔).
const agreementOk = (label, body) => {
  const key = Object.keys(OUTFITS).find(item => OUTFITS[item].ko === label);
  const entry = IDENTITY[key];
  if (!entry) return false;
  const plural = signatureIsPlural(entry.signature);
  const piece = `${entry.signature.charAt(0).toUpperCase()}${entry.signature.slice(1)}`;
  const dna = body.split('\n\n')[2] ?? '';
  return plural
    ? dna.includes(`${piece} are her own signature pieces on every card.`) && !dna.includes(`${piece} is her own signature piece on every card.`)
    : dna.includes(`${piece} is her own signature piece on every card.`);
};
add('문장', '시그니처 주어-동사 수 일치 72/72 (P3-1)', cards.filter(card => agreementOk(card.tags?.[2], card.body)).length, cards.every(card => agreementOk(card.tags?.[2], card.body)));
const pluralEntries = Object.entries(IDENTITY).filter(([, entry]) => signatureIsPlural(entry.signature));
const cardFiles = readdirSync(new URL('../src/', import.meta.url)).filter(file => /^prompts-anime-.*\.js$/.test(file));
const staleAgreement = [];
for (const file of cardFiles) {
  const source = read(`src/${file}`);
  for (const [, entry] of pluralEntries) {
    const piece = `${entry.signature.charAt(0).toUpperCase()}${entry.signature.slice(1)}`;
    if (source.includes(`${piece} is her own signature piece on every card.`)) staleAgreement.push(`${file}:${piece}`);
  }
}
add('문장', '카탈로그 전체 복수 시그니처 + 단수 동사 0건 (P3-1)', staleAgreement.length ? staleAgreement.slice(0, 5).join(', ') : `0건(${pluralEntries.length}명 기준)`, staleAgreement.length === 0);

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
add('사전', 'batch 15 신규 3명·24장면', Object.entries(OUTFITS).map(([, outfit]) => `${outfit.ko}:${outfit.looks.length}`).join(' '), Object.values(OUTFITS).every(outfit => outfit.looks.length === 24));
add('사전', '복장 이름 캐릭터별 24종(같은 옷 재사용 0)', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24));
add('사전', '의상 선두 4단어 캐릭터별 24종', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24));
add('사전', '전투 장면 = plan.battle', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle) ? '일치' : '불일치', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle));
add('사전', '3차 10배치 3명(미츠리·시노부·호시노 아이)', Object.entries(OUTFITS).map(([key, outfit]) => `${outfit.ko}(${key})`).join(' · '), OUTFIT_ORDER.every(key => OUTFITS[key]));
for (const [batch, name] of [[1, 'batch 1'], [2, 'batch 2'], [3, 'batch 3'], [4, 'batch 4'], [5, 'batch 5'], [6, 'batch 6'], [7, 'batch 7'], [8, 'batch 8'], [9, 'batch 9'], [10, 'batch 10'], [11, 'batch 11'], [12, 'batch 12'], [13, 'batch 13'], [14, 'batch 14']]) {
  const count = Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === batch).length;
  add('사전', `${name} 항목 보존(6명)`, count, count === 6);
}

// ── 금지 어휘·정합 (v102~v111 교차검수 지적 반영) ────────────────────────────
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
// 7블록의 '빛이 그 소품에 닿는다'와 충돌한다. v112 6명의 시그니처를 모두 검사한다.
const SIGNATURE_PIECES = {
  '미츠리': ['green-tipped braid'], '시노부': ['butterfly hair ornament'], '호시노 아이': ['star-shaped gleam']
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
  '미츠리': { dna: ['the green-tipped braid falling over one shoulder'], allow: /\b(?:braid|tips?|hair|head|brow|fringe|ends?|chest)\b/ },
  '시노부': { dna: ['a butterfly hair ornament at the back of her head'], allow: /\b(?:butterfly|ornament|hair|head|nape|brow|fringe|ends?)\b/ },
  '호시노 아이': { dna: ['star-shaped pupils'], allow: /\b(?:gleam|eyes?|pupils?|star-shaped|hair|brow|fringe|ends?|hairband)\b/ }
};
const LIGHT_VERB = /(?:The light catches|The brightest edge falls on|The highlight rests on|The glow settles on|A bright line runs along|The rim of it finds|The shine gathers at|The light pools on) (.+?)\./i;
// 장면이 `accent`를 직접 주면 그 소품이 그 장면 의상 문장에 실제로 있는지로 검사한다.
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
add('정합', '빛이 닿는 소품 = 정본 DNA 시그니처 또는 장면 의상 실재 소품(카드 외 소품 0건)', accentDefects.length ? accentDefects.slice(0, 8).join(', ') : `0건(${cards.length}장)`, accentDefects.length === 0);

// 눈을 가리는 정본 시그니처(안대·블라인드)를 가진 캐릭터는 5블록에서 눈 상태를 노출 형용사로 적을 수 없다.
const BLIND = /blindfold|eyepatch/i;
const blindLabels = new Set(Object.entries(OUTFITS).filter(([key]) => BLIND.test(IDENTITY[key]?.identity ?? '')).map(([, outfit]) => outfit.ko));
const blindHits = cards.filter(card => blindLabels.has(card.tags?.[2]) && (/\beyes?\b[^.]{0,30}\b(open|wide|narrow|lidded|shut)\b|\b(open|wide|narrow|lidded|shut)\s+eyes?\b/i.test(card.body.split('\n\n')[4] ?? '')));
add('금지', '블라인드·안대 눈 노출 서술 0건', blindHits.length ? blindHits.map(card => card.id).join(', ') : `0건(대상 ${blindLabels.size}명)`, blindHits.length === 0);

// ── 문장 경계·소품 중복·위치·팔레트 (PR #90·#91 교차검수 과제) ───────────────
// 3블록은 `의상. 포즈.` 두 문장이어야 한다(생성기가 마침표를 보장).
const boundaryHits = cards.filter(card => !/^[^.?!]+\.\s+[A-Z][^.]*\.$/.test(card.body.split('\n\n')[3] ?? ''));
add('문장', '3블록 의상·포즈 문장 경계(마침표) 72/72', boundaryHits.length ? boundaryHits.map(card => card.id).join(', ') : `0건(${cards.length}장)`, boundaryHits.length === 0);

// P3-6(PR #90): `detail`의 **내용 명사 전체**가 포즈와 겹치면 같은 사물이 두 번 그려진다.
const propDupHits = [];
for (const card of cards) {
  if (!card.scene) { propDupHits.push(`${card.id}:장면 없음`); continue; }
  const overlap = detailPropOverlap(card.scene);
  if (overlap.length) propDupHits.push(`${card.id}:${overlap.join('/')}`);
}
add('정합', '포즈↔detail 소품 중복 0장(내용 명사 전체 기준)', propDupHits.length ? propDupHits.slice(0, 8).join(', ') : `0건(${cards.length}장)`, propDupHits.length === 0);

// P3-4/5(PR #91): 의상 블록과 background `detail`이 같은 물건을 두 번 그리는 경우(모자 2개·배낭 2개).
const outfitDupHits = [];
for (const card of cards) {
  if (!card.scene) { outfitDupHits.push(`${card.id}:장면 없음`); continue; }
  const overlap = outfitPropOverlap(card.scene);
  if (overlap.length) outfitDupHits.push(`${card.id}:${overlap.join('/')}`);
}
add('정합', '의상↔detail 같은 소품 중복 0장 (P3-4/5)', outfitDupHits.length ? outfitDupHits.slice(0, 8).join(', ') : `0건(${cards.length}장)`, outfitDupHits.length === 0);

// P3-4(PR #90): 어깨 높이를 함의하는 위치구가 바닥·책상 위 소품에 붙던 결함.
const GROUND_WORDS = /\b(floor|boards?|sand|ground|snow|cobbles?|paving|path|grass|mat|carpet|aisle|step|earth|shingle|deck|banks?|moss|soil|stones?|flagstones?|tiles?|crack)\b/i;
const HEIGHT_WORDS = /along her shoulder line|at her shoulder height|above her shoulder/i;
const heightHits = cards.filter(card => card.scene && HEIGHT_WORDS.test(card.body.split('\n\n')[5] ?? '') && GROUND_WORDS.test(card.scene.detail));
add('정합', '지면 소품에 어깨선 위치 0건', heightHits.length ? heightHits.map(card => card.id).join(', ') : '0건', heightHits.length === 0);

// P3-2(PR #91): 상반신 크롭 카드의 카메라 높이 근거가 지면·발밑이면 안 되고,
// 소품 위치 어구도 발·무릎 높이를 쓰면 화면 밖을 가리킨다.
const UPPER_GROUND = /\b(floor|floorboards|sand|gravel|ground|cobbles?|paving|path|grass|mat|carpet|aisle|steps?|earth|shingle|deck|dock|soil|stones?|tiles?|boards?|asphalt|pavement|planks?|snow|ice|water)\b|\bboots?\b|\bshoes?\b|\btoes\b|\bheels\b/i;
const upperGroundHits = cards.filter(card => {
  if (card.shot !== 'upper') return false;
  const line = card.body.split('\n\n')[1];
  const plane = line.slice(line.lastIndexOf(';') + 1);
  return UPPER_GROUND.test(plane);
});
add('정합', '상반신 크롭 카메라 높이 근거 ≠ 지면·발밑', upperGroundHits.length ? upperGroundHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperGroundHits.length === 0);
const LOWER_BODY = /\b(?:foot|feet|knee|knees|boots?|shoes?|toes|heels|ankles?)\b/i;
const upperPlacementHits = cards.filter(card => card.shot === 'upper' && LOWER_BODY.test(card.body.split('\n\n')[5] ?? ''));
add('정합', '상반신 크롭 소품 위치 ≠ 발·무릎 높이 (P3-2)', upperPlacementHits.length ? upperPlacementHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperPlacementHits.length === 0);
// PR #94 교차검수 P3-7-1: 상반신 크롭 카드의 **앵글 문구**도 지면·무릎 높이를 쓰면 안 된다.
// v102~v114에 이 규칙이 없어 73장(v114 11장)이 근거 면과 앵글 높이를 다르게 말했다.
const upperAngleHits = cards.filter(card => card.shot === 'upper' && /\bfrom the floor\b|\bfrom knee height\b/i.test(card.body.split('\n\n')[1] ?? ''));
add('정합', '상반신 크롭 앵글 ≠ 지면·무릎 높이 (P3-7-1)', upperAngleHits.length ? upperAngleHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperAngleHits.length === 0);
// PR #95 교차검수 P3-1: 상반신만 보던 앵글↔근거 면 지표를 **전신까지** 넓힌다.
// 앵글이 지면·무릎·허리라고 했는데 근거 면이 어깨·가슴(또는 그 위)이면 한 문장이 카메라 높이를
// 두 번 다르게 말한다. `scripts/lib/camera-pair.mjs`의 같은 함수를 생성기·감사가 함께 쓴다.
const pairHits = cards.map(card => [card.id, cameraPairDefect(card.body.split('\n\n')[1] ?? '')]).filter(([, defect]) => defect);
add('정합', '앵글 높이 ↔ 근거 면 높이 짝 위반 0건(전신 포함, P3-1)', pairHits.length ? pairHits.slice(0, 8).map(([id, defect]) => `${id}:${defect}`).join(', ') : `0건(${cards.length}장)`, pairHits.length === 0);

// 팔레트: 의상 블록(3블록) 색 단어를 정본 팔레트(anime-identity.mjs) + 중성색 안에서만 센다.
const NEUTRAL_COLORS = new Set(['white', 'ivory', 'cream', 'grey', 'gray', 'silver', 'black', 'gold', 'golden', 'pale', 'bone', 'brown', 'chestnut', 'copper', 'blonde']);
// PR #98 교차검수 P3-3: `plum`(21장)·`lime`(7장)·`maroon`(1장)이 색 목록 밖이라
// 지표가 "이탈 0건"이라 적어도 이 색들은 사실상 미검사였다. 목록에 넣어 실제로 검사한다.
const SATURATED = /\b(red|crimson|scarlet|green|emerald|blue|navy|azure|teal|cyan|violet|purple|pink|rose|magenta|amber|yellow|orange|rust|olive|plum|maroon|lime|catmint)\b/gi;
// 팔레트에 없는 이름이지만 원작 의상 색으로 쓰는 파생색은 정본 팔레트의 **같은 계열**이 있을 때만 허용한다.
// (plum=자주빛 분홍 · maroon=적갈 · lime=연두 · catmint=박하빛 연두)
const COLOR_FAMILY = {
  plum: ['pink', 'rose', 'violet', 'purple', 'magenta'],
  maroon: ['red', 'crimson', 'scarlet', 'rose', 'pink'],
  lime: ['green', 'emerald'],
  catmint: ['green', 'emerald', 'mint']
};
const paletteOf = key => new Set((IDENTITY[key]?.palette ?? []).flatMap(item => String(item).toLowerCase().split(/\s+/)));
const paletteHits = [];
for (const card of cards) {
  const key = Object.keys(OUTFITS).find(item => OUTFITS[item].ko === card.tags?.[2]);
  const allow = new Set([...paletteOf(key ?? ''), ...NEUTRAL_COLORS]);
  const used = [...new Set((card.body.split('\n\n')[3].match(SATURATED) ?? []).map(word => word.toLowerCase()))];
  // 파생색(plum·lime·maroon·catmint)은 정본 팔레트의 같은 계열 색이 있으면 통과(아래 지표에서 따로 계측).
  const off = used.filter(word => !allow.has(word) && !(COLOR_FAMILY[word] ?? []).some(base => allow.has(base)));
  if (off.length) paletteHits.push(`${card.id}:${off.join('/')}`);
}
add('정합', '의상 블록 색 = 정본 팔레트+중성색(이탈 0건)', paletteHits.length ? paletteHits.slice(0, 8).join(', ') : `0건(${cards.length}장)`, paletteHits.length === 0);
// PR #98 교차검수 P3-3: 파생색(plum·lime·maroon·catmint)도 같은 계열이 팔레트에 있어야 통과한다.
// 목록에 넣기만 하고 검사 지표를 따로 두지 않으면 어떤 색이 몇 장에서 걸렸는지 셀 수 없다.
const DERIVED = ['plum', 'lime', 'maroon', 'catmint'];
const derivedUse = {};
const derivedOff = [];
for (const card of cards) {
  const key = Object.keys(OUTFITS).find(item => OUTFITS[item].ko === card.tags?.[2]);
  const allow = new Set([...paletteOf(key ?? ''), ...NEUTRAL_COLORS]);
  const used = [...new Set((card.body.split('\n\n')[3].match(SATURATED) ?? []).map(word => word.toLowerCase()))]
    .filter(word => DERIVED.includes(word));
  if (!used.length) continue;
  for (const word of used) {
    derivedUse[word] = (derivedUse[word] ?? 0) + 1;
    const family = COLOR_FAMILY[word] ?? [];
    if (!allow.has(word) && !family.some(base => allow.has(base))) derivedOff.push(`${card.id}:${word}`);
  }
}
const derivedSummary = DERIVED.filter(word => derivedUse[word]).map(word => `${word} ${derivedUse[word]}장`).join(' · ') || '0장';
add('정합', '파생색(plum/lime/maroon/catmint) 팔레트 계열 검사(이탈 0건, P3-3)',
  derivedOff.length ? derivedOff.slice(0, 8).join(', ') : `0건(${derivedSummary})`, derivedOff.length === 0);

// ── 문서 ─────────────────────────────────────────────────────────────────────
const rules = read('PROMPT_WRITING_RULES.md');
const readme = read('README.md');
add('문서', 'PROMPT_WRITING_RULES §56 v117 절', /## 56\. v117/.test(rules), /## 56\. v117/.test(rules));
add('문서', '§56에 미성년 3명 경계·PR #96 P3 소형 4건 반영 표', /MINOR_KEYS/.test(rules) && /P3-1/.test(rules), /MINOR_KEYS/.test(rules) && /P3-1/.test(rules));
add('문서', '3차 로드맵 완료 갱신(54명 → 57명/1,368장)', /57명\/1,368장/.test(rules), /57명\/1,368장/.test(rules));
add('문서', 'README v117 표기·3,927컷', /v117/.test(readme) && /3,927컷/.test(readme), /v117/.test(readme) && /3,927컷/.test(readme));
add('문서', '감사 종료 코드 기준(passed !== total) 문서화', /passed !== total/.test(rules), /passed !== total/.test(rules));
// PR #96 교차검수 P3 4건을 지표로 고정한다.
add('P3', 'P3-1 §55-1 원작 번호 01~24(리오 01~16) 표기', /원작 번호는 이번 카드에서 01부터/.test(rules) && !/모두 원작 21~44/.test(rules), /원작 번호는 이번 카드에서 01부터/.test(rules) && !/모두 원작 21~44/.test(rules));
const v116Source = read('src/prompts-anime-v116.js');
const v117Source = read('src/prompts-anime-v117.js');
add('P3', 'P3-2 표정 풀 관사 `a open` 0건', /a open (?:smile|look|word)/.test(v116Source) || /a open (?:smile|look|word)/.test(v117Source) ? '발견' : '0건', !/a open (?:smile|look|word)/.test(v116Source) && !/a open (?:smile|look|word)/.test(v117Source));
add('P3', 'P3-3 카드 파일 머리 주석 템플릿 정합', /카라 애니메\(v117\)/.test(v117Source) && /마지막 10배치/.test(v117Source) && /카라 애니메\(v116\)/.test(v116Source) && /9배치/.test(v116Source), /카라 애니메\(v117\)/.test(v117Source) && /마지막 10배치/.test(v117Source) && /카라 애니메\(v116\)/.test(v116Source) && /9배치/.test(v116Source));
const pairSource = read('scripts/lib/camera-pair.mjs');
add('P3', 'P3-4 camera-pair 주석 ② ↔ ALLOWED_PLANES.above 일치', /above: \['hip', 'body', 'over'\]/.test(pairSource), /above: \['hip', 'body', 'over'\]/.test(pairSource));

// 이월 이식: `audit-v102`~`audit-v106`에는 인접 중복 단어 검사가 없었다. 이 감사가 그 카드 파일까지 본다.
const CARRY_FILES = ['v102', 'v103', 'v104', 'v105', 'v106'];
const carryDefects = [];
for (const version of CARRY_FILES) {
  const source = read(`src/prompts-anime-${version}.js`);
  const bodies = [...source.matchAll(/body: "((?:[^"\\]|\\.)*)"/g)].map(match => match[1]);
  const hits = bodies.filter(body => ADJACENT_DUP.test(body)).length;
  if (hits) carryDefects.push(`${version}:${hits}`);
}
add('이월', 'audit-v102~v106 인접 중복 검사 이식(0건)', carryDefects.length ? carryDefects.join(', ') : `0건(${CARRY_FILES.length}개 파일)` , carryDefects.length === 0);

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
if (process.argv.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |\n| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`));
  console.log(`\n**자체 ${metrics.length}지표 ${score}/100** (${passed}/${metrics.length})`);
} else {
  console.log(JSON.stringify({ metrics, passed, total: metrics.length, score }, null, 2));
}
// 종료 코드 기준: 점수 임계(97)가 아니라 **전 지표 통과**(passed === total)다.
if (passed !== metrics.length) process.exitCode = 1;
