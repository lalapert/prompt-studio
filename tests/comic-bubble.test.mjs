// v99 핫픽스 회귀 테스트 (2026-12-11) — 만화 무대사 컷에는 말풍선 토큰이 한 개도 없다.
//
// 성민 님이 v97 《마법학교 악역 영애라구요?》 `CM-MV-01-00`(표지)·`CM-MV-01-01`(2:13 AM)을 실기
// 생성했더니 무대사 컷인데 가짜 말풍선 3~4개와 깨진 글씨가 나왔다. 원인은 `comicPanelPrompt()`의
// 무대사 분기 문구 `no speech bubble in this panel` — 이미지 모델은 부정어 `no`를 버리고
// `speech bubble` 토큰에 반응한다. v99는 그 문구를 지우고 무대사 컷에는 긍정 표현만 쓴다.
//
// 이 검사는 `src/prompts-comic.js`를 빌드 없이 직접 읽어 4개 시리즈(기존 3 + 마법학교 45장)
// 전 카드를 전수로 본다. `node scripts/audit-comic-bubble.mjs`와 같은 기준을 쓴다.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const source = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
const {
  COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS,
  buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicTextBlock
} = new Function(`${source}
  return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicTextBlock };`)();

const TOKEN = /speech bubbles?|no speech|\bbubbles?\b/i;
const cards = [...COMIC_EPISODES, ...COMIC_PRESETS];
const bubblesOf = card => card.panels.reduce((sum, panel) => sum + comicPanelBubbles(panel).length, 0);
const silentPanels = cards.flatMap(card => card.panels
  .filter(panel => !comicPanelBubbles(panel).length)
  .map(panel => ({ card, panel })));
const silentCards = cards.filter(card => !bubblesOf(card));

test('v99 무대사 칸 문장에는 말풍선 토큰(speech bubble · bubble · no speech)이 0건이다', () => {
  // 4개 시리즈(마법학교 덕후 · 연애 시뮬레이션 · 악녀 빙의 · 마법학교 악역 영애) + 템플릿 4장 전수.
  assert.deepEqual(COMIC_SERIES.map(series => series.id), ['wizotaku', 'simdate', 'villainess', 'magicvillainess', 'templates']);
  assert.equal(cards.length, 70, '카드 70장 전수');
  assert.equal(silentPanels.length, 50, '무대사 칸 50칸 전수');
  for (const { card, panel } of silentPanels) {
    const prompt = comicPanelPrompt(panel);
    assert.doesNotMatch(prompt, TOKEN, `${card.id} p${panel.no}: 무대사 칸 말풍선 토큰 0건`);
    assert.doesNotMatch(prompt, /no speech bubble in this panel/, `${card.id} p${panel.no}: 옛 부정어 없음`);
    // 말풍선을 언급하는 대신 구도 긍정 표현이 남는다.
    assert.match(prompt, /clean uncluttered composition/, `${card.id} p${panel.no}: 구도 긍정 표현`);
  }
});

test('v99 대사 0 카드 본문에는 말풍선 규칙·말풍선 레터링이 없다', () => {
  assert.equal(silentCards.length, 29, '대사 0 카드 29장 전수');
  for (const card of silentCards) {
    const body = buildComicPrompt(card);
    assert.doesNotMatch(body, TOKEN, `${card.id}: 무대사 카드 말풍선 토큰 0건`);
    assert.doesNotMatch(body, /large roomy white oval speech bubbles/, `${card.id}: 시리즈 bubbleRule 없음`);
    assert.doesNotMatch(body, /the tail points toward the speaker's mouth/, `${card.id}: 말풍선 꼬리 가드 없음`);
    // 글자 0줄 카드는 `Text:` 문단도 없다(v97 규칙 유지).
    if (!comicTextBlock(card).length) assert.doesNotMatch(body, /Text:/, `${card.id}: Text 문단 없음`);
    // 문단 규격(6블록)은 그대로 — 규칙 문단 자리에 긍정 구도 문장이 들어간다.
    const blocks = body.split('\n\n');
    assert.ok(blocks.length >= 5, `${card.id}: ${blocks.length}문단`);
    assert.doesNotMatch(body, /\n\n\n|\s\n\n|\n\n\s|^\n|\n$/, `${card.id}: 문단 경계 공백`);
    assert.match(body, /no Korean characters, no watermark, no signature/, `${card.id}: 글자 가드 유지`);
  }
});

test('v99 대사가 있는 카드는 말풍선 규칙·칸별 말풍선 문장이 그대로 남는다(회귀 없음)', () => {
  const dialogueCards = cards.filter(card => bubblesOf(card));
  assert.equal(dialogueCards.length, 41, '대사 있는 카드 41장');
  for (const card of dialogueCards) {
    const body = buildComicPrompt(card);
    assert.match(body, /large roomy white oval speech bubbles with wide white padding/, `${card.id}: 시리즈 bubbleRule`);
    assert.match(body, /crisp bold black comic sans-serif English lettering/, `${card.id}: 말풍선 레터링`);
    const tails = (body.match(/the tail points toward the speaker's mouth/g) ?? []).length;
    assert.equal(tails, bubblesOf(card), `${card.id}: 말풍선 꼬리 가드 ${bubblesOf(card)}개`);
    for (const panel of card.panels.filter(item => comicPanelBubbles(item).length)) {
      assert.match(comicPanelPrompt(panel), /one large roomy white oval speech bubble at the/, `${card.id} p${panel.no}: 칸별 말풍선 문장`);
    }
  }
});

test('v99 카탈로그 소스에 옛 무대사 부정어가 한 줄도 없다', async () => {
  const file = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
  assert.doesNotMatch(file.replace(/^\/\/.*$/gm, ''), /no speech bubble/i, '주석 밖 실행 문구에 부정어 0건');
});
