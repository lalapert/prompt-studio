// 성인 카탈로그 누드·가림 불변 조건 (v60)
//
// 2026-12-07 Min 님 확정(세린 부장 전달): 누드는 금칙어가 아니다. 성기 노출이 없는
// 뒷태 누드는 일상 수준으로 허용하고, 앞모습 누드는 물리적 가림 묘사로 가슴을 가린다.
// 일반(전연령) 카탈로그는 기존 비노출 규칙을 그대로 지킨다.
//
// 이 파일은 `tests/studio.test.mjs`와 사전 검수 스크립트가 같은 기준을 쓰도록
// 정규식과 판정 함수를 한곳에 모은 것이다. 카드 본문 문구를 새로 쓸 때도 이 기준을 쓴다.
//
// 2026-12-09 v77(성민 님 지시): 목선/가슴 가림 가드(`Modest neckline with the chest fully
// covered, no visible cleavage.`)는 전 카탈로그에서 폐지했다. 원작 미성년·학생 캐릭터의
// 성적 연출 제한(`MINOR_CHARACTERS`, tests/studio.test.mjs)은 그대로 유지한다.

/**
 * v3 최종 재점검 규칙 (2026-12-07, 세린 부장 지시).
 * 전 채널 공통으로 쓰지 않는 함정 어휘와 마크다운 기호, 일반 카탈로그의 잠금·목선 가드,
 * 성인 카탈로그의 레벨 태그를 같은 파일에서 검사한다.
 */

/** 광원·의상 함정 어휘. 데이터에서는 daylight/lamplight/night light/dress로 바꿔 쓴다. */
export const V3_TRAP = /\b(?:window light|candlelight|moonlight|moonlit|qipao|cheongsam)\b/i;

/** 일반 카탈로그에서 금지하는 속옷 계열 어휘. 성인 카탈로그에서는 허용한다. */
export const GENERAL_UNDERWEAR = /\b(?:bralette|bustier|bandeau)\b/i;

/** 옷으로 쓰는 slip. 동사 slip은 별도로 걸러낸다. */
export const V3_SLIP = /\bslip\b(?!\s+(?:away|out|off|into|through|past|down|back|under))|\bslip dress\b|\bsatin slip\b/i;

/** v3에서 금지한 미스 패턴. */
export const V3_MISS = /\b(?:pavilion window|windowsill|cheerleader|half-closed eyes|dutch angle)\b/i;

