// 카드 본문 문장 검사 — 치환·조합 흔적(단어 접합·중복어).
//
// 2026-12-10 하린 교차 검수(지표 29): v91의 목선 가드 일괄 치환이 단어 경계를 지키지 않아
// `openbone` · `fully with the collar open` · `with the collar open with …` · `face down down`
// 13건(11장)을 남겼다. 원인은 `/buttoned to the collar/` 같은 정규식이 `collarbone` · `…collar with …`
// 안쪽까지 물은 것이다. 아래 두 표가 그 기준을 한 곳에 모은다 — 수선 스크립트
// (`scripts/fix-word-joins.mjs`) · 생성기 · 검증기 · 테스트가 같은 정의를 쓴다.

// 수선 규칙 — 모두 단어 경계(\b)를 쓴다. 앞으로 같은 치환을 다시 돌려도 문장이 깨지지 않는다.
export const GUARD_REWRITES = [
  // `buttoned to the collarbone`을 `buttoned to the collar`로 물면 `bone` 꼬리가 남는다.
  // \b가 `collarbone` 안쪽을 막으므로 이제 걸리지 않는다(걸리지 않는 것을 확인하는 규칙).
  { name: 'collarbone 경계', from: /\bbuttoned to the collarbone\b/gi, to: 'with the collar open' },
  { name: 'collar 경계', from: /\bbuttoned to the collar\b(?!bone)/gi, to: 'with the collar open' },
  // `fully buttoned`를 지우면서 `fully`가 남은 잔재.
  { name: 'fully 잔재', from: /\bfully (?:with the collar open)\b/gi, to: 'with the collar open' },
  // `buttoned to the collar with …`를 기계 치환한 흔적(이중 with).
  { name: '이중 with', from: /\bwith the collar open with (?=(?:the )?[a-z])/gi, to: 'with the collar open and ' },
  // 이미 `open`인 칼라 뒤에 붙은 `bone` 꼬리.
  { name: 'openbone', from: /\bopenbone\b/gi, to: 'open' },
  // 소품(`a phone face down`) + 동작(`sets … down`)이 겹친 흔적.
  { name: 'down 중복', from: /\bdown down\b/gi, to: 'down' },
  // 문장부호 잔재 — `fully buttoned`를 빼면서 `,.`가 남았다(VERAA12).
  { name: '쉼표·마침표 겹치', from: /,\.\s*/g, to: '. ' }
];

// 결과 문장에 남으면 안 되는 흔적. 생성기·검증기·테스트가 이 하나를 본다.
// `on on`(예: `squarely on on a 50mm lens`)은 v90 카메라 문장에 원래 있던 표기이고 이번 보완에서
// 카메라 문장을 고정하기로 했으므로(지표 27) 대상이 아니다.
export const WORD_JOIN_TRACE = /\bopenbone\b|\bfully with\b|\bdown down\b|\bwith the collar open with\b|\bwith with\b|\band and\b|\bthe the\b|\bof of\b|\ba a\b/i;

export const findWordJoinTrace = text => {
  const match = String(text).match(WORD_JOIN_TRACE);
  return match ? match[0] : null;
};

// 구두점·문단 구조 흔적. 하린 교차 검수 문장 품질 지표가 쓰는 `..`·`.,`·`,,`·`\n\n\n`·이중 공백.
export const PUNCT_DEFECT = /\.\.|,\s*\.|,\s*,|\n\n\n| {2,}|\t/;

export const findPunctDefect = text => {
  const match = String(text).match(PUNCT_DEFECT);
  return match ? match[0] : null;
};
