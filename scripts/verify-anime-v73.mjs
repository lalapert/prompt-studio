// 카라 애니메 v73(675장) 재집필 검증 — 장면·카메라 3층·shot 정합성·중복.
//
// 2026-12-09 v78: 675장을 8블록 개별 장면으로 다시 쓰면서 넣은 검사.
//  ① shot 값과 카메라 크롭 끝점 일치(불일치 0)
//  ② 카메라 문장 3층(거리·앵글·렌즈·크롭 위/아래·시점 근거) 충족
//  ③ 같은 캐릭터 안 / 같은 배경 안 8단어 겹침 0쌍
//  ④ 장소 문장 전부 다름(같은 배경 문장 공유 0)
//
// 사용: node scripts/verify-anime-v73.mjs   (위반이 있으면 exit 1)
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/prompts-anime-v73.js', import.meta.url), 'utf8');
const { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS } = new Function(`${source}; return { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS };`)();
const { DISTANCES, ANGLES, LENSES } = await import('./data/anime-v73-scenes.mjs');

const general = ANIME_V73_WORKS.flatMap(work => work.anime.map(card => ({ ...card, work: work.title })));
const rewritten = general.filter(card => /^KA-/.test(card.id));
const outside = general.filter(card => !/^KA-/.test(card.id));
const adult = ANIME_V73_ADULT_WORKS.flatMap(work => work.anime);

const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const words = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runs = text => {
  const list = words(text);
  const set = new Set();
  for (let i = 0; i + 8 <= list.length; i += 1) set.add(list.slice(i, i + 8).join(' '));
  return set;
};
const shared = (a, b) => {
  let count = 0;
  for (const run of a) if (b.has(run)) count += 1;
  return count;
};

const violations = [];
const cameraSentences = new Map();
const settings = new Map();
const sceneSets = new Map();

for (const card of rewritten) {
  const blocks = card.body.split('\n\n');
  if (blocks.length !== 8) violations.push({ id: card.id, reason: `8블록 아님(${blocks.length})` });
  const camera = blocks[1] ?? '';
  const scene = [blocks[3], blocks[4], blocks[5], blocks[6]].join(' ').split(LOCK).join(' ');
  sceneSets.set(card.id, runs(scene));
  cameraSentences.set(card.id, camera);

  // ① shot ↔ 크롭 끝점
  const lower = camera.toLowerCase();
  const cropOk = card.shot === 'full'
    ? /both (shoes|boots)/.test(lower)
    : card.shot === 'upper'
      ? /(knee|thigh)/.test(lower)
      : /throat/.test(lower);
  if (!cropOk) violations.push({ id: card.id, reason: `shot ${card.shot} ↔ 크롭 끝점 불일치` });
  if (card.shot === 'full' && /(above the knee|mid-thigh|throat)/.test(lower)) violations.push({ id: card.id, reason: '전신인데 상반신 크롭' });
  if (card.shot === 'upper' && /both (shoes|boots)/.test(lower)) violations.push({ id: card.id, reason: '상반신인데 전신 크롭' });

  // ② 카메라 3층
  const hasDistance = DISTANCES.some(distance => camera.startsWith(distance));
  const hasAngle = ANGLES.some(angle => camera.includes(angle.phrase));
  const hasLens = LENSES.some(lens => camera.includes(`${lens}mm`));
  const hasTop = /(top of her hair|crown of her head)/.test(lower);
  const hasBottom = /(both (shoes|boots)|knee|thigh|throat)/.test(lower);
  const hasEvidence = /(carrying the lens height|giving the lens its height|fixes the camera height)/.test(camera);
  if (!(hasDistance && hasAngle && hasLens && hasTop && hasBottom && hasEvidence)) {
    violations.push({ id: card.id, reason: `카메라 3층 미충족(거리 ${hasDistance}·앵글 ${hasAngle}·렌즈 ${hasLens}·위 ${hasTop}·아래 ${hasBottom}·근거 ${hasEvidence})` });
  }

  // ④ 배경 문장
  const settingKey = `${blocks[5]}`;
  settings.set(settingKey, (settings.get(settingKey) ?? 0) + 1);
}

// ③ 같은 캐릭터·같은 배경 안 8단어 겹침 0쌍
const byCategory = new Map();
const bySetting = new Map();
for (const card of rewritten) {
  const list = byCategory.get(card.category) ?? [];
  list.push(card);
  byCategory.set(card.category, list);
  const key = card.body.split('\n\n')[5];
  const group = bySetting.get(key) ?? [];
  group.push(card);
  bySetting.set(key, group);
}
const pairCheck = (groups, label) => {
  for (const [key, list] of groups) {
    for (let a = 0; a < list.length; a += 1) {
      for (let b = a + 1; b < list.length; b += 1) {
        const overlap = shared(sceneSets.get(list[a].id), sceneSets.get(list[b].id));
        if (overlap > 0) violations.push({ id: `${list[a].id}·${list[b].id}`, reason: `${label}(${key}) 8단어 겹침 ${overlap}` });
      }
    }
  }
};
pairCheck(byCategory, '같은 캐릭터');
pairCheck(bySetting, '같은 배경');

// 전체 쌍 분포(참고값)
let globalMax = 0;
let globalPairs = 0;
{
  const list = rewritten.map(card => sceneSets.get(card.id));
  for (let a = 0; a < list.length; a += 1) {
    for (let b = a + 1; b < list.length; b += 1) {
      const overlap = shared(list[a], list[b]);
      if (overlap > 0) globalPairs += 1;
      if (overlap > globalMax) globalMax = overlap;
    }
  }
}

const report = {
  ok: violations.length === 0,
  rewritten: rewritten.length,
  outsideRewritten: outside.length,
  adult: adult.length,
  uniqueSettings: settings.size,
  duplicateSettingSentences: [...settings.values()].filter(count => count > 1).length,
  uniqueCameraSentences: new Set([...cameraSentences.values()]).size,
  globalMaxRunOverlap: globalMax,
  globalPairsWithOverlap: globalPairs,
  violations
};
console.log(JSON.stringify({ ...report, violations: violations.slice(0, 40) }, null, 2));
if (!report.ok) process.exitCode = 1;
