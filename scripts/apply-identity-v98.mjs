// 카라 애니메 카드 본문에 v98 정본 DNA를 다시 심는다 (2026-12-11).
//
// 바꾸는 것은 두 가지뿐이다.
//   ① DNA 블록 — `An anime illustration of <이름>, <정본 묘사>. … 1.2::…::`
//                   (= identity · figure · signature · 작품명 · 팔레트 · lock)
//   ② 카드 헤더의 작품 표기 — `1girl, solo, <태그>, <작품>,`
// 그 밖의 블록(카메라·의상·포즈·표정·배경·조명·화풍 꼬리)은 **한 글자도 바꾸지 않는다.**
// 그래서 이미 검증된 카드의 수위·포즈·의상·장면 구도는 그대로 남는다.
//
// 배경: v96 카드 51장은 헤더 작품 자리에 머리 묘사(`long chestnut-orange hair` 등)가 들어가
// 작품명 앵커가 아예 없었고, `nier:automata`·`fate`·`demon slayer`처럼 표기가 갈린 카드도 있었다.
//
// 사용: node scripts/apply-identity-v98.mjs          (파일을 고친다)
//       node scripts/apply-identity-v98.mjs --dry    (바뀔 장수만 센다)
import { readFileSync, writeFileSync } from 'node:fs';
import { IDENTITY, dnaSentence, guardSentence, identityKeyOfTag } from './data/anime-identity.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

const FILES = [
  ['src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['src/prompts-anime-v93.js', ['ANIME_V93_WORKS']],
  ['src/prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']],
  ['src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']],
  ['src/prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']]
];

const HEADER = /^((?:masterpiece, best quality, very aesthetic, )(?:1girl, solo|1boy, 1girl(?:, hetero)?), [^,]+?, )([^,]+)(,)/;
const DNA_BLOCK = /^(?:An )?anime illustration of /i;
const dry = process.argv.includes('--dry');

const report = [];
for (const [file, names] of FILES) {
  let source = read(file);
  const bundle = new Function(`${source}; return { ${names.join(', ')} };`)();
  let changed = 0;
  let touchedDna = 0;
  let touchedHeader = 0;
  const unknown = [];
  for (const name of names) {
    for (const work of bundle[name] ?? []) {
      for (const card of work.anime ?? []) {
        const blocks = String(card.body).split('\n\n');
        const index = blocks.findIndex(block => DNA_BLOCK.test(block));
        if (index < 0) { unknown.push(`${card.id}: DNA 블록 없음`); continue; }
        const header = (blocks[0].match(HEADER) ?? []);
        const tag = String(header[1] ?? '').replace(/,\s*$/, '').split(', ').at(-1).replace(/\\/g, '');
        const series = header[2] ?? '';
        let key = identityKeyOfTag(tag, series);
        // 아스나 두 명: 작품 표기가 머리 묘사로 깨져 있어도 DNA(나이트 코트·헤이즐 눈)로 SAO 쪽을 가른다.
        if (key === 'asuna' && /knight coat|hazel eyes/i.test(blocks[index])) key = 'asuna-sao';
        const entry = IDENTITY[key];
        if (!entry) { unknown.push(`${card.id}: 정본 없음(${tag})`); continue; }
        let next = card.body;
        const dna = `${dnaSentence(entry)} ${guardSentence(entry)}`;
        if (blocks[index] !== dna) {
          blocks[index] = dna;
          next = blocks.join('\n\n');
          touchedDna += 1;
        }
        const nextBlocks = next.split('\n\n');
        const head = nextBlocks[0].match(HEADER);
        if (head && head[2].toLowerCase() !== entry.work.toLowerCase()) {
          nextBlocks[0] = nextBlocks[0].replace(HEADER, (whole, before, oldSeries, comma) => `${before}${entry.work.toLowerCase()}${comma}`);
          next = nextBlocks.join('\n\n');
          touchedHeader += 1;
        }
        if (next === card.body) continue;
        const from = JSON.stringify(card.body);
        if (!source.includes(from)) { unknown.push(`${card.id}: 원문 미일치`); continue; }
        source = source.replace(from, JSON.stringify(next));
        changed += 1;
      }
    }
  }
  if (!dry && changed) writeFileSync(new URL(file, root), source);
  report.push({ file, changed, touchedDna, touchedHeader, unknown });
}

const total = report.reduce((sum, row) => sum + row.changed, 0);
const problems = report.flatMap(row => row.unknown.map(item => `${row.file} ${item}`));
console.log(JSON.stringify({ dry, changedCards: total, files: report.map(({ file, changed, touchedDna, touchedHeader }) => ({ file, changed, touchedDna, touchedHeader })), problems }, null, 2));
if (problems.length) process.exitCode = 1;