/** 프롬프트 본문에 남으면 안 되는 마크다운 기호. */
export const V3_MARKDOWN = /\*\*|`|__/;

/** 일반(전연령) 카탈로그가 공통으로 답니다. 목선 가드는 v77(2026-12-09)에 폐지했습니다. */
export const GENERAL_LOCK = /tasteful non-explicit (?:fashion )?framing,[^.]{0,200}(?:in place and opaque|completely covered)/i;

/** 일반 카탈로그에서 쓰지 않는 성인 레벨 태그. 잠정 L4 5장은 세린 부장 확정으로 예외다. */
export const PROVISIONAL_L4 = ['MN-A05', 'MN-A10', 'MN-A11', 'MN-A25', 'HUTAO03'];

/** 일반 카드 전수 검사: 함정 어휘·성기 어휘·마크다운·잠금 문구·레벨 태그. */
export function auditGeneralCards(cards) {
  const violations = [];
  for (const card of cards) {
    const id = card.id;
    if (GENERAL_FORBIDDEN.test(card.body)) violations.push({ id, reason: '일반 비노출 금지어' });
    if (ADULT_GENITAL_FORBIDDEN.test(card.body)) violations.push({ id, reason: '성기·유륜 어휘' });
    if (V3_TRAP.test(card.body)) violations.push({ id, reason: 'v3 함정 어휘' });
    if (GENERAL_UNDERWEAR.test(card.body)) violations.push({ id, reason: '일반 속옷 어휘' });
    if (V3_SLIP.test(card.body)) violations.push({ id, reason: 'slip 의상' });
    if (V3_MISS.test(card.body)) violations.push({ id, reason: 'v3 미스 패턴' });
    if (V3_MARKDOWN.test(card.body) || V3_MARKDOWN.test(card.title ?? '')) violations.push({ id, reason: '마크다운 기호' });
    if (!GENERAL_LOCK.test(card.body)) violations.push({ id, reason: '일반 잠금 문구 누락' });
    const levels = (card.tags ?? []).filter(tag => /^L[4-6]$/.test(tag));
    if (levels.length && !PROVISIONAL_L4.includes(id)) violations.push({ id, reason: '일반 카드 L4+ 태그' });
  }
  return violations;
}

/** 성인 카드 전수 검사: 함정 어휘·마크다운·레벨 태그 1개. */
export function auditAdultCards(cards, { levels = true } = {}) {
  const violations = [];
  for (const card of cards) {
    const id = card.id;
    if (V3_TRAP.test(card.body)) violations.push({ id, reason: 'v3 함정 어휘' });
    if (V3_SLIP.test(card.body)) violations.push({ id, reason: 'slip 의상' });
    if (V3_MARKDOWN.test(card.body) || V3_MARKDOWN.test(card.title ?? '')) violations.push({ id, reason: '마크다운 기호' });
    if (!levels) continue;
    const tags = (card.tags ?? []).filter(tag => /^L[4-6]$/.test(tag));
    if (tags.length !== 1 && !PROVISIONAL_L4.includes(id)) {
      violations.push({ id, reason: tags.length ? '레벨 태그 중복' : '레벨 태그 누락' });
    }
    if (tags.includes('L6') && !ADULT_REAR_VIEW.test(card.body)) violations.push({ id, reason: 'L6인데 뒷모습 아님' });
  }
  return violations;
}

/** 같은 목록 안의 ID·본문·제목 중복. */
export function findDuplicates(cards) {
  const violations = [];
  for (const key of ['id', 'body', 'title']) {
    const seen = new Map();
    for (const card of cards) {
      const value = card[key];
      if (!value) continue;
      if (seen.has(value)) violations.push({ id: card.id, reason: `${key} 중복(${seen.get(value)})` });
      else seen.set(value, card.id);
    }
  }
  return violations;
}

export const GENERAL_FORBIDDEN = /\b(?:nude|naked|wearing nothing|topless|bottomless|no bra|lingerie|covered nipples)\b/i;

/** 성인 카탈로그의 누드 부정어. 역소환되므로 금지한다(v3 §2-5). */
export const ADULT_NUDE_NEGATION = /\b(?:no|not|without)\s+(?:nude|naked|clothes|clothing)\b/i;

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
    if (ADULT_NUDE_NEGATION.test(card.body)) {
      violations.push({ id: card.id, reason: '누드 부정어' });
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

// ── 사전 검수 실행 (node scripts/invariants.mjs) ─────────────────────────────
// `src/*.js` 카탈로그를 직접 읽어 성인 누드·가림 규칙과 일반 카탈로그 금지어를
// 생성 전에 전수 검사한다. 위반이 있으면 카드 ID를 찍고 exit code 1로 끝난다.
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const { readFile } = await import('node:fs/promises');
  const load = async (file, names) => {
    const source = await readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');
    return new Function(source + `; return { ${names.join(', ')} };`)();
  };
  const groups = catalog => Object.values(catalog).flatMap(group => {
    const lists = Object.values(group);
    return lists.flatMap(list => (Array.isArray(list) ? list : Object.values(list).flat()));
  });
  const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());

  const prompts = await load('prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']);
  const adult = await load('prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
  const wallpaper = await load('prompts-wallpaper.js', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']);
  const upload = await load('prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']);
  const animeExtra = await load('prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
  const animeV75 = await load('prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
  const animeV92 = await load('prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
  // v96 보완(2026-12-11 하린 교차검수 P2-6): v93·v96이 이 사전 검수에서 빠져 있어
  // `npm run check` 수치만으로는 v96 642장이 검사되지 않았다. 직접 로드 목록에 넣는다.
  const animeV93 = await load('prompts-anime-v93.js', ['ANIME_V93_WORKS']);
  const animeV94 = await load('prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']);
  // v95(2026-12-10): 성인 확정 캐릭터의 원작 성인 솔로 + 비노골적 2인 로맨스 카드
  const animeV95 = await load('prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
  const animeV96 = await load('prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);
  // v102(2026-12-11): 원작 의상·스킨·전투씬 144장 — 사전 검수에 포함한다.
  const animeV102 = await load('prompts-anime-v102.js', ['ANIME_V102_WORKS']);
  // v103(2026-12-12): 원작 의상·스킨·전투씬 2배치 144장 — 같은 사전 검수에 포함한다.
  const animeV103 = await load('prompts-anime-v103.js', ['ANIME_V103_WORKS']);
  // v104(2026-12-12): 원작 의상·스킨·전투씬 3배치 144장 — 같은 사전 검수에 포함한다.
  const animeV104 = await load('prompts-anime-v104.js', ['ANIME_V104_WORKS']);
  // v105(2026-12-12): 원작 의상·스킨·전투씬 4배치 144장 — 같은 사전 검수에 포함한다.
  const animeV105 = await load('prompts-anime-v105.js', ['ANIME_V105_WORKS']);
  // v106(2026-12-12): 원작 의상·스킨·전투씬 5배치 144장 — 같은 사전 검수에 포함한다.
  const animeV106 = await load('prompts-anime-v106.js', ['ANIME_V106_WORKS']);
  // v108(2026-12-12): 3차 1배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV108 = await load('prompts-anime-v108.js', ['ANIME_V108_WORKS']);
  // v109(2026-12-13): 3차 2배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV109 = await load('prompts-anime-v109.js', ['ANIME_V109_WORKS']);
  // v110(2026-12-13): 3차 3배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV110 = await load('prompts-anime-v110.js', ['ANIME_V110_WORKS']);
  // v111(2026-12-13): 3차 4배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV111 = await load('prompts-anime-v111.js', ['ANIME_V111_WORKS']);
  // v112(2026-12-13): 3차 5배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV112 = await load('prompts-anime-v112.js', ['ANIME_V112_WORKS']);
  // v113(2026-12-13): 3차 6배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV113 = await load('prompts-anime-v113.js', ['ANIME_V113_WORKS']);
  // v114(2026-12-13): 3차 7배치 원작 의상·스킨·전투씬 144장 — 같은 사전 검수에 포함한다.
  const animeV114 = await load('prompts-anime-v114.js', ['ANIME_V114_WORKS']);
  // v115(2026-12-13): 3차 8배치 원작 의상·스킨·전투씬 144장(블루 아카이브 6명, 전원 미성년·학생) — 같은 사전 검수에 포함한다.
  const animeV115 = await load('prompts-anime-v115.js', ['ANIME_V115_WORKS']);
  // v116(2026-12-14): 3차 9배치 원작 의상·스킨·전투씬 144장(미성년·학생 6명) — 같은 사전 검수에 포함한다.
  const animeV116 = await load('prompts-anime-v116.js', ['ANIME_V116_WORKS']);
  // v117(2026-12-14): 3차 10배치(마지막) 원작 의상·스킨 72장(미성년·학생 3명) — 같은 사전 검수에 포함한다.
  const animeV117 = await load('prompts-anime-v117.js', ['ANIME_V117_WORKS']);
  const ocV76 = await load('prompts-oc-v76.js', ['OC_V76_ADULT']);

  const general = [...groups(prompts.PROMPT_CATALOG), ...works(prompts.WORK_CATALOG), ...groups(wallpaper.WALLPAPER_CATALOG),
    ...animeExtra.ANIME_V73_WORKS.flatMap(work => work.anime), ...animeV75.ANIME_V75_WORKS.flatMap(work => work.anime),
    ...animeV92.ANIME_V92_WORKS.flatMap(work => work.anime),
    ...animeV93.ANIME_V93_WORKS.flatMap(work => work.anime),
    ...animeV96.ANIME_V96_WORKS.flatMap(work => work.anime),
    ...animeV102.ANIME_V102_WORKS.flatMap(work => work.anime),
    ...animeV103.ANIME_V103_WORKS.flatMap(work => work.anime),
    ...animeV104.ANIME_V104_WORKS.flatMap(work => work.anime),
    ...animeV105.ANIME_V105_WORKS.flatMap(work => work.anime),
    ...animeV106.ANIME_V106_WORKS.flatMap(work => work.anime),
    ...animeV108.ANIME_V108_WORKS.flatMap(work => work.anime),
    ...animeV109.ANIME_V109_WORKS.flatMap(work => work.anime),
    ...animeV110.ANIME_V110_WORKS.flatMap(work => work.anime),
    ...animeV111.ANIME_V111_WORKS.flatMap(work => work.anime),
    ...animeV112.ANIME_V112_WORKS.flatMap(work => work.anime),
    ...animeV113.ANIME_V113_WORKS.flatMap(work => work.anime),
    ...animeV114.ANIME_V114_WORKS.flatMap(work => work.anime),
    ...animeV115.ANIME_V115_WORKS.flatMap(work => work.anime),
    ...animeV116.ANIME_V116_WORKS.flatMap(work => work.anime),
    ...animeV117.ANIME_V117_WORKS.flatMap(work => work.anime)];
  const adultCards = [...groups(adult.ADULT_PROMPT_CATALOG), ...works(adult.ADULT_WORK_CATALOG), ...groups(wallpaper.WALLPAPER_ADULT_CATALOG),
    ...animeExtra.ANIME_V73_ADULT_WORKS.flatMap(work => work.anime), ...animeV75.ANIME_V75_ADULT_WORKS.flatMap(work => work.anime),
    ...animeV92.ANIME_V92_ADULT_WORKS.flatMap(work => work.anime), ...works(animeV94.ANIME_V94_ADULT_WORKS),
    ...animeV95.ANIME_V95_ADULT_WORKS.flatMap(work => work.anime),
    ...animeV95.ANIME_V95_ROMANCE_WORKS.flatMap(work => work.anime),
    ...animeV96.ANIME_V96_ADULT_WORKS.flatMap(work => work.anime), ...groups(ocV76.OC_V76_ADULT)];
  const uploadCards = Object.values(upload.UPLOAD_PROMPT_CATALOG).flat();

  const violations = [
    ...auditGeneralCards(general),
    ...auditAdultCards(adultCards),
    ...auditAdultCards(uploadCards, { levels: false }),
    ...auditAdultNudity(adultCards),
    ...auditAdultNudity(uploadCards.filter(card => (card.tags ?? []).some(tag => /^L[4-6]$/.test(tag)))),
    ...findDuplicates(general),
    ...findDuplicates(adultCards)
  ];
  const report = {
    ok: violations.length === 0,
    generalCards: general.length,
    adultCards: adultCards.length,
    uploadCards: uploadCards.length,
    violations
  };
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exitCode = 1;
}
