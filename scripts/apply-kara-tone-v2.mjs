// 카라선화 v2 톤 적용기 (v89, 2026-12-10).
//
//   node scripts/apply-kara-tone-v2.mjs --check   # 구 톤 잔재만 검사 (있으면 exit 1)
//   node scripts/apply-kara-tone-v2.mjs          # 새 톤을 다시 적용 (이미 적용된 본문은 그대로)
//
// 규칙은 PROMPT_WRITING_RULES.md §33. 헤더·팔레트·바탕 문구만 바꾸고
// DNA·의상·포즈·배경·카메라 문장은 건드리지 않는다. 문단(`\n\n`)은 v84 포매터를 쓴다.
import { readFileSync, writeFileSync } from 'node:fs';
import { paragraphize } from './lib/paragraphs.mjs';

const HEAD = 'crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations';
const PALETTE = (sig) => `quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ${sig} accent on eyes, nails, and focal props, clean sunlit atmosphere`;
const SURFACES = 'with the other surfaces in pale cool-grey and soft ivory';
const SIG = { ao: 'cobalt-blue', sion: 'ice-cyan', minty: 'seafoam-mint' };
const COLOR_NORMALIZE = {
  'neon-mint': 'seafoam-mint', 'mint-green': 'seafoam-mint', 'ice-blue': 'ice-cyan',
  'electric-cyan': 'ice-cyan', 'crimson': 'crimson-red', 'scarlet': 'scarlet-red'
};
const SHADOW_TAILS = ['crisp bright sunlight shadows', 'crisp bright shadows', 'crisp sunlight shadows', 'sharp sunlight shadows',
  'crisp daylight shadows', 'sharp graphic shadows', 'sharp shadows', 'crisp shadows', 'sharp shadow', 'crisp shadow'];
const LIGHT_TAILS = ['crisp bright sunlight', 'crisp sunlight', 'sharp sunlight', 'crisp bright daylight', 'crisp daylight',
  'crisp bright studio light', 'crisp studio light'];
const TAILS = [...SHADOW_TAILS, ...LIGHT_TAILS].sort((a, b) => b.length - a.length);
const tailRe = (p) => new RegExp(`${p}(?:\\s+and\\s+|,\\s*|\\s+)(${TAILS.map(t => t.replace(/ /g, '\\s+')).join('|')})`, 'g');
const OLD_TONE = /(pop-art palette|bright clean flat graphic cel shading|Bold black ink linework|Clean off-white and light cool gray|crisp bright sunlight|thick confident strokes|desaturated mint-grey)/;

const actorOf = (id, tags = []) => /^(SR-LA|AO|UP-X-AO)/.test(id) || tags.includes('아오') ? 'ao'
  : /^(SR-LS|SI|UP-X-SION)/.test(id) || tags.includes('시온') ? 'sion'
    : /^(SR-LM|MN|UP-X-MINTY)/.test(id) || tags.includes('민티') ? 'minty' : 'others';

