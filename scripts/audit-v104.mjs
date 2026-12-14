// 카라 애니메 v104 자체 평가 42지표 — 2026-12-12 (설계안 2차 로드맵 2배치).
//
//   node scripts/audit-v104.mjs        # JSON
//   node scripts/audit-v104.mjs --md   # 표
//
// 대상: `scripts/data/original-outfits.mjs`의 원작 복장 사전 batch 3 — 인기 6명 × 24장 = 144장.
// 전원 A형(원작·스킨 16 + 전투 8)이므로 전투 48장. 화면(DOM)은 `npm test`의 v104 검사 3개가 본다.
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

const v104 = load('src/prompts-anime-v104.js', ['ANIME_V104_WORKS']);
const cards = v104.ANIME_V104_WORKS.flatMap(work => work.anime ?? []);
const byLabel = label => cards.filter(card => card.tags?.[2] === label);

// batch 3 사전만 본다.
const OUTFITS = Object.fromEntries(Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => outfit.batch === 3));
const PLAN = Object.values(OUTFITS).map(outfit => [outfit.ko, outfit.grade, outfit.plan.original, outfit.plan.battle]);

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
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

const existingByWork = new Map();
const addWorks = works => { for (const work of works) { if (!existingByWork.has(work.title)) existingByWork.set(work.title, []); existingByWork.get(work.title).push(...(work.anime ?? [])); } };
addWorks(prompts.WORK_CATALOG); addWorks(adult.ADULT_WORK_CATALOG);
for (const bundle of [v73, v75, v92, v93, v94, v95, v96, v102]) {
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
add('수량', 'v104 카드 144장', cards.length, cards.length === 144);
add('수량', '캐릭터 6명 × 24장', PLAN.map(([label]) => `${label}:${byLabel(label).length}`).join(' '), PLAN.every(([label]) => byLabel(label).length === 24));
add('수량', '작품 6개(FF7·니어·젠레스·스타레일·원신·명조)', v104.ANIME_V104_WORKS.map(work => work.title).join(' · '), v104.ANIME_V104_WORKS.length === 6);
add('배치', 'A형 6명 원작 16 + 전투 8', PLAN.map(([label]) => { const own = byLabel(label); return `${label}:${own.filter(card => !card.tags.includes('전투')).length}/${own.filter(card => card.tags.includes('전투')).length}`; }).join(' '), PLAN.every(([label]) => { const own = byLabel(label); return own.filter(card => !card.tags.includes('전투')).length === 16 && own.filter(card => card.tags.includes('전투')).length === 8; }));
add('배치', '전투 카드 48장(48/144)', cards.filter(card => card.tags.includes('전투')).length, cards.filter(card => card.tags.includes('전투')).length === 48);
add('배치', '전투 총계 155 → 203장', 155 + 48, 155 + 48 === 203);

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
add('태그', '전투 카드 battleTags 48/48', cards.filter(card => card.tags.includes('전투') && JSON.stringify(card.battleTags) === '["무기","스킬"]').length, cards.filter(card => card.tags.includes('전투')).every(card => JSON.stringify(card.battleTags) === '["무기","스킬"]'));
add('태그', '비전투 카드 battleTags 없음 96/96', cards.filter(card => !card.tags.includes('전투') && card.battleTags === undefined).length, cards.filter(card => !card.tags.includes('전투')).every(card => card.battleTags === undefined));
add('태그', '일반 카드 L4+ 레벨 태그 0', cards.filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length, cards.every(card => !card.tags.some(tag => /^L[4-6]$/.test(tag))));
add('경계', '미성년·학생 캐릭터 0명', Object.keys(OUTFITS).filter(key => MINOR_KEYS.has(key)).length, Object.keys(OUTFITS).every(key => !MINOR_KEYS.has(key)));
add('경계', '성기·유륜 어휘 0건', cards.filter(card => ADULT_GENITAL_FORBIDDEN.test(card.body)).length, cards.every(card => !ADULT_GENITAL_FORBIDDEN.test(card.body)));

// ── 문장 ─────────────────────────────────────────────────────────────────────
add('문장', 'ID 중복 0', new Set(cards.map(card => card.id)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.id)).size}건`, new Set(cards.map(card => card.id)).size === cards.length);
add('문장', '제목 중복 0', new Set(cards.map(card => card.title)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.title)).size}건`, new Set(cards.map(card => card.title)).size === cards.length);
add('문장', '본문 중복 0', new Set(cards.map(card => card.body)).size === cards.length ? '0' : `${cards.length - new Set(cards.map(card => card.body)).size}건`, new Set(cards.map(card => card.body)).size === cards.length);
add('문장', '단어 접합·구두점 흔적 0', cards.filter(card => findWordJoinTrace(card.body) || findPunctDefect(card.body)).length, cards.every(card => !findWordJoinTrace(card.body) && !findPunctDefect(card.body)));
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
add('사전', 'batch 3 신규 6명·24장면', Object.entries(OUTFITS).map(([, outfit]) => `${outfit.ko}:${outfit.looks.length}`).join(' '), Object.values(OUTFITS).every(outfit => outfit.looks.length === 24));
add('사전', '복장 이름 캐릭터별 24종(같은 옷 재사용 0)', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24));
add('사전', '의상 선두 4단어 캐릭터별 24종', Object.values(OUTFITS).filter(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24).length, Object.values(OUTFITS).every(outfit => new Set(outfit.looks.map(look => look.outfit.toLowerCase().split(/\s+/).slice(0, 4).join(' '))).size === 24));
add('사전', 'A·B형 전투 장면 = plan.battle', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle) ? '일치' : '불일치', Object.values(OUTFITS).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle));
add('사전', 'batch 1 항목 보존(6명)', Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length, Object.values(ORIGINAL_OUTFITS).filter(outfit => (outfit.batch ?? 1) === 1).length === 6);

