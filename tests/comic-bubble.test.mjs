// v101 무글자 프롬프트 + 코드 말풍선 회귀 테스트 (2026-12-11)
//
// v83~v100은 영어 대사를 그림에 구웠다. 모델이 그린 말풍선 위치가 컷마다 달라 한글 자막이 겹치거나
// 잘렸고, 표지 제목·화수까지 그림에 섞여 다시 그려야 했다. v101은 역할을 나눈다.
//   - 이미지: 사람·배경·표정·짧은 효과음만. 말풍선·캡션·UI 글자·화수·제목은 프롬프트에 0건.
//   - 코드: `scripts/compose_webtoon_bubbles.py`가 카드의 overlay JSON을 읽어 글자를 그린다.
//
// 이 검사는 `src/prompts-comic.js`를 빌드 없이 직접 읽어 5개 시리즈 70장을 전수로 본다.
// `node scripts/audit-comic-bubble.mjs`와 같은 기준을 쓴다.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const source = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
const {
  COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, COMIC_LIMITS, COMIC_BUBBLE_TYPES,
  buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicPanelBoxes, comicPanelBoxes: _boxes,
  comicOverlay, comicHeader, comicBubbleType, comicCardStats, comicTextBlock
} = new Function(`${source}
  return { COMIC_SERIES, COMIC_EPISODES, COMIC_PRESETS, COMIC_LIMITS, COMIC_BUBBLE_TYPES,
    buildComicPrompt, comicPanelPrompt, comicPanelBubbles, comicPanelBoxes, comicOverlay, comicHeader,
    comicBubbleType, comicCardStats, comicTextBlock };`)();

const TOKEN = /\b(?:speech bubbles?|bubbles?|captions?|lettering|typography|logos?|titles?)\b|Text:/i;
const cards = [...COMIC_EPISODES, ...COMIC_PRESETS];

test('v101 만화 프롬프트 70장에는 글자 지시가 한 줄도 없다', () => {
  assert.deepEqual(COMIC_SERIES.map(series => series.id), ['wizotaku', 'simdate', 'villainess', 'magicvillainess', 'templates']);
  assert.equal(cards.length, 70, '카드 70장 전수');
  for (const card of cards) {
    const body = buildComicPrompt(card);
    assert.equal(body, card.body, `${card.id}: body는 조립 함수 결과`);
    assert.doesNotMatch(body, TOKEN, `${card.id}: 말풍선·캡션·레터링·제목·Text 토큰 0건`);
    assert.doesNotMatch(body, /[\uAC00-\uD7AF]/, `${card.id}: 본문 한글 0자`);
    // 문단 규격 — 헤더 / DNA / 구도 / 패널 / 마감 5문단.
    const blocks = body.split('\n\n');
    assert.ok(blocks.length >= 5, `${card.id}: ${blocks.length}문단`);
    assert.match(body, /no Korean characters, no watermark, no signature/, `${card.id}: 마감 가드`);
    assert.doesNotMatch(body, /\n\n\n|\s\n\n|\n\n\s|^\n|\n$/, `${card.id}: 문단 경계 공백`);
  }
});

test('v101 무대사 칸도 말풍선을 언급하지 않고 여백만 구도로 남긴다', () => {
  const silent = cards.flatMap(card => card.panels
    .filter(panel => !comicPanelBubbles(panel).length)
    .map(panel => ({ card, panel })));
  assert.equal(silent.length, 35, "말풍선 없는 칸 35칸 전수");
  for (const { card, panel } of silent) {
    const prompt = comicPanelPrompt(panel);
    assert.doesNotMatch(prompt, TOKEN, `${card.id} p${panel.no}: 칸 문장 글자 토큰 0건`);
    assert.match(prompt, /twenty-five to thirty percent|clean uncluttered composition/, `${card.id} p${panel.no}: 여백을 비우는 구도 문장`);
  }
});

test('v101 모든 칸이 글자가 앉을 자리를 구도로 비워 둔다', () => {
  for (const card of cards) {
    for (const panel of card.panels) {
      if (!comicPanelBoxes(panel).length) continue;
      const prompt = comicPanelPrompt(panel);
      assert.match(prompt, /twenty-five to thirty percent|clean uncluttered composition|clear quiet open space kept/, `${card.id} p${panel.no}: 여백 힌트`);
    }
  }
});

