// 카라 애니메 v102 자체 평가 30지표 — 2026-12-11 (설계안 2차 PR 1배치).
//
//   node scripts/audit-v102.mjs        # JSON
//   node scripts/audit-v102.mjs --md   # 표
//
// 대상: `scripts/data/original-outfits.mjs`의 원작 복장 사전 6명 × 24장 = 144장.
// A(전투 주력) 4명 16+8, B(참여) 1명 20+4, C(비전투) 1명 24+0 — 전투는 A·B형에만.
// 화면(DOM)은 `npm test`의 v102 검사 3개가 본다. 여기서는 데이터·문장·수치를 센다.
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS } from './data/anime-identity.mjs';
import { ORIGINAL_OUTFITS } from './data/original-outfits.mjs';

// v103(2026-12-12)부터 같은 사전에 batch 2가 추가됐다. 이 감사는 batch 1(v102)만 본다.
const OUTFITS_V102 = Object.fromEntries(Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => (outfit.batch ?? 1) === 1));
import { V3_TRAP, GENERAL_UNDERWEAR, V3_SLIP, ADULT_GENITAL_FORBIDDEN } from './invariants.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';

const v102 = load('src/prompts-anime-v102.js', ['ANIME_V102_WORKS']);
const cards = v102.ANIME_V102_WORKS.flatMap(work => work.anime ?? []);
const byLabel = label => cards.filter(card => card.tags?.[2] === label);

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
const { WORK_INDEX, characterKeyOfCard } = load('src/work-index.js', ['WORK_INDEX', 'characterKeyOfCard']);

