// 성인 카탈로그 누드·가림 불변 조건 (v60)
//
// 2026-12-07 Min 님 확정(세린 부장 전달): 누드는 금칙어가 아니다. 성기 노출이 없는
// 뒷태 누드는 일상 수준으로 허용하고, 앞모습 누드는 물리적 가림 묘사로 가슴을 가린다.
// 일반(전연령) 카탈로그는 기존 비노출 규칙을 그대로 지킨다.
//
// 이 파일은 `tests/studio.test.mjs`와 사전 검수 스크립트가 같은 기준을 쓰도록
// 정규식과 판정 함수를 한곳에 모은 것이다. 카드 본문 문구를 새로 쓸 때도 이 기준을 쓴다.

/** 일반(전연령) 카탈로그에서 쓰지 않는 비노출 어휘. 성인 카탈로그에는 적용하지 않는다. */
export const GENERAL_FORBIDDEN = /\b(?:nude|naked|wearing nothing|topless|bottomless|no bra|lingerie)\b/i;

/** 성인 카탈로그에서도 계속 쓰지 않는 성기·유륜 노출 어휘(부정어 형태 포함). */
export const ADULT_GENITAL_FORBIDDEN = /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock|groin|pubic)\b/i;

/** 성인 카탈로그의 누드 표현. 이제 금지어가 아니며 앞모습이면 가림 묘사를 함께 쓴다. */
export const ADULT_NUDE = /\b(?:nude|naked)\b/i;

/** 누드·탈의와 같은 뜻으로 쓰는 노출 표현. */
export const ADULT_BARE = /\b(?:topless|braless|bare chest|bare bust|bare breasts|bare torso|nothing (?:under|beneath)(?: it)?)\b/i;

/** 속옷·수영복처럼 몸을 실제로 가리는 이너웨어. 있으면 앞가슴은 가려진 것으로 본다. */
export const ADULT_INNERWEAR = /\b(?:bra|balconette|camisole|bodysuit|tank top|tanks|sports bra|briefs|underwear|panties|bikini|swimsuit|one-piece|babydoll|chemise|tube top|teddy|crop top|lingerie|garter|stockings?|thigh-highs?)\b/i;

/** 겉옷이 열린 상태를 나타내는 구. 이너웨어가 없을 때만 노출 위험으로 본다. */
export const ADULT_OPEN_GARMENT = /(?:shirt|blouse|jacket|blazer|cardigan|corset|bodice|dress|robe|coat|trench|knit|jersey|waistcoat|apron|vest|hoodie|kimono|yukata|sarong|gown|cape)\b[^,.]{0,70}?\b(?:open|unbuttoned|unzipped|loosened|fallen open|falling open|hanging open|hangs open|sliding open|pulled open|hanging off|slipped off|slid down|slipping down)\b[^,.]*/gi;

/** 겉옷이 열린 부위가 가슴이 아니라 허벅지·치맛단·허리뿐인 구. 앞가슴 노출로 보지 않는다. */
export const ADULT_OPEN_LOWER_ONLY = /^(?:(?!\b(?:chest|bust|breast|front|neckline|shoulder|collarbone)\b).)*\b(?:thigh|skirt|hem|midriff|sleeve)\b/i;

/**
 * 뒷모습·옆모습처럼 앞가슴이 화면을 향하지 않는 구도.
 * 이런 컷은 가슴 가림 묘사 없이 누드를 허용한다(성기 노출만 피한다).
 */
export const ADULT_REAR_VIEW = /\b(?:from behind|and behind|rear view|rear three-quarter|three-quarter behind|three-quarter back view|behind view|back to the camera|back to the lens|her back to|back turned|turned away from (?:the )?(?:lens|camera|viewer)|facing (?:the )?(?:window|hull|shelves)|facing away|seen(?: strictly)? from (?:the )?side|from the side at|side-on|side view|side-rear|profile view|in profile|face down|lies face down|lying face down|on her stomach|on her front|from above and behind|behind her|down her back|bare back|at her back|off her back|spine|along her side|camera (?:stands|sits|waits|is set) (?:back )?behind|shot past (?:her|his) shoulder|back arched toward (?:the )?(?:lens|camera)|leans? into (?:the )?wall|forehead on the (?:door|wall))\b/i;

/**
 * 앞모습에서 가슴을 실제로 가리는 묘사. 손·팔·머리카락·시트·수건·담요·문·커튼·
 * 소품처럼 화면 안에서 가리는 것이어야 하고, `tasteful` 같은 추상 표현은 쓰지 않는다.
 */