export function tone(body, card) {
  const actor = actorOf(card.id, card.tags ?? []);
  let text = body;
  let headerColor = null;

  const hd = text.match(/illustration[.,]\s*Bold black ink linework, bright clean flat graphic cel shading with sharp white highlights and explosive ([a-z-]+) accents on a crisp bright white background\./);
  if (hd) {
    headerColor = hd[1];
    text = text.replace(/illustration[.,]\s*Bold black ink linework, bright clean flat graphic cel shading with sharp white highlights and explosive [a-z-]+ accents on a crisp bright white background\./g, `illustration, ${HEAD},`);
  }
  text = text.replace(/illustration[.,]\s*Bold black ink linework, flat graphic cel shading and (?:[a-z-]+) accents on a grayscale palette\./g, `illustration, ${HEAD},`);
  text = text.replace(/illustration[.,]\s*Bold black ink linework and flat graphic cel shading with crisp edge highlights\./g, `illustration, ${HEAD},`);
  text = text.replace(/bold black ink lineart, bright clean flat graphic cel shading, sharp white highlights/g, HEAD);
  text = text.replace(/bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights/g, HEAD);
  text = text.replace(/bold black ink lineart, flat graphic cel shading with sharp white highlights/g, HEAD);

  let palette = false;
  const pm = /limited pop-art palette with (?:explosive )?([a-z-]+) accents/;
  if (pm.test(text)) {
    const color = text.match(pm)[1];
    const sig = SIG[actor] ?? COLOR_NORMALIZE[color] ?? color;
    text = text.replace(new RegExp(pm.source, 'g'), PALETTE(sig));
    palette = true;
  }
  const pal = '(quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear [a-z-]+ accent on eyes, nails, and focal props, clean sunlit atmosphere)';
  text = text.replace(tailRe(pal), (m, p, tail) => `${p}, ${/shadow/.test(tail) ? 'flat grey shadow' : 'flat muted light'}`);

  text = text.replace(/with the other surfaces in crisp bright white/g, SURFACES);
  text = text.replace(/,\s*clean off-white and light cool gray\./gi, '.');
  text = text.replace(/\s*Clean off-white and light cool gray\./gi, ' Flat pale cool-grey and soft ivory.');
  text = text.replace(/bright pure white fashion studio backdrop/g, 'pale cool-grey fashion studio backdrop');

  if (!palette && !/quiet low-saturation/.test(text) && !/Use solid [a-z-]+ on/.test(text)) {
    const sig = SIG[actor] ?? COLOR_NORMALIZE[headerColor] ?? headerColor ?? null;
    if (sig) {
      const sentence = `${PALETTE(sig).charAt(0).toUpperCase()}${PALETTE(sig).slice(1)}.`;
      if (/[Tt]asteful non-explicit framing,/.test(text)) text = text.replace(/([Tt]asteful non-explicit framing,)/, `${sentence} $1`);
      else text = text.replace(/(Her proportions are 7\.5 heads tall[^.]*\.)\s*$/, `${sentence} $1`);
    }
  }

  const eye = text.match(/hypnotic ([a-z-]+) spiral eyes/);
  if (eye && (text.match(new RegExp(`hypnotic ${eye[1]} spiral eyes`, 'g')) ?? []).length > 1) {
    text = text.replace(new RegExp(`(highlights,\\s*)hypnotic ${eye[1]} spiral eyes,\\s*`), '$1');
  }
  text = text.replace(/\s*Modest neckline with the chest fully covered, no visible cleavage\.?/gi, '');
  text = text.replace(/\s*No signage lettering appears in the frame\./g, '');
  text = text.replace(/[ \t]+([.,])/g, '$1').replace(/[ \t]{2,}/g, ' ').replace(/\n[ \t]+/g, '\n').trim();
  return text;
}

function evalModule(source) {
  const names = [...source.matchAll(/^(?:const|let|var)\s+([A-Za-z_0-9]+)\s*=/gm)].map(m => m[1]);
  return new Function(source + '; return {' + names.join(',') + '};')();
}

function karaCards(file, source) {
  const mod = evalModule(source);
  const section = file.endsWith('prompts-adult.js') ? mod.ADULT_PROMPT_CATALOG?.lineart : mod.PROMPT_CATALOG?.lineart;
  if (!section) return [];
  const cards = [];
  for (const actor of Object.keys(section)) for (const card of section[actor]) cards.push({ ...card, actor });
  return cards;
}

function parseLiteral(text, start) {
  let i = start + 1;
  while (i < text.length) {
    if (text[i] === '\\') { i += 2; continue; }
    if (text[i] === '"') return i;
    i++;
  }
  throw new Error('unterminated body literal');
}

const FILES = ['src/prompts.js', 'src/prompts-adult.js'];
const CHECK = process.argv.includes('--check');
let stale = 0, written = 0;

for (const file of FILES) {
  const source = readFileSync(file, 'utf8');
  const cards = karaCards(file, source);
  let text = source;
  for (const card of cards) {
    const next = tone(card.body, card);
    const hasOld = OLD_TONE.test(next) || /\n\n/.test(next) === false;
    if (hasOld) { stale++; console.log(`구 톤 잔재: ${card.id}`); continue; }
    if (CHECK) continue;
    if (next === card.body) continue;
    const idRe = new RegExp(`"id":\\s*"${card.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`);
    const hit = idRe.exec(text);
    if (!hit) { console.log(`건너뜀(본문 리터럴 없음): ${card.id}`); continue; }
    const rel = text.slice(hit.index).match(/"body":\s*"/);
    if (!rel) continue;
    const start = hit.index + rel.index + rel[0].length - 1;
    const end = parseLiteral(text, start);
    const body = /\n\n/.test(next) ? next : paragraphize(next);
    text = text.slice(0, start) + JSON.stringify(body) + text.slice(end + 1);
    written++;
  }
  if (!CHECK && text !== source) writeFileSync(file, text);
}

// 업로드 카탈로그는 접두 상수(LINE_HEAD)와 팔레트 문구만 본다.
const upload = readFileSync('src/prompts-upload.js', 'utf8');
const uploadStale = (upload.match(/pop-art palette|bright clean flat graphic cel shading/g) ?? []).length;
console.log(JSON.stringify({ mode: CHECK ? 'check' : 'apply', generalAdultStale: stale, uploadStale, written }));
if (stale || uploadStale) process.exitCode = 1;