test('v101 합성 입력(overlay)이 70장 전부 완전하다 — 종류·자리·꼬리·연결·영문·한글', () => {
  let boxes = 0;
  const kinds = { speech: 0, thought: 0, burst: 0, caption: 0, ui: 0 };
  const chains = [];
  for (const card of cards) {
    const overlay = comicOverlay(card);
    assert.equal(overlay.id, card.id, `${card.id}: id`);
    assert.equal(overlay.panelCount, card.panels.length, `${card.id}: panelCount`);
    assert.ok(overlay.image.width > 0 && overlay.image.height > 0, `${card.id}: 이미지 크기`);
    const header = comicHeader(card);
    assert.ok(header?.labelKo, `${card.id}: 상단 헤더 화수 라벨`);
    assert.equal(overlay.header.labelKo, header.labelKo, `${card.id}: overlay.header`);
    for (const box of overlay.boxes) {
      boxes += 1;
      kinds[box.kind] += 1;
      assert.ok(COMIC_BUBBLE_TYPES.includes(box.kind) || box.kind === 'caption' || box.kind === 'ui', `${card.id}: kind ${box.kind}`);
      assert.ok(box.en.length > 0, `${card.id} p${box.panel}: 영문`);
      assert.ok(box.ko.length > 0, `${card.id} p${box.panel}: 한글`);
      assert.ok(box.panel >= 1 && box.panel <= overlay.panelCount, `${card.id}: panel 범위`);
      assert.match(box.anchor, /^(upper|lower) (left|right)$/, `${card.id}: 자리 표기`);
      if (box.chain === 'start') chains.push(`${card.id}#${box.panel}`);
    }
    assert.equal(overlay.boxes.length, card.stats.boxes, `${card.id}: 상자 수 = stats`);
  }
  assert.equal(boxes, 125, '합성 상자 125개');
  assert.deepEqual(kinds, { speech: 78, thought: 36, burst: 8, caption: 0, ui: 3 }, '종류별 상자 수');
  assert.deepEqual(chains, ['CM-MV-01-04#1', 'CM-MV-02-05#1', 'CM-MV-04-05#1', 'CM-MV-05-03#1'], '연결 말풍선 4쌍');
});

test('v101 말풍선 종류 — 대본의 [생각]은 구슬 꼬리, [외침]은 폭발형, 긴 [일반]은 연결 2말풍선', () => {
  const byId = id => COMIC_EPISODES.find(card => card.id === id);
  const thought = COMIC_EPISODES.filter(card => card.panels.some(panel => comicPanelBubbles(panel).some(bubble => comicBubbleType(bubble) === 'thought')));
  assert.ok(thought.length >= 30, `생각 말풍선 카드 ${thought.length}장`);
  for (const card of thought) {
    const box = comicPanelBoxes(card.panels[0]).find(item => item.kind === 'thought');
    assert.equal(box.tail, 'down' in {} ? box.tail : box.tail, `${card.id}: 구슬 꼬리 방향 있음`);
    assert.ok(['down', 'up'].includes(box.tail), `${card.id}: 꼬리 방향`);
  }
  const burst = COMIC_EPISODES.filter(card => card.panels.some(panel => comicPanelBubbles(panel).some(bubble => comicBubbleType(bubble) === 'burst')));
  assert.ok(burst.length >= 6, `외침 말풍선 카드 ${burst.length}장`);
  const chainCard = byId('CM-MV-02-05');
  const chainBoxes = comicPanelBoxes(chainCard.panels[0]);
  assert.deepEqual(chainBoxes.map(box => box.chain), ['none', 'start', 'end', 'none', 'none'], '02-05 긴 대사 연결 start/end');
  assert.equal(chainBoxes[1].kind, 'speech', '연결은 [일반] 대사끼리');
});

test('v101 상단 헤더 — 표지·예고는 제목을, 나머지 컷은 화수만 갖는다', () => {
  const covers = COMIC_EPISODES.filter(card => card.pageRole === 'cover');
  const previews = COMIC_EPISODES.filter(card => card.pageRole === 'preview');
  assert.equal(covers.length, 8, '표지 8장');
  assert.equal(previews.length, 5, '예고 5장');
  for (const card of [...covers, ...previews]) {
    const header = comicHeader(card);
    assert.equal(header.kind, card.pageRole, `${card.id}: 헤더 종류`);
    assert.ok(header.titleKo && header.titleEn, `${card.id}: 표지·예고 제목(한/영)`);
    // 표지 제목·화수는 그림 안 캡션이 아니라 헤더 데이터에만 있다.
    for (const panel of card.panels) assert.equal(panel.caption, undefined, `${card.id} p${panel.no}: 표지 캡션 제거`);
  }
  for (const cover of covers) {
    assert.match(cover.header.labelKo, /^\d화$/, `${cover.id}: 화수 라벨`);
    assert.match(cover.header.labelEn, /^EPISODE \d$/, `${cover.id}: 영문 화수`);
    assert.ok(cover.header.subtitleKo, `${cover.id}: 표지 부제`);
  }
  for (const card of COMIC_EPISODES.filter(card => card.pageRole === 'climax')) {
    const header = comicHeader(card);
    assert.equal(header.kind, 'episode', `${card.id}: 본편 컷은 화수 헤더`);
    assert.match(header.labelKo, /^\d화$/, `${card.id}: 화수`);
  }
  // 예고는 다음 화를 가리킨다.
  assert.match(comicHeader(previews[0]).titleKo, /^제2화/, '예고는 다음 화 제목');
});

test('v101 카탈로그 소스에 옛 레터링·말풍선 지시가 실행 문구로 남아 있지 않다', async () => {
  const file = await readFile(new URL('../src/prompts-comic.js', import.meta.url), 'utf8');
  const code = file.replace(/^\s*\/\/.*$/gm, '');
  for (const legacy of ['crisp bold black comic sans-serif English lettering', 'large roomy white oval speech bubbles', "the tail points toward the speaker's mouth", 'lettering: "baked"']) {
    assert.ok(!code.includes(legacy), `옛 문구 0건: ${legacy}`);
  }
  assert.ok(!/comicSilentLettering/.test(code), 'comicSilentLettering 제거');
});