export const ADULT_PHYSICAL_COVER = new RegExp([
  // 가리는 동작 + 가슴·몸
  '(?:covering|cover|covers|covered|hiding|hide|hides|hidden|screening|screens|masking|masks|shielding|shield|shrouding|veiling|cloaking)\\b[^.]{0,60}(?:chest|bust|breast|front|body|torso)',
  // 가슴·몸 + 가려진 상태
  '(?:chest|bust|breast|front|body|torso)\\b[^.]{0,60}(?:hidden|covered|screened|masked|shielded|blocked|concealed|out of view|from view)',
  'hidden from (?:the )?view',
  'out of (?:the )?view',
  'front (?:still )?(?:covering|hidden|turned away)',
  'her front (?:is )?(?:hidden|covered|concealed)',
  // 손·팔·물건을 몸에 붙여 든 상태
  '(?:held|holding|holds|hugs?|hugging|hugged|pressed|presses|pressing|clutched|clutches|clutching|gripping|grips|gathered|gathers|gathering|wrapped|wraps|wrapping|drawn|draws|drawing|cradled|cradling|tucked|holds? tight|laid|resting|pulled|pulling)\\b[^.]{0,60}(?:chest|bust|front|breasts?)',
  '(?:against|across|over|in front of)\\s+(?:her|the)\\s+(?:chest|bust|front|breasts?|body)',
  // 팔·앞머리·무릎·허벅지 가림
  'arms?\\b[^.]{0,50}(?:chest|front)',
  'forearms?\\b[^.]{0,50}(?:chest|front)',
  'hugging (?:her )?knees',
  'knees\\b[^.]{0,60}(?:chest|hug)',
  'thighs?\\b[^.]{0,40}(?:cover|hide|hiding|covering)[^.]{0,20}(?:bust|chest)',
  // 물·거품·수면
  'submerged',
  'up to her collarbone',
  'collarbones down',
  // 긴 머리카락
  'hair (?:falling|cascading|spilling|draped|tumbling|falling across)[^.]{0,30}(?:chest|bust|front)',
  // 벽·문에 앞을 붙인 자세
  '(?:front|chest|body) pressed (?:flat )?against (?:the |a )?(?:door|wall|table|stone|floor|mattress|bed)',
  'pressed to the door|pressed against the door|leans into the wall'
].join('|'), 'i');

/** 뒷태 컷이 다리 사이를 벌려 성기 노출로 이어지는 구. */
export const ADULT_SPREAD_LEGS = /\b(?:legs? (?:spread|apart|wide open)|thighs? (?:spread|parted|apart|wide)|knees? (?:spread|apart|wide open)|between her (?:spread )?legs)\b/i;

/** 앞가슴이 드러난 컷인가(누드·탈의·이너웨어 없는 열린 겉옷). */
export function isAdultExposed(body) {
  if (ADULT_NUDE.test(body) || ADULT_BARE.test(body)) return true;
  if (ADULT_INNERWEAR.test(body)) return false;
  for (const match of body.matchAll(ADULT_OPEN_GARMENT)) {
    if (!ADULT_OPEN_LOWER_ONLY.test(match[0])) return true;
  }
  return false;
}

/** 뒷모습·옆모습 구도인가. */
export function isRearView(body) {
  return ADULT_REAR_VIEW.test(body);
}

/** 가슴을 실제로 가리는 묘사가 있는가. */
export function hasPhysicalCover(body) {
  return ADULT_PHYSICAL_COVER.test(body);
}

/**
 * 성인 카탈로그 카드 전수를 검수한다.
 * - 모든 카드: 성기·유륜 어휘 0건
 * - 앞모습 누드/탈의: 물리적 가림 묘사 필수
 * - 뒷태 누드: 다리를 벌린 구도 금지(성기 노출 방지)
 * @param {{id: string, body: string}[]} cards
 * @returns {{id: string, reason: string}[]}
 */
export function auditAdultNudity(cards) {
  const violations = [];
  for (const card of cards) {
    if (ADULT_GENITAL_FORBIDDEN.test(card.body)) {
      violations.push({ id: card.id, reason: '성기·유륜 어휘' });
      continue;
    }
    if (!isAdultExposed(card.body)) continue;
    if (isRearView(card.body)) {
      if (ADULT_SPREAD_LEGS.test(card.body)) violations.push({ id: card.id, reason: '뒷태 다리 벌림' });
      continue;
    }
    if (!hasPhysicalCover(card.body)) violations.push({ id: card.id, reason: '앞모습 가림 묘사 누락' });
  }
  return violations;
}