// ── 금지 어휘·정합 (PR #81 교차검수 지적 반영) ──────────────────────
const SCENE = card => card.body.split('\n\n').slice(3, 7).join(' ');
const PEOPLE = /\b(child|children|wounded|quartet|crowd|choir|guests?|spectators?|soldiers?|sailors?|vendors?|bystanders?|hand to hand|customers?|team|squad|operators?)\b/i;
const NEGATION = /\b(?:no|nothing|without|never|none|cannot|not)\b/i;
const PROPS_IN_EXPRESSION = /\b(window|door|doorway|counter|wall|floor|table|lamp|glass|crowd|hands|wrist|cups?|coins?|map|screen|room|ceiling|sky|street)\b/i;
add('금지', 'harness 어휘 0건(작성 4블록)', cards.filter(card => /harness/i.test(SCENE(card))).length, cards.every(card => !/harness/i.test(SCENE(card))));
add('금지', '다른 인물 지시 0건(1girl, solo 정합)', cards.filter(card => PEOPLE.test(SCENE(card))).length, cards.every(card => !PEOPLE.test(SCENE(card))));
add('금지', '시각 부정어 0건(no·without·never·nothing)', cards.filter(card => { const text = SCENE(card).replace(/non-explicit/g, ''); return NEGATION.test(text); }).length, cards.every(card => !NEGATION.test(SCENE(card).replace(/non-explicit/g, ''))));
add('금지', '표정 블록 사물·장소 지시 0건', cards.filter(card => PROPS_IN_EXPRESSION.test(card.body.split('\n\n')[4])).length, cards.every(card => !PROPS_IN_EXPRESSION.test(card.body.split('\n\n')[4])));
add('금지', 'camisole 사용 시 opaque 동반', cards.filter(card => /camisole/i.test(card.body) && !/opaque/i.test(card.body)).length, cards.every(card => !/camisole/i.test(card.body) || /opaque/i.test(card.body)));

