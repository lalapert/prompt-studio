// 프롬프트 카탈로그 문단 줄바꿈(\n\n) 적용기.
//
//   node scripts/apply-paragraphs.mjs --check   # 검사만 (문단이 없는 본문이 있으면 exit 1)
//   node scripts/apply-paragraphs.mjs          # 실제 적용
//
// 대상: `body`·`publicBody` 문자열. 규칙은 PROMPT_WRITING_RULES.md §22 참고.
// 단어·태그·문장 내용은 그대로 두고, 문단 경계에서 쉼표·공백만 정리한다.
import { readFileSync, writeFileSync } from 'node:fs';
import { paragraphize } from './lib/paragraphs.mjs';

const FILES = ['prompts.js', 'prompts-adult.js', 'prompts-wallpaper.js', 'prompts-upload.js', 'prompts-anime-v75.js'];
const CHECK = process.argv.includes('--check');

// `"body": "..."` / `"publicBody": "..."` / `body: "..."`
const LITERAL = /("(?:body|publicBody)"|\bbody)(\s*:\s*)("(?:[^"\\]|\\.)*")/g;
// `"body": \`...\`` (템플릿 리터럴 — ${...} 자리는 그대로 두고 조각만 다듬는다)
const TEMPLATE = /("(?:body|publicBody)"|\bbody)(\s*:\s*)(`(?:[^`\\]|\\.)*`)/g;
const EXPR = /\$\{[^}]*\}/g;

const strip = s => s.replace(/[\s,]/g, '');
const commas = s => (s.match(/,/g) ?? []).length;

function formatChunks(raw) {
  // 템플릿 리터럴 안쪽을 ${...} 기준으로 잘라 조각마다 문단을 나눈다.
  const parts = raw.split(EXPR);
  const exprs = raw.match(EXPR) ?? [];
  let seen = false;
  let out = '';
  parts.forEach((part, idx) => {
    const lead = part.match(/^\s*/)[0];
    const tail = part.match(/\s*$/)[0];
    const core0 = part.slice(lead.length, part.length - tail.length);
    if (core0) {
      const cut = core0.match(/^([.,])\s+/);
      const rest = cut ? core0.slice(cut[0].length) : core0;
      const firstClause = rest.split(/\.\s/)[0];
      const lastPara = out.slice(out.lastIndexOf('\n\n') + 2).trim();
      // 마침표 뒤는 문단을 끊고, 쉼표 뒤는 앞 문단이 충분히 길고 이어지는 구절도 길 때만 끊는다.
      const prefix = cut
        ? (cut[1] === '.' ? '.\n\n' : firstClause.length > 55 && lastPara.length > 45 ? ',\n\n' : ', ')
        : '';
      const inStyle = !seen && /(masterpiece|NijiSIS|zidiusArt|illustration|editorial|photograph|lineart)/i.test(rest);
      seen = true;
      out += lead + prefix + paragraphize(rest, { inStyle }) + tail;
    } else {
      out += part;
    }
    out += exprs[idx] ?? '';
  });
  return out;
}

function formatLiteral(value) {
  if (value.includes('\n\n')) return value; // 이미 문단이 나뉜 본문은 건드리지 않는다
  return paragraphize(value);
}

let changed = 0;
let problems = [];
for (const file of FILES) {
  const path = new URL(`../src/${file}`, import.meta.url);
  const source = readFileSync(path, 'utf8');
  let next = source;

  next = next.replace(TEMPLATE, (match, key, sep, literal) => {
    const raw = literal.slice(1, -1);
    if (raw.includes('\\')) {
      problems.push(`${file}: 템플릿 리터럴에 이스케이프가 있어 건너뜀 — ${raw.slice(0, 60)}`);
      return match;
    }
    const formatted = formatChunks(raw);
    if (formatted === raw) return match;
    changed++;
    return `${key}${sep}\`${formatted}\``;
  });

  next = next.replace(LITERAL, (match, key, sep, literal) => {
    const value = JSON.parse(literal);
    const formatted = formatLiteral(value);
    if (formatted === value) return match;
    if (strip(formatted) !== strip(value)) throw new Error(`${file}: 내용이 바뀜 — ${key} ${value.slice(0, 60)}`);
    if (commas(formatted) !== commas(value)) {
      throw new Error(`${file}: 쉼표 수가 달라짐(${commas(formatted)} != ${commas(value)}) — ${value.slice(0, 60)}`);
    }
    if (formatted.replace(/\n\n/g, ' ') !== value) {
      throw new Error(`${file}: 문단 기호를 되돌리면 원문과 달라짐 — ${value.slice(0, 60)}`);
    }
    changed++;
    return `${key}${sep}${JSON.stringify(formatted)}`;
  });

  if (CHECK) {
    // 검사 모드: 문단이 하나도 없는 본문만 문제로 본다.
    const bodies = [...next.matchAll(/"body"\s*:\s*"((?:[^"\\]|\\.)*)"/g)].map(m => JSON.parse(`"${m[1]}"`));
    const naked = bodies.filter(b => !b.includes('\n\n')).length;
    const messy = bodies.filter(b => /(^|\n\n)\s|\s\n\n|\n\n\n|\n{3,}/.test(b)).length;
    console.log(JSON.stringify({ file, bodies: bodies.length, withoutParagraphs: naked, messyBoundaries: messy }));
    if (naked || messy) process.exitCode = 1;
    continue;
  }

  if (next !== source) {
    writeFileSync(path, next);
    console.log(`${file}: ${changed}건 갱신`);
  } else {
    console.log(`${file}: 변경 없음`);
  }
  changed = 0;
}

if (problems.length) console.log(problems.join('\n'));
