// v90 확정 장면 고정표 생성기 — `scripts/data/anime-v73-scene-lock.mjs`.
//
// 2026-12-10 하린 교차 검수(지표 26·27 실패): v91 생성기가 v73 일반 카드 675장을 다시 조립하면서
// 장소 태그·제목·장면·카메라·표정이 644장에서 밀렸다. 화면 필터(장소 태그)와 카드 번호가
// 가리키는 장면은 이미지를 뽑아 둔 사용자에게 그대로 남아야 하므로, v90(main 9af0c46)의
// 그 여섯 값을 표로 떠서 v91 생성기가 그대로 쓰게 한다.
//
//   node scripts/lock-anime-v73-scenes.mjs                 # origin/main 기준으로 표를 다시 만든다
//   node scripts/lock-anime-v73-scenes.mjs --ref 9af0c46   # 특정 커밋 기준
//   node scripts/lock-anime-v73-scenes.mjs --check         # 표가 기준 커밋과 같은지만 확인(쓰지 않음)
//
// 표에 담는 값: 제목 · 장소 태그(tags[3]) · shot · 카메라(②) · 표정(⑤) · 배경(⑥) · 소품.
// DNA(③) · 의상(④) · 조명(⑦)은 v91이 새로 쓰는 블록이라 담지 않는다.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { PLACES } from './data/anime-v73-scenes.mjs';

const root = new URL('../', import.meta.url);
const args = process.argv.slice(2);
const refIndex = args.indexOf('--ref');
const ref = refIndex >= 0 ? args[refIndex + 1] : 'origin/main';
const check = args.includes('--check');

const git = (...command) => execFileSync('git', command, { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const source = git('show', `${ref}:src/prompts-anime-v73.js`);
const { ANIME_V73_WORKS } = new Function(`${source}; return { ANIME_V73_WORKS };`)();

const PROPS = [...new Set(PLACES.flatMap(place => place.props))].sort((a, b) => b.length - a.length);
const propOf = text => PROPS.find(prop => text.includes(prop)) ?? '';

// 2026-12-11 하린 교차검수 P2-8: v90 카메라 문장에 원래 있던 `squarely on on a 50mm lens`를 하나로 되돌린다.
// 번들(src/prompts-anime-v73.js)도 `scripts/fix-word-joins.mjs`의 'on 중복' 규칙으로 같은 19장을 고쳤다.
// `side-on on`·`ribbon on`처럼 원래 정상인 자리는 앞 글자가 붙임표·글자라 건드리지 않는다.
const noDoubleOn = text => text.replace(/(?<![-\w])on on\b/gi, 'on');

const lock = {};
for (const work of ANIME_V73_WORKS) {
  for (const card of work.anime ?? []) {
    if (!/^KA-[A-Z0-9]+G\d+$/.test(card.id)) continue;
    const blocks = card.body.split('\n\n');
    if (blocks.length !== 8) throw new Error(`${card.id} 8블록 아님(${blocks.length})`);
    lock[card.id] = {
      title: card.title,
      tag: card.tags[3],
      shot: card.shot,
      camera: noDoubleOn(blocks[1]),
      expression: blocks[4],
      setting: blocks[5],
      prop: propOf(blocks[3])
    };
  }
}

// v92(2026-12-10 성민 님 지시): 호시노는 `a small girl` 표현을 지우고 6.5등신으로 고정했고,
// 내려다보는 하이앵글에서 머리가 커 보이던 두 컷(05·09)의 카메라를 눈높이·턱높이로 내렸다.
// 표를 다시 떠도 이 두 값은 v92 값으로 되돌린다.
const V92_CAMERA_FIX = {
  'KA-HOSHINOG05': 'From the far side at eye level with a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, with the bicycle at her elbow carrying the lens height.',
  'KA-HOSHINOG09': 'An arm length out at eye level with a 28mm lens, framing from the crown of her head to the middle of her thigh; the torii base at her hip fixes the camera height.'
};
for (const [id, camera] of Object.entries(V92_CAMERA_FIX)) if (lock[id]) lock[id].camera = camera;

const ids = Object.keys(lock).sort();
const body = ids.map(id => `  ${JSON.stringify(id)}: ${JSON.stringify(lock[id])}`).join(',\n');
const file = `// v90 확정 장면 고정표 — scripts/lock-anime-v73-scenes.mjs 가 생성한다. 직접 고치지 말 것.
// 기준 커밋: ${ref} (${git('rev-parse', '--short', ref).trim()})
// 제목·장소 태그·shot·카메라(②)·표정(⑤)·배경(⑥)·소품을 v90 그대로 못 박는다.
// DNA(③)·의상(④)·조명(⑦)은 v91이 새로 쓰므로 여기에 없다.
// v92: 호시노 05·09 카메라만 눈높이·턱높이로 내렸다(V92_CAMERA_FIX).

export const ANIME_V73_SCENE_LOCK = {
${body}
};
`;

const target = new URL('scripts/data/anime-v73-scene-lock.mjs', root);
if (check) {
  const current = readFileSync(target, 'utf8');
  const ok = current.replace(/^\/\/ 기준 커밋: .*$/m, '') === file.replace(/^\/\/ 기준 커밋: .*$/m, '');
  console.log(JSON.stringify({ ok, cards: ids.length, ref }, null, 2));
  if (!ok) process.exitCode = 1;
} else {
  writeFileSync(target, file);
  console.log(JSON.stringify({ written: target.pathname, cards: ids.length, ref, bytes: file.length }, null, 2));
}
