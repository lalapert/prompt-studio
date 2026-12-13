// 시그니처 주어-동사 수 일치 정정 (PR #91 교차검수 P3-1).
// 정본 가드 템플릿이 복수 시그니처에 `is`를 붙이던 문장을 `are … pieces`로 바꾼다.
// 생성기는 이미 새 문장을 만들므로, 기존 카드 파일은 같은 문장으로 기계 치환한다
// (verify-kara-identity가 카드 DNA = dnaSentence+guardSentence 문자 단위 일치를 다시 검사한다).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { IDENTITY, signatureIsPlural } from '../scripts/data/anime-identity.mjs';

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
const root = new URL('../src/', import.meta.url);
const files = readdirSync(root).filter(file => /^prompts-anime-.*\.js$/.test(file));
let replaced = 0;
const perFile = {};
for (const file of files) {
  let source = readFileSync(new URL(file, root), 'utf8');
  let count = 0;
  for (const [, entry] of Object.entries(IDENTITY)) {
    if (!signatureIsPlural(entry.signature)) continue;
    const from = `${cap(entry.signature)} is her own signature piece on every card.`;
    const to = `${cap(entry.signature)} are her own signature pieces on every card.`;
    const hits = source.split(from).length - 1;
    if (hits) { source = source.split(from).join(to); count += hits; }
  }
  if (count) {
    writeFileSync(new URL(file, root), source);
    perFile[file] = count;
    replaced += count;
  }
}
console.log(JSON.stringify({ replaced, perFile }, null, 2));