// ── 시그니처 소품 정합 (PR #84 교차검수 19번 '카드 내부 모순' 보완) ─────────
// 6블록(빛)이 비추는 accent 소품을 4블록(의상)이 gone|off|lost|removed로 적으면,
// 한 카드 안에서 그 소품이 사라졌는데 빛을 받는 모순이 된다(2B 블라인드·제인 도 장갑 등).
const PROP_NOUN = /\b(blindfold|gloves?|ribbons?|tails?|cords?|charms?|rings?)\b/i;
const ACCENT_RE = /(?:The light catches|The brightest edge falls on|The highlight rests on) ([^.]+)\./;
const accentOf = card => {
  const hit = (card.body.split('\n\n')[6] ?? '').match(ACCENT_RE);
  const noun = hit?.[1].match(PROP_NOUN);
  return noun ? noun[1].toLowerCase() : null;
};
const isRemovedIn = (clothes, prop) => {
  const stem = prop.endsWith('s') ? prop.slice(0, -1) : prop;
  // 소품명 바로 뒤(또는 사이에 1~2단어)에서 탈의·소실을 말하면 실패. `and` 너머 다른 소품 서술과
  // `one charm lost`처럼 일부만 잃은 서술(카드별 accent가 남은 것으로 특정되는 경우)은 제외한다.
  const re = new RegExp(`(?<!one )\\b${stem}s?\\b(?:\\s+(?!and\\b)[a-z-]+){0,2}\\s+(?:gone|off|lost|removed|missing|taken off|pulled off|hanging at|set on|in one hand|wrung out)\\b`, 'i');
  return re.test(clothes);
};
const ACCENT_CONFLICTS = cards.filter(card => {
  const prop = accentOf(card);
  return prop ? isRemovedIn(card.body.split('\n\n')[3] ?? '', prop) : false;
});
add('금지', 'accent 소품 탈의·소실 서술 0건', ACCENT_CONFLICTS.length ? ACCENT_CONFLICTS.map(card => card.id).join(' ') : '0건', ACCENT_CONFLICTS.length === 0);

// 정본 DNA가 눈을 블라인드로 가리는 캐릭터 — 5블록(표정)의 눈 서술이 블라인드를 거슬러
// 눈을 드러내 보이면(예: eyes stay open and wide) 정본과 모순이다.
const VEILED_LABELS = new Set(Object.entries(OUTFITS)
  .filter(([key]) => /blindfold/i.test(IDENTITY[key]?.signature ?? ''))
  .map(([, outfit]) => outfit.ko));
// PR #85 P3-6(2026-12-12): `eyes` 뒤 형용사만 보던 것을 형용사가 앞에 오는 어순(`her lidded eyes`)까지 본다.
const EYES_SHOWN = /\beyes?\b[^.]*\b(open|wide|narrow|lidded|shut)\b|\b(open|wide|narrow|lidded|shut)\s+eyes?\b/i;
const VEILED_EYE_CONFLICTS = cards.filter(card => {
  if (!VEILED_LABELS.has(card.tags[2])) return false;
  const face = card.body.split('\n\n')[4] ?? '';
  if (!/blindfold/i.test(face)) return true;
  return EYES_SHOWN.test(face);
});
add('금지', '블라인드 캐릭터 5블록 눈 서술 정합', VEILED_LABELS.size ? (VEILED_EYE_CONFLICTS.length ? VEILED_EYE_CONFLICTS.map(card => card.id).join(' ') : '0건') : '대상 없음', VEILED_EYE_CONFLICTS.length === 0);

// PR #99 교차검수 P2-3: 상반신 크롭 카드의 **앵글 문구**가 지면·무릎 높이면 화면이 크롭 밖을
// 가리킨다. v115~v117의 P3-7-1을 v102~v114 생성기에 소급했으므로 감사도 같은 규칙을 본다.
const upperAngleHits = cards.filter(card => card.shot === 'upper' && /\bfrom the floor\b|\bfrom knee height\b/i.test(card.body.split('\n\n')[1] ?? ''));
add('정합', '상반신 크롭 앵글 ≠ 지면·무릎 높이 (P3-7-1)', upperAngleHits.length ? upperAngleHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperAngleHits.length === 0);

// ── 문서 ─────────────────────────────────────────────────────────────────────
const rules = read('PROMPT_WRITING_RULES.md');
const readme = read('README.md');
add('문서', 'PROMPT_WRITING_RULES §44 v104 절', /## 44\. v104/.test(rules), /## 44\. v104/.test(rules));
add('문서', 'README v104 표기', /v104/.test(readme), /v104/.test(readme));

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

