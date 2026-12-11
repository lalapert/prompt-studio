// v101 무글자 프롬프트 전수 검사 (2026-12-11) — 만화 프롬프트 70장에는 글자 지시가 0건이다.
//
// 배경: v83~v100은 영어 대사를 말풍선에 굽고 한글 자막을 코드로 얹었다. 모델이 그린 말풍선 위치가
// 매 컷 달라 자막이 겹쳤고, 표지 제목·화수까지 그림에 섞였다. v101부터는 그림에 글자를 한 자도
// 굽지 않고, 말풍선·캡션·UI·화수 헤더는 `scripts/compose_webtoon_bubbles.py`가 코로 그린다.
//
// 검사 기준
//   ① 카드 본문(프롬프트)에 말풍선·캡션·레터링·타이포·제목·`Text:` 토큰 0건
//   ② 카드 본문에 한글 0자(그림 프롬프트는 영문만)
//   ③ 모든 카드가 합성 입력(overlay)을 갖고, 상자마다 kind/anchor/꼬리/영문·한글이 채워져 있다
//   ④ 상단 헤더가 카드마다 있다(화수 라벨 필수)
//   ⑤ 무대사 칸에도 말풍선 토큰이 없다(v99 교훈: 부정어도 명사 토큰을 부른다)
//
// 실행: `node scripts/audit-comic-bubble.mjs` (dist 빌드 없이 `src/prompts-comic.js`를 읽는다)

import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
const {
  COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS,
  buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicPanelBoxes, comicOverlay, comicHeader
} = new Function(`${source}
  return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, buildComicPrompt, comicPanelPrompt,
    comicPanelBubbles, comicPanelBoxes, comicOverlay, comicHeader };`)();

const TOKEN = /\b(?:speech bubbles?|bubbles?|captions?|lettering|typography|logos?|titles?)\b|Text:/i;
const KINDS = new Set(['speech', 'thought', 'burst', 'caption', 'ui']);
const HANGUL = /[\uAC00-\uD7AF]/;
const cards = [...COMIC_EPISODES, ...COMIC_PRESETS];

const rows = [];
const violations = [];
let boxes = 0;
let silentPanels = 0;

for (const series of COMIC_SERIES) {
  const seriesCards = cards.filter(card => card.series === series.id);
  const row = { series: series.id, cards: seriesCards.length, boxes: 0, silentPanels: 0, hits: 0 };
  for (const card of seriesCards) {
    const body = buildComicPrompt(card);
    if (body !== card.body) violations.push({ card: card.id, where: 'body 조립 불일치' });
    const hit = body.match(TOKEN);
    if (hit) {
      row.hits += 1;
      violations.push({ card: card.id, where: `본문 글자 토큰 ${hit[0]}` });
    }
    if (HANGUL.test(body)) violations.push({ card: card.id, where: '본문에 한글' });

    const overlay = comicOverlay(card);
    const header = comicHeader(card);
    if (!header || !header.labelKo) violations.push({ card: card.id, where: '상단 헤더 없음' });
    if (overlay.panelCount !== card.panels.length) violations.push({ card: card.id, where: 'panelCount 불일치' });

    for (const box of overlay.boxes) {
      boxes += 1;
      row.boxes += 1;
      if (!KINDS.has(box.kind)) violations.push({ card: card.id, where: `kind ${box.kind}` });
      if (!box.en) violations.push({ card: card.id, where: '영문 없음' });
      if (!box.ko) violations.push({ card: card.id, where: '한글 없음' });
      if (!['none', 'start', 'end', 'middle'].includes(box.chain)) violations.push({ card: card.id, where: `chain ${box.chain}` });
      if (box.kind === 'speech' && !['down', 'down left', 'down right', 'up', 'up left', 'up right', 'none'].includes(box.tail)) {
        violations.push({ card: card.id, where: `tail ${box.tail}` });
      }
    }

    for (const panel of card.panels) {
      const prompt = comicPanelPrompt(panel);
      if (TOKEN.test(prompt)) violations.push({ card: card.id, panel: panel.no, where: '칸 문장 글자 토큰' });
      if (HANGUL.test(prompt)) violations.push({ card: card.id, panel: panel.no, where: '칸 문장 한글' });
      if (!comicPanelBubbles(panel).length && !panel.caption && !panel.ui) {
        silentPanels += 1;
        row.silentPanels += 1;
      }
      if (comicPanelBoxes(panel).length !== comicPanelBubbles(panel).length + (panel.caption ? 1 : 0) + (panel.ui ? 1 : 0)) {
        violations.push({ card: card.id, panel: panel.no, where: '상자 수 불일치' });
      }
    }
  }
  rows.push(row);
}

const pad = (value, width) => String(value).padStart(width);
console.log('시리즈               카드  상자  무대사칸  글자토큰');
for (const row of rows) {
  console.log(`${row.series.padEnd(18)} ${pad(row.cards, 4)} ${pad(row.boxes, 5)} ${pad(row.silentPanels, 9)} ${pad(row.hits, 9)}`);
}
console.log(`합계                 ${pad(cards.length, 4)} ${pad(boxes, 5)} ${pad(silentPanels, 9)} ${pad(rows.reduce((s, r) => s + r.hits, 0), 9)}`);
console.log(`카드 ${cards.length}장 · 합성 상자 ${boxes}개 · 무대사 칸 ${silentPanels}칸`);

if (!boxes) {
  console.error('합성 상자가 0개입니다 — 검사가 헛돌았습니다.');
  process.exit(1);
}
if (violations.length) {
  console.error(`\n실패 — 위반 ${violations.length}건:`);
  for (const item of violations.slice(0, 40)) {
    console.error(`  ${item.card}${item.panel ? ` p${item.panel}` : ''} · ${item.where}`);
  }
  process.exit(1);
}
console.log('\nPASS — 만화 프롬프트 70장에 글자 토큰 0건, 합성 상자·헤더 전수 확인');
