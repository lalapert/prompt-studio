// 카드 본문의 치환 흔적(단어 접합·중복어) 수선 — 2026-12-10 v91 보완.
//
// 하린 교차 검수(지표 29)가 v91 커밋에서 13건을 잡았다. 원인은 목선 가드 일괄 치환이
// 단어 경계를 지키지 않은 것이다. 이 스크립트는 scripts/lib/wording.mjs 의 규칙(모두 \b 사용)을
// 카탈로그 파일에 그대로 적용하고, 결과를 다시 검사해 남은 흔적을 보고한다.
//
//   node scripts/fix-word-joins.mjs          # 고친다
//   node scripts/fix-word-joins.mjs --check  # 고치지 않고 남은 흔적만 센다(있으면 exit 1)
import { readFileSync, writeFileSync } from 'node:fs';
import { GUARD_REWRITES, findWordJoinTrace } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const FILES = [
  'src/prompts.js', 'src/prompts-adult.js', 'src/prompts-upload.js', 'src/prompts-wallpaper.js',
  'src/prompts-anime-v73.js', 'src/prompts-anime-v75.js', 'src/prompts-oc-v76.js',
  // 2026-12-11 하린 교차검수 P2-8: v92~v96 번들이 빠져 있어 `on on`을 이 수선이 놓쳤다.
  'src/prompts-anime-v92.js', 'src/prompts-anime-v93.js', 'src/prompts-anime-v94.js',
  'src/prompts-anime-v95.js', 'src/prompts-anime-v96.js'
];
// 일반 규칙으로는 어색해지는 두 문장만 따로 다듬는다(겹쳐 입은 옷은 `over`, 옷 주름은 `in`).
const CONTEXT_FIXES = [
  ['with the collar open and a dark gray vest', 'with the collar open over a dark gray vest'],
  ['with the collar open and clean crisp folds', 'with the collar open in clean crisp folds'],
  // `fully buttoned`를 빼면서 `,.`가 남은 자리(VERAA12) — 쉼표 대신 문장을 끊는다.
  ['pattern,. And', 'pattern. And']
];

const check = process.argv.includes('--check');
const report = [];

for (const file of FILES) {
  const path = new URL(file, root);
  const before = readFileSync(path, 'utf8');
  let text = before;
  const applied = [];
  for (const rule of GUARD_REWRITES) {
    const hits = (text.match(rule.from) ?? []).length;
    if (!hits) continue;
    text = text.replace(rule.from, rule.to);
    applied.push({ rule: rule.name, hits });
  }
  for (const [from, to] of CONTEXT_FIXES) {
    if (!text.includes(from)) continue;
    const hits = text.split(from).length - 1;
    text = text.split(from).join(to);
    applied.push({ rule: `문맥: ${from}`, hits });
  }
  const trace = findWordJoinTrace(text);
  if (trace) throw new Error(`${file} 에 아직 흔적이 남았다: ${trace}`);
  if (!check && text !== before) writeFileSync(path, text);
  report.push({ file, changed: text !== before, applied, before: before.length, after: text.length });
}

console.log(JSON.stringify({ ok: true, mode: check ? 'check' : 'fix', report }, null, 2));
