// v98 적용 전/후 카드 본문 블록 비교 — DNA 블록과 헤더 작품 표기만 바뀌었는지 확인한다.
// 사용: node scripts/check-identity-preserved.mjs <이전 파일 디렉터리>   (예: /workspace/ps-v96)
import { readFileSync } from 'node:fs';

const previousRoot = process.argv[2];
if (!previousRoot) {
  console.error('사용: node scripts/check-identity-preserved.mjs <이전 체크아웃 경로>');
  process.exit(2);
}

const FILES = [
  ['prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['prompts-anime-v93.js', ['ANIME_V93_WORKS']],
  ['prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']],
  ['prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']],
  ['prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']]
];

const load = (dir, file, names) => {
  const source = readFileSync(`${dir}/src/${file}`, 'utf8');
  return new Function(`${source}; return { ${names.join(', ')} };`)();
};

const cardsOf = bundle => Object.values(bundle).flatMap(works => works.flatMap(work => work.anime ?? []))
  .map(card => ({ id: card.id, title: card.title, tags: card.tags, shot: card.shot, body: card.body }));

let compared = 0;
let dnaOnly = 0;
const problems = [];
for (const [file, names] of FILES) {
  const before = new Map(cardsOf(load(previousRoot, file, names)).map(card => [card.id, card]));
  const after = new Map(cardsOf(load('.', file, names)).map(card => [card.id, card]));
  for (const [id, next] of after) {
    const prev = before.get(id);
    if (!prev) { problems.push(`${id}: 이전에 없던 카드`); continue; }
    compared += 1;
    if (prev.title !== next.title) problems.push(`${id}: 제목 변경`);
    if (JSON.stringify(prev.tags) !== JSON.stringify(next.tags)) problems.push(`${id}: 태그 변경`);
    if (prev.shot !== next.shot) problems.push(`${id}: shot 변경`);
    const a = prev.body.split('\n\n');
    const b = next.body.split('\n\n');
    if (a.length !== b.length) { problems.push(`${id}: 블록 수 ${a.length}→${b.length}`); continue; }
    let diffs = 0;
    for (let i = 0; i < a.length; i += 1) {
      if (a[i] === b[i]) continue;
      if (i === 0) {
        // 헤더: 작품 표기만 바뀌어야 한다.
        const strip = text => text.replace(/^(masterpiece, best quality, very aesthetic, (?:1girl, solo|1boy, 1girl(?:, hetero)?), [^,]+?, )[^,]+,/, '$1<WORK>,');
        if (strip(a[i]) === strip(b[i])) { diffs += 1; continue; }
        problems.push(`${id}: 헤더의 작품 표기 외 변경`);
      } else if (/anime illustration of /i.test(a[i])) {
        diffs += 1;
      } else {
        problems.push(`${id}: ${i + 1}번 블록(장면·의상·조명) 변경`);
      }
    }
    if (diffs === 1 || diffs === 2) dnaOnly += 1;
    if (diffs === 0) problems.push(`${id}: 바뀐 블록 없음`);
  }
}

const summary = {
  ok: problems.length === 0,
  comparedCards: compared,
  onlyDnaAndWorkChanged: dnaOnly,
  problems: problems.slice(0, 20),
  problemCount: problems.length
};
console.log(JSON.stringify(summary, null, 2));
if (!summary.ok) process.exitCode = 1;
