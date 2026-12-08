// v73 1회성: PROMPT_CATALOG.colorline 에서 애니·게임 캐릭터 4명(마키마·레제·시로코·제인 도) 20컷을 뺐다.
// 카드는 카라 애니메 규격으로 변환해 src/prompts-anime-v73.js 로 옮겼다.
//
// 다시 돌리지 말 것: v74(2026-12-09)에서 일반 colorline 에 같은 4명의 일상 5장씩(CL-MK06~10·
// CL-RZ06~10·CL-SK06~10·CL-JD06~10)을 새로 넣었다. 이 스크립트는 그룹을 통째로 지우므로
// 다시 돌리면 v74 카드가 함께 지워진다.
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../src/prompts.js', import.meta.url);
let source = readFileSync(path, 'utf8');

function findKeyFrom(text, from, key) {
  const start = text.indexOf(`"${key}": [`, from);
  if (start < 0) throw new Error(`${key} 없음`);
  const open = text.indexOf('[', start);
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = open; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') { inString = true; continue; }
    if (ch === '[') depth += 1;
    else if (ch === ']') {
      depth -= 1;
      if (depth === 0) return { keyStart: start, close: i };
    }
  }
  throw new Error(`${key} 배열 끝 없음`);
}

const colorlineAt = source.indexOf('  "colorline": {');
for (const key of ['makima', 'reze', 'shiroko', 'jane']) {
  const colorAt = source.indexOf('  "colorline": {');
  const range = findKeyFrom(source, colorAt, key);
  let removeStart = source.lastIndexOf(',', range.keyStart);
  // 앞 줄의 쉼표와 함께 지우고, 뒤 공백은 남긴다.
  let removeEnd = range.close + 1;
  source = source.slice(0, removeStart) + source.slice(removeEnd);
}
writeFileSync(path, source);
console.log('removed 4 colorline character groups');