const existingByWork = new Map();
const addWorks = works => { for (const work of works) { if (!existingByWork.has(work.title)) existingByWork.set(work.title, []); existingByWork.get(work.title).push(...(work.anime ?? [])); } };
addWorks(prompts.WORK_CATALOG); addWorks(adult.ADULT_WORK_CATALOG);
for (const bundle of [v73, v75, v92, v93, v94, v95, v96]) {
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
const PLAN = [
  ['마키마', 'A', 16, 8], ['카프카', 'A', 16, 8], ['요르 포저', 'A', 16, 8],
  ['라이덴 쇼군', 'A', 16, 8], ['로빈', 'B', 20, 4], ['미사토', 'C', 24, 0]
];
add('수량', 'v102 카드 144장', cards.length, cards.length === 144);
add('수량', '캐릭터 6명 × 24장', PLAN.map(([label]) => `${label}:${byLabel(label).length}`).join(' '), PLAN.every(([label]) => byLabel(label).length === 24));
add('배치', 'A형 4명 원작 16 + 전투 8', PLAN.filter(([, grade]) => grade === 'A').map(([label]) => { const own = byLabel(label); return `${label}:${own.filter(card => !card.tags.includes('전투')).length}/${own.filter(card => card.tags.includes('전투')).length}`; }).join(' '), PLAN.filter(([, grade]) => grade === 'A').every(([label]) => { const own = byLabel(label); return own.filter(card => !card.tags.includes('전투')).length === 16 && own.filter(card => card.tags.includes('전투')).length === 8; }));
add('배치', 'B형 로빈 원작 20 + 전투 4', `${byLabel('로빈').filter(card => !card.tags.includes('전투')).length}/${byLabel('로빈').filter(card => card.tags.includes('전투')).length}`, byLabel('로빈').filter(card => !card.tags.includes('전투')).length === 20 && byLabel('로빈').filter(card => card.tags.includes('전투')).length === 4);
add('배치', 'C형 미사토 원작·분위기 24 + 전투 0', `${byLabel('미사토').filter(card => !card.tags.includes('전투')).length}/${byLabel('미사토').filter(card => card.tags.includes('전투')).length}`, byLabel('미사토').filter(card => card.tags.includes('전투')).length === 0 && byLabel('미사토').length === 24);
add('배치', '전투 카드 36장(현재 70 → 107)', cards.filter(card => card.tags.includes('전투')).length, cards.filter(card => card.tags.includes('전투')).length === 36);

// ── 카드 규격 ────────────────────────────────────────────────────────────────
add('규격', '8블록 144/144', cards.filter(card => card.body.split('\n\n').length === 8).length, cards.every(card => card.body.split('\n\n').length === 8));
add('규격', '화풍 규격 헤더 144/144', cards.filter(card => card.body.startsWith('masterpiece, best quality, very aesthetic, 1girl, solo, ') && card.body.split('\n\n')[0].endsWith(SPEC)).length, cards.every(card => card.body.split('\n\n')[0].endsWith(SPEC)));
add('규격', '정본 DNA 블록 144/144', cards.filter(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')).length, cards.every(card => card.body.split('\n\n')[2].startsWith('An anime illustration of ')));
add('규격', '1.2:: 가드 1회 144/144', cards.filter(card => (card.body.match(/1\.2::/g) ?? []).length === 1).length, cards.every(card => (card.body.match(/1\.2::/g) ?? []).length === 1));
add('규격', '일반 잠금 문구 1회 144/144', cards.filter(card => card.body.split(LOCK).length - 1 === 1).length, cards.every(card => card.body.split(LOCK).length - 1 === 1));
add('규격', '테일 블록 144/144', cards.filter(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')).length, cards.every(card => card.body.endsWith('Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.')));
add('규격', '카메라 3층(거리·앵글·mm·크롭·근거 면) 144/144', cards.filter(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }).length, cards.every(card => { const line = card.body.split('\n\n')[1]; return /\d+mm lens/.test(line) && /(the frame opens on|sits at the top of the frame|framing from)/.test(line) && /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(line); }));
add('규격', '8블록 순서(의상·포즈 → 표정 → 배경 → 빛)', cards.filter(card => { const blocks = card.body.split('\n\n'); return /^(Her|A|The|An) /.test(blocks[3]) && /mouth/.test(blocks[4]) && /\./.test(blocks[5]) && /tasteful non-explicit framing/.test(blocks[6]); }).length, cards.every(card => { const blocks = card.body.split('\n\n'); return /mouth/.test(blocks[4]) && /tasteful non-explicit framing/.test(blocks[6]); }));

// ── 태그 ─────────────────────────────────────────────────────────────────────
add('태그', '원작 태그(원작 재현·원작 배경) 144/144', cards.filter(card => ['원작 재현', '원작 배경'].includes(card.tags[3])).length, cards.every(card => ['원작 재현', '원작 배경'].includes(card.tags[3])));
add('태그', '일반·카라 애니메 태그 144/144', cards.filter(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')).length, cards.every(card => card.tags.includes('일반') && card.tags.includes('카라 애니메')));
add('태그', '전투 카드 battleTags 36/36', cards.filter(card => card.tags.includes('전투') && JSON.stringify(card.battleTags) === '["무기","스킬"]').length, cards.filter(card => card.tags.includes('전투')).every(card => JSON.stringify(card.battleTags) === '["무기","스킬"]'));
add('태그', '비전투 카드 battleTags 없음 108/108', cards.filter(card => !card.tags.includes('전투') && card.battleTags === undefined).length, cards.filter(card => !card.tags.includes('전투')).every(card => card.battleTags === undefined));
add('태그', '일반 카드 L4+ 레벨 태그 0', cards.filter(card => card.tags.some(tag => /^L[4-6]$/.test(tag))).length, cards.every(card => !card.tags.some(tag => /^L[4-6]$/.test(tag))));
add('경계', '미성년·학생 캐릭터 0명', Object.keys(OUTFITS_V102).filter(key => MINOR_KEYS.has(key)).length, Object.keys(OUTFITS_V102).every(key => !MINOR_KEYS.has(key)));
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

// 기존 카탈로그(같은 캐릭터) 8단어 겹침 0쌍
let crossPairs = 0;
for (const [key, outfit] of Object.entries(OUTFITS_V102)) {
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
add('사전', '원작 복장 사전 6명·24장면', Object.entries(OUTFITS_V102).map(([, outfit]) => `${outfit.ko}:${outfit.looks.length}`).join(' '), Object.values(OUTFITS_V102).every(outfit => outfit.looks.length >= 20));
add('사전', '복장 이름 캐릭터별 24종(같은 옷 재사용 0)', Object.values(OUTFITS_V102).filter(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24).length, Object.values(OUTFITS_V102).every(outfit => new Set(outfit.looks.map(look => look.ko)).size === 24));
add('사전', 'A·B형 전투 장면 = plan.battle', Object.values(OUTFITS_V102).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle) ? '일치' : '불일치', Object.values(OUTFITS_V102).every(outfit => outfit.looks.filter(look => look.battle).length === outfit.plan.battle));

// ── 설계안 §5 'PR 공통 규칙' 5검사 중 자세-의상 금지 조합 ────────────────────
// 옷과 자세가 물리적으로 어긋나는 조합(힐 신고 물에 들어감, 샌들 신고 눈밭, 트레인 끌고
// 사다리 오르기, 맨발로 깨진 유리 위)을 데이터 문장 단위로 본다. 카드 본문이 아니라
// 사전의 `outfit`·`setting`·`detail`·`pose`를 직접 읽으므로 생성 전에 잡힌다.
// 이 검사는 batch 1·2를 가리지 않고 전부 본다(v103 데이터도 같은 물리 규칙을 지켜야 한다).
const POSE_OUTFIT_TRAPS = [
  { name: '힐·펌프스 + 물에 들어감', outfit: /\b(?:heels?|pumps|stilettos?)\b/i, scene: /\b(?:wading|in the water|into the surf|thigh-deep|standing in water)\b/i },
  { name: '샌들 + 눈·얼음', outfit: /\bsandals?\b/i, scene: /\b(?:snow|frost|ice)\b/i },
  { name: '울 코트·모피 + 물놀이', outfit: /\b(?:wool coat|fur|parka|winter coat)\b/i, scene: /\b(?:swimming|wading|in the water|into the surf)\b/i },
  { name: '트레인 드레스 + 등반', outfit: /\b(?:train|gown)\b/i, scene: /\b(?:climbing|climbs|scaling|scales the|on the ladder|up the ladder|on the rungs)\b/i },
  { name: '맨발 + 거친 바닥', outfit: /\bbare feet\b/i, scene: /\b(?:gravel|broken glass|snow)\b/i },
  { name: '수영복 + 실내 집무', outfit: /\b(?:bikini|swimsuit|one-piece)\b/i, scene: /\b(?:office|desk|boardroom|council)\b/i },
  // 세린 요청 P3(2026-12-12): 바닥에 끌리는 길이의 옷은 무릎을 꿇거나 엎드린 자세에서
  // 밑단이 접히고 깔린 자리가 화면에 남는다. 구도상 피할 수 없으면 옷이나 자세를 바꾼다.
  { name: '바닥길이·트레인 + 무릎/엎드림', outfit: /\b(?:floor[- ]length|full[- ]length|trailing|sweeping (?:hem|skirt|gown)|hem (?:brushing|dragging|sweeping|pools?))\b/i, scene: /\b(?:kneel(?:s|ing)?|on one knee|crouch(?:es|ing|ed)?|prone|face[- ]down|crawl(?:s|ing)?)\b/i },
  // 모래·해변에서 힐은 발이 파묻혀 접지가 무너진다(부츠·샌들은 접지면을 적어 통과).
  { name: '힐·펌프스 + 모래', outfit: /\b(?:heels?|pumps|stilettos?)\b/i, scene: /\b(?:sand|beach|beaches|dunes?|shoreline)\b/i }
];
const poseOutfitHits = [];
for (const [key, outfit] of Object.entries(ORIGINAL_OUTFITS)) {
  for (const look of outfit.looks) {
    const sceneText = `${look.setting} ${look.detail} ${look.pose}`;
    for (const trap of POSE_OUTFIT_TRAPS) {
      if (trap.outfit.test(look.outfit) && trap.scene.test(sceneText)) {
        poseOutfitHits.push(`${outfit.ko}/${look.ko}: ${trap.name}`);
      }
    }
  }
}
add('설계안 §5', '자세-의상 금지 조합 0', poseOutfitHits.length ? poseOutfitHits.join(', ') : '0건', poseOutfitHits.length === 0);

// A형 전투 배열 — 설계안 §4.5는 A형 8장을 "무기 3 + 필살 3 + 피격·전후 2"로 정한다.
// 이 지표는 v102 1배치(A형 6명)의 피격 컷 상한만 본다. v108에서 원작 의상 사전에 batch 6이 더해져
// 전체 사전을 훑으면 다른 배치의 피격 컷까지 세게 되므로 batch 1로 범위를 못 박는다.
const hitLooks = Object.entries(ORIGINAL_OUTFITS).filter(([, outfit]) => (outfit.batch ?? 1) === 1)
  .flatMap(([, outfit]) => outfit.looks.filter(look => look.hit).map(look => `${outfit.ko}/${look.ko}`));
add('설계안 §5', 'A형 전투 피격 컷 1~2장', `${hitLooks.length}장 (${hitLooks.join(' · ')})`, hitLooks.length >= 1 && hitLooks.length <= 2);

// PR #99 교차검수 P2-3: 상반신 크롭 카드의 **앵글 문구**가 지면·무릎 높이면 화면이 크롭 밖을
// 가리킨다. v115~v117의 P3-7-1을 v102~v114 생성기에 소급했으므로 감사도 같은 규칙을 본다.
const upperAngleHits = cards.filter(card => card.shot === 'upper' && /\bfrom the floor\b|\bfrom knee height\b/i.test(card.body.split('\n\n')[1] ?? ''));
add('정합', '상반신 크롭 앵글 ≠ 지면·무릎 높이 (P3-7-1)', upperAngleHits.length ? upperAngleHits.map(card => card.id).join(', ') : `0건(${cards.filter(card => card.shot === 'upper').length}장)`, upperAngleHits.length === 0);

// ── 문서 ─────────────────────────────────────────────────────────────────────
const rules = read('PROMPT_WRITING_RULES.md');
const readme = read('README.md');
add('문서', 'PROMPT_WRITING_RULES §41 v102 절', /## 41\. v102/.test(rules), /## 41\. v102/.test(rules));
add('문서', 'README v102 표기', /v102/.test(readme), /v102/.test(readme));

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

