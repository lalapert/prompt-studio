// v99 핫픽스(2026-12-11): 만화 무대사 컷의 말풍선 토큰 전수 검사.
//
// 배경: 성민 님이 v97 《마법학교 악역 영애라구요?》 `CM-MV-01-00`(표지)·`CM-MV-01-01`(2:13 AM)을
// 실기 생성했더니 무대사 컷인데 가짜 말풍선 3~4개와 외계어가 나왔다. 원인은 `comicPanelPrompt()`의
// 무대사 분기 문구 `no speech bubble in this panel` — 이미지 모델은 부정어 `no`를 버리고
// `speech bubble` 토큰에 반응한다. 고친 뒤로는 무대사 컷 프롬프트에 `speech bubble`·`bubble`
// 토큰이 한 개도 남으면 안 된다.
//
// 검사 기준
//   ① 무대사 칸(대사 말풍선이 없는 칸)의 칸 문장에 말풍선 토큰 0건
//   ② 대사 0 카드(모든 칸에 말풍선이 없는 카드)의 본문 전체에 말풍선 토큰 0건
//   ③ 대사를 가진 카드는 말풍선 규칙·칸별 말풍선 문장이 그대로 남아 있다(회귀 방지)
//
// 실행: `node scripts/audit-comic-bubble.mjs` (dist 빌드 없이 `src/prompts-comic.js`를 읽는다)

import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
const {
  COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS,
  buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicTextBlock
} = new Function(`${source}
  return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicTextBlock };`)();

const TOKEN = /speech bubbles?|no speech|\bbubbles?\b/gi;
const countTokens = text => (text.match(TOKEN) ?? []).length;
const cards = [...COMIC_EPISODES, ...COMIC_PRESETS];

const rows = [];
const violations = [];
let silentPanels = 0;
let silentCards = 0;
let dialogueCards = 0;

for (const series of COMIC_SERIES) {
  const seriesCards = cards.filter(card => card.series === series.id);
  const row = { series: series.id, cards: seriesCards.length, silentPanels: 0, silentCards: 0, panelHits: 0, bodyHits: 0 };
  for (const card of seriesCards) {
    const body = buildComicPrompt(card);
    const bubbleCount = card.panels.reduce((sum, panel) => sum + comicPanelBubbles(panel).length, 0);
    if (bubbleCount) dialogueCards += 1;
    if (!bubbleCount) {
      silentCards += 1;
      row.silentCards += 1;
      const hits = countTokens(body);
      row.bodyHits += hits;
      if (hits) violations.push({ card: card.id, where: '무대사 카드 본문', hits });
      // 글자 0줄 카드는 `Text:` 문단 자체가 없어야 한다(빈 `Text: ` 금지).
      if (!comicTextBlock(card).length && /Text:/.test(body)) violations.push({ card: card.id, where: '글자 0줄 카드의 Text 문구', hits: 1 });
    }
    for (const panel of card.panels) {
      if (comicPanelBubbles(panel).length) continue;
      silentPanels += 1;
      row.silentPanels += 1;
      const hits = countTokens(comicPanelPrompt(panel));
      row.panelHits += hits;
      if (hits) violations.push({ card: card.id, panel: panel.no, where: '무대사 칸 문장', hits });
    }
    // ③ 회귀: 대사가 있는 카드는 칸마다 말풍선 문장과 꼬리 가드가 남아 있다.
    for (const panel of card.panels) {
      const bubbles = comicPanelBubbles(panel);
      if (!bubbles.length) continue;
      const prompt = comicPanelPrompt(panel);
      const tails = (prompt.match(/the tail points toward the speaker's mouth/g) ?? []).length;
      if (tails !== bubbles.length) violations.push({ card: card.id, panel: panel.no, where: '말풍선 꼬리 가드', hits: Math.abs(tails - bubbles.length) });
    }
  }
  rows.push(row);
}

const pad = (value, width) => String(value).padStart(width);
console.log('시리즈               카드  무대사칸  무대사카드  칸문장토큰  본문토큰');
for (const row of rows) {
  console.log(`${row.series.padEnd(18)} ${pad(row.cards, 4)} ${pad(row.silentPanels, 8)} ${pad(row.silentCards, 10)} ${pad(row.panelHits, 11)} ${pad(row.bodyHits, 9)}`);
}
console.log(`합계                 ${pad(cards.length, 4)} ${pad(silentPanels, 8)} ${pad(silentCards, 10)} ${pad(rows.reduce((s, r) => s + r.panelHits, 0), 11)} ${pad(rows.reduce((s, r) => s + r.bodyHits, 0), 9)}`);
console.log(`대사 있는 카드 ${dialogueCards}장 · 무대사 카드 ${silentCards}장 · 무대사 칸 ${silentPanels}칸`);

if (!silentPanels || !silentCards) {
  console.error('검사 대상(무대사 칸·무대사 카드)이 0건입니다 — 검사가 헛돌았습니다.');
  process.exit(1);
}
if (violations.length) {
  console.error(`\n실패 — 말풍선 토큰이 남은 곳 ${violations.length}건:`);
  for (const item of violations.slice(0, 40)) {
    console.error(`  ${item.card}${item.panel ? ` p${item.panel}` : ''} · ${item.where} · ${item.hits}건`);
  }
  process.exit(1);
}
console.log('\nPASS — 무대사 컷 프롬프트에 말풍선 토큰 0건 (전수 검사)');
