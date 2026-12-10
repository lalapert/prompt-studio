// 카라 애니메(v73) 카탈로그 문단 줄바꿈(\n\n) 적용기.
//
//   node scripts/apply-paragraphs-v73.mjs --check   # 검사만 (한 줄 통짜 본문이 있으면 exit 1)
//   node scripts/apply-paragraphs-v73.mjs           # 실제 적용
//
// v84(§28)는 prompts.js·prompts-adult.js·prompts-wallpaper.js·prompts-upload.js·
// prompts-anime-v75.js·prompts-oc-v76.js만 다뤘고, 생성기(scripts/generate-anime-v73.mjs)가
// 만드는 이 파일은 빠져 있었다. 성인 컷(`adultCard`)은 조각을 공백으로 잇고, 이관 카드(`migrated`)는
// 한 줄 원문을 그대로 옮겨서 283장이 한 줄 통짜로 남았다. 규칙은 scripts/lib/paragraphs-v73.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { paragraphizeV73 } from './lib/paragraphs-v73.mjs';

const path = new URL('../src/prompts-anime-v73.js', import.meta.url);
const CHECK = process.argv.includes('--check');
const LITERAL = /body(\s*:\s*)("(?:[^"\\]|\\.)*")/g;

const source = readFileSync(path, 'utf8');
let changed = 0;
let naked = 0;
const failures = [];

const next = source.replace(LITERAL, (match, sep, literal) => {
  const value = JSON.parse(literal);
  if (value.includes('\n\n')) return match;
  naked += 1;
  let formatted;
  try {
    formatted = paragraphizeV73(value);
  } catch (error) {
    failures.push(error.message);
    return match;
  }
  if (formatted.replace(/\n\n/g, ' ') !== value) {
    throw new Error(`문단 기호를 되돌리면 원문과 달라짐: ${value.slice(0, 70)}`);
  }
  changed += 1;
  return `body${sep}${JSON.stringify(formatted)}`;
});

if (CHECK) {
  console.log(JSON.stringify({ file: 'prompts-anime-v73.js', withoutParagraphs: naked, fixable: changed, failures: failures.length }));
  if (failures.length) console.log(failures.join('\n'));
  if (naked || failures.length) process.exitCode = 1;
} else {
  if (failures.length) throw new Error(failures.join('\n'));
  if (next !== source) writeFileSync(path, next);
  console.log(JSON.stringify({ file: 'prompts-anime-v73.js', updated: changed, remaining: naked - changed }));
}
