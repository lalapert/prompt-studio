// 카라선화(lineart) 전 카탈로그 8블록 재작성기 (v89, 2026-12-10).
//
//   node scripts/upgrade-lineart-v89.mjs --check   # 검사만 (요약 JSON)
//   node scripts/upgrade-lineart-v89.mjs --dry     # 파일은 안 쓰고 카드별 결과만 검사
//   node scripts/upgrade-lineart-v89.mjs           # 실제 적용
//
// 대상: `src/prompts.js` PROMPT_CATALOG.lineart(634) · `src/prompts-adult.js`
// ADULT_PROMPT_CATALOG.lineart(328) · `src/prompts-wallpaper.js` lineart(8).
// 규칙은 PROMPT_WRITING_RULES.md §22·§28-1(8블록 해부)과 2026-12-10 화수 님 지시.
import { readFileSync, writeFileSync } from 'node:fs';
import { rebuildBody, toneOnly, isConforming8, DNA } from './lib/lineart8.mjs';

const ROOT = new URL('..', import.meta.url);
const FILES = [
  { file: 'prompts.js', names: ['PROMPT_CATALOG'], adult: false },
  { file: 'prompts-adult.js', names: ['ADULT_PROMPT_CATALOG'], adult: true },
  { file: 'prompts-wallpaper.js', names: ['WALLPAPER_CATALOG'], adult: false }
];

const MODE = process.argv.includes('--check') ? 'check' : process.argv.includes('--dry') ? 'dry' : 'apply';

const load = (source, names) => new Function(source + `; return { ${names.join(', ')} };`)();

const problems = [];
const report = { files: {}, problems };

for (const spec of FILES) {
  const path = new URL(`src/${spec.file}`, ROOT);
  const source = readFileSync(path, 'utf8');
  const catalog = load(source, spec.names)[spec.names[0]];
  const lineart = catalog.lineart;
  if (!lineart) { report.files[spec.file] = { skipped: 'no lineart' }; continue; }

  const map = new Map();
  const ids = [];
  for (const [key, list] of Object.entries(lineart)) {
    for (const card of list) {
      const groupKey = DNA[key] ? key : 'others';
      const body = isConforming8(card.body)
        ? toneOnly({ ...card, key: groupKey, adult: spec.adult })
        : rebuildBody({ ...card, key: groupKey, adult: spec.adult });
      map.set(card.id, { body, key: groupKey });
      ids.push(card.id);
      audit(card, body, groupKey, spec.adult);
    }
  }

  let changed = 0;
  let next = source.replace(/\{\s*"id":\s*"([A-Za-z0-9-]+)",[\s\S]*?"body":\s*("(?:[^"\\]|\\.)*")/g, (match, id, literal) => {
    const hit = map.get(id);
    if (!hit) return match;
    const current = JSON.parse(literal);
    if (current === hit.body) return match;
    changed += 1;
    return match.replace(literal, JSON.stringify(hit.body));
  });

  report.files[spec.file] = { cards: ids.length, changed, mode: MODE };
  if (MODE === 'apply' && changed) writeFileSync(path, next);
}

function audit(card, body, key, adult) {
  const push = reason => problems.push({ id: card.id, reason });
  const blocks = body.split('\n\n');
  if (blocks.length !== 8) push(`8블록 아님(${blocks.length})`);
  if (!/\d+\s?mm\b|\b(?:camera|lens|frame|view|shot)\b/i.test(blocks[1] ?? '')) push('카메라 문장 아님');
  if (!/-\s?text, -watermark$/.test(body.trim())) push('-text,-watermark 누락');
  if (adult && /tasteful non-explicit/i.test(body)) push('성인 카드 잠금 문구');
  if (!adult && !/tasteful non-explicit framing, every garment stays fully in place and opaque\./i.test(body)) push('일반 잠금 문구 누락');
  if (/bold black ink|desaturated grey|Modest neckline|limited pop-art palette|hard black ink/i.test(body)) push('폐지 문구 잔존');
  if (DNA[key] && body.split(DNA[key]).length !== 2) push('DNA 1회 아님');
  if (/[가-힣]/.test(body)) push('한글 잔존');
  if (/  |,,|\.\.|,,/.test(body)) push('중복 기호');
  if (body.length < 700 || body.length > 3200) push(`길이 이상(${body.length})`);
  const sentences = body.split(/(?<=[.!?])\s+/).map(text => text.trim());
  if (new Set(sentences).size !== sentences.length) push('문장 중복');
  if (blocks.some(block => !block.trim())) push('빈 블록');
}

const total = Object.values(report.files).reduce((sum, file) => sum + (file.cards ?? 0), 0);
const changed = Object.values(report.files).reduce((sum, file) => sum + (file.changed ?? 0), 0);
console.log(JSON.stringify({ mode: MODE, total, changed, problems: problems.length, files: report.files, first: problems.slice(0, 25) }, null, 2));
