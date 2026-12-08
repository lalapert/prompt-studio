// v73 1회성 데이터 이동: ADULT_PROMPT_CATALOG.lineart.kira 20컷을 예쁜선화(prettyline)로 옮긴다.
// 카라선화 헤더(zidiusArt·pop-street·bold ink)를 예쁜선화 헤더(ink lineart·paper-white)로 바꾼다.
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../src/prompts-adult.js', import.meta.url);
const source = readFileSync(path, 'utf8');

function findBlock(text, from, key) {
  const start = text.indexOf(`"${key}": [`, from);
  if (start < 0) return null;
  return start;
}

function matchArray(text, start) {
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
      if (depth === 0) return { open, close: i };
    }
  }
  return null;
}

const lineartAt = source.indexOf('  "lineart": {');
const prettyAt = source.indexOf('  "prettyline": {');
if (lineartAt < 0 || prettyAt < 0) throw new Error('섹션을 찾지 못했습니다');

const kiraRel = findBlock(source, lineartAt, 'kira');
const kiraRange = matchArray(source, kiraRel);
const rawCards = source.slice(kiraRange.open, kiraRange.close + 1);
const cards = new Function(`return ${rawCards};`)();

const STYLE_HEAD = 'masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, crimson-red, ';
const OLD_HEAD = /^masterpiece, very aesthetic, (?:zidiusArt, )?modern Japanese pop-street anime illustration, [^,]*lineart, [^,]*cel shading[^,]*, [^,]*, [^,]*, /;
const OLD_TAIL = /, limited pop-art color palette with explosive crimson-red accents, bright direct sunlight with sharp crisp shadows, clean modern graphic editorial aesthetic(?=[.,])/;

const converted = cards.map(card => {
  let body = card.body;
  if (!OLD_HEAD.test(body)) throw new Error(`${card.id}: 예상한 카라선화 헤더가 아닙니다`);
  body = body.replace(OLD_HEAD, STYLE_HEAD);
  if (!OLD_TAIL.test(body)) throw new Error(`${card.id}: 예상한 카라선화 테일이 아닙니다`);
  body = body.replace(OLD_TAIL, ', clean ink contours with crimson-red accent shadows, limited monochrome and crimson-red color palette');
  const tags = (card.tags ?? []).map(tag => (tag === '카라선화' ? '예쁜선화' : tag));
  return { ...card, tags, body };
});

// lineart.kira 항목을 통째로 지운다(앞의 쉼표까지).
let removeStart = source.lastIndexOf(',', kiraRel);
let removeEnd = kiraRange.close + 1;
// 항목이 마지막이면 뒤에 오는 쉼표를 지운다.
const after = source.slice(removeEnd).match(/^\s*,?/)[0];
if (!/',/.test(after)) removeEnd += 0;
let nextSource = source.slice(0, removeStart) + source.slice(removeEnd);

// prettyline.kira 배열 끝에 변환 카드를 붙인다.
const prettyAt2 = nextSource.indexOf('  "prettyline": {');
const prettyKira = findBlock(nextSource, prettyAt2, 'kira');
const prettyRange = matchArray(nextSource, prettyKira);
 const insert = ',\n' + JSON.stringify(converted, null, 2).split('\n').slice(1, -1).map(line => `    ${line}`).join('\n');
nextSource = nextSource.slice(0, prettyRange.close) + insert + nextSource.slice(prettyRange.close);

writeFileSync(path, nextSource);
console.log(JSON.stringify({ moved: converted.length, first: converted[0].id, last: converted.at(-1).id }));
