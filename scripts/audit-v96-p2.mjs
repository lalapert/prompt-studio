// v96 성인 60장 자체 검사 — 하린 교차검수 P2-1·P2-2·P2-3 보완 확인용(임시 스크립트).
// 실행: node scripts/audit-v96-p2.mjs
import { readFileSync } from 'node:fs';
import { ADULT_GENITAL_FORBIDDEN, V3_TRAP, V3_SLIP, V3_MISS, ADULT_SPREAD_LEGS, auditAdultCards, auditAdultNudity, auditGeneralCards, findDuplicates } from './invariants.mjs';
import { findWordJoinTrace, findPunctDefect } from './lib/wording.mjs';

const root = new URL('../src/', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const { ANIME_V96_WORKS, ANIME_V96_ADULT_WORKS } = load('prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
const general = ANIME_V96_WORKS.flatMap(work => work.anime);
const adult = ANIME_V96_ADULT_WORKS.flatMap(work => work.anime);

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

check(general.length === 582, `일반 582 아님(${general.length})`);
check(adult.length === 60, `성인 60 아님(${adult.length})`);
check(new Set(general.map(card => card.body)).size === general.length, '일반 본문 중복');
check(new Set(adult.map(card => card.body)).size === adult.length, '성인 본문 중복');
check(new Set(adult.map(card => card.title)).size === adult.length, '성인 제목 중복');

const CAMERA_3 = /(\d+)mm lens/;
for (const card of adult) {
  const blocks = card.body.split('\n\n');
  check(blocks.length === 8, `${card.id} 8블록 아님(${blocks.length})`);
  check(CAMERA_3.test(blocks[1]), `${card.id} 렌즈 mm 없음`);
  check(/the top of her hair|crown of her head/.test(blocks[1]), `${card.id} 위 크롭 끝점 없음`);
  check(/a point just above her knees|mid-thigh, above the knee|the middle of her thigh|both shoes and a strip|both boots with/.test(blocks[1]), `${card.id} 아래 크롭 끝점 없음`);
  check(/carrying the lens height|fixes the camera height|giving the lens its height/.test(blocks[1]), `${card.id} 시점 근거 면 없음`);
  check(/^Her (?:mouth|lips|head|look) /.test(blocks[4]), `${card.id} ⑤ 표정 자리 아님: ${blocks[4].slice(0, 40)}`);
  check(/^An anime illustration of /.test(blocks[2]), `${card.id} ③ DNA 자리 아님`);
  check(/[.] She /.test(blocks[3]), `${card.id} ④ 의상·포즈 자리 아님`);
  check(!/^The setting is /.test(blocks[3]), `${card.id} ④가 배경 문장`);
  check(!/The frame catches/.test(blocks[3]), `${card.id} ④에 프레임 문장`);
  check(card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1, `${card.id} 레벨 태그`);
  check(!ADULT_GENITAL_FORBIDDEN.test(card.body), `${card.id} 성기 어휘`);
  check(!V3_TRAP.test(card.body), `${card.id} 함정 어휘`);
  check(!V3_SLIP.test(card.body), `${card.id} slip`);
  check(!V3_MISS.test(card.body), `${card.id} 미스 패턴`);
  check(!ADULT_SPREAD_LEGS.test(card.body), `${card.id} 다리 벌림`);
  check(!findWordJoinTrace(card.body), `${card.id} 단어 접합 ${findWordJoinTrace(card.body)}`);
  check(!findPunctDefect(card.body), `${card.id} 구두점 ${JSON.stringify(findPunctDefect(card.body))}`);
  check(!/tasteful non-explicit framing/i.test(card.body), `${card.id} 성인 카드에 잠금 문구`);
}

// 장면 고유성 — 4~7블록(의상·포즈 / 표정 / 배경 / 빛) 전량.
const sceneKey = card => card.body.split('\n\n').slice(3, 7).join(' | ');
const uniqueScenes = new Set(adult.map(sceneKey));
check(uniqueScenes.size === adult.length, `장면 고유값 ${uniqueScenes.size}종/60장`);
const settings = new Set(adult.map(card => card.body.split('\n\n')[5]));
check(settings.size === adult.length, `배경 문장 고유값 ${settings.size}종/60장`);
const cameras = new Set(adult.map(card => card.body.split('\n\n')[1]));
check(cameras.size === adult.length, `카메라 문장 고유값 ${cameras.size}종/60장`);
const perChar = new Map();
for (const card of adult) perChar.set(card.category, (perChar.get(card.category) ?? 0) + 1);

check(auditAdultCards(adult.map(card => ({ ...card, body: card.body.replace(/\s+/g, ' ') }))) .length === 0, `auditAdultCards ${JSON.stringify(auditAdultCards(adult))}`);
check(auditAdultNudity(adult.map(card => ({ ...card, body: card.body.replace(/\s+/g, ' ') }))).length === 0, `auditAdultNudity ${JSON.stringify(auditAdultNudity(adult))}`);
check(auditGeneralCards(general.map(card => ({ ...card, body: card.body.replace(/\s+/g, ' ') }))).length === 0, `auditGeneralCards ${JSON.stringify(auditGeneralCards(general).slice(0, 5))}`);
check(findDuplicates([...general, ...adult]).length === 0, `ID·본문·제목 중복 ${JSON.stringify(findDuplicates([...general, ...adult]).slice(0, 5))}`);

// 8단어 겹침 — 신규 성인 60장 ↔ 기존 카탈로그 전체(v73·v75·v92·v93·v94·v95 포함)
const v73 = load('prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const v75 = load('prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const v92 = load('prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
const v93 = load('prompts-anime-v93.js', ['ANIME_V93_WORKS']);
const v94 = load('prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']);
const v95 = load('prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
const others = [
  ...v73.ANIME_V73_WORKS.flatMap(work => work.anime), ...v73.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime),
  ...v75.ANIME_V75_WORKS.flatMap(work => work.anime), ...v75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime),
  ...v92.ANIME_V92_WORKS.flatMap(work => work.anime), ...v92.ANIME_V92_ADULT_WORKS.flatMap(work => work.anime),
  ...v93.ANIME_V93_WORKS.flatMap(work => work.anime),
  ...v94.ANIME_V94_ADULT_WORKS.flatMap(work => work.anime),
  ...v95.ANIME_V95_ADULT_WORKS.flatMap(work => work.anime), ...v95.ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime)
];
const words = text => text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
const runsOf = text => {
  const list = words(text);
  const set = new Set();
  for (let i = 0; i + 8 <= list.length; i += 1) set.add(list.slice(i, i + 8).join(' '));
  return set;
};
const sceneOf = body => body.split('\n\n').slice(3, 7).join(' ').replace(/tasteful non-explicit framing[^.]*\./g, ' ');
const oldRuns = new Set();
for (const card of others) for (const run of runsOf(sceneOf(card.body))) oldRuns.add(run);
const overlaps = [];
const adultRuns = new Map();
for (const card of adult) {
  for (const run of runsOf(sceneOf(card.body))) {
    if (oldRuns.has(run)) overlaps.push(`${card.id}: ${run}`);
    if (adultRuns.has(run)) overlaps.push(`${card.id} ↔ ${adultRuns.get(run)}: ${run}`);
    else adultRuns.set(run, card.id);
  }
}
check(overlaps.length === 0, `8단어 겹침 ${overlaps.length}건 ${overlaps.slice(0, 6).join(' / ')}`);

console.log(JSON.stringify({
  ok: problems.length === 0,
  general: general.length,
  adult: adult.length,
  uniqueScenes: uniqueScenes.size,
  uniqueSettings: settings.size,
  uniqueCameras: cameras.size,
  byCharacter: Object.fromEntries([...perChar.entries()]),
  problems
}, null, 2));
if (problems.length) process.exitCode = 1;
