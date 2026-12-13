// 카메라 앵글 ↔ 근거 면 높이 짝 규칙 (PR #95 교차검수 P3-1 · 설계안 3차 로드맵 9배치).
//
// v102~v115는 앵글(ANGLES)과 근거 면(planes)을 독립적으로 뽑아, 한 문장이 카메라 높이를
// 두 번 다르게 말하는 카드가 쌓였다. v115 전신 105장 중 25장, 상반신 39장 중 3장이 그랬고,
// 상반신은 P3-7-1에서 지면·무릎 높이 문구만 먼저 막아 두었다.
//
// 이 파일은 근거 면의 높이를 네 등급으로 나누고, 앵글이 말하는 높이에 맞는 근거 면만 고르게 한다.
//   ground  바닥·부츠·바닥재 — 카메라 높이가 지면
//   hip     힙·허리·창틀·팔꿈치 — 카메라 높이가 허리
//   body    어깨·가슴·턱·목 — 카메라 높이가 상체
//   over    머리 위·천장·차양 — 카메라가 머리 위
//
// 앵글 등급(ANGLES의 실제 문구):
//   floor  `from the floor`            지면
//   knee   `from knee height`          무릎
//   hip    `from hip height`           허리
//   mid    `at eye level`·`at chin height`·`from chest height`·`level with her collarbone`·`from shoulder height`
//   above  `from just above her brow`·`from a step above her`
//
// 어긋남(defect)의 기준 — 한 문장이 화면 높이를 스스로 부정하는 경우만 본다.
//   ① 앵글이 지면·무릎·허리인데 근거 면이 상체·머리 위(카메라가 낮다고 했는데 면은 어깨 위)
//   ② 앵글이 머리 위인데 근거 면이 지면(카메라가 위라고 했는데 면은 바닥)
// 생성기(`generate-anime-v11x.mjs`)와 감사(`audit-v11x.mjs`)가 이 함수를 함께 쓰므로
// "생성기가 만든 카드는 감사에서 0건"이 구조적으로 보장된다.

const GROUND_WORDS = /\b(?:floor|floorboards|sand|gravel|ground|cobbles?|paving|path|grass|mat|carpet|aisle|steps?|earth|shingle|deck|dock|soil|stones?|tiles?|boards?|asphalt|pavement|planks?|snow|ice|water|kerb|curb|boots?|shoes?|toes|heels|ankles?|feet|foot)\b/i;
const HIP_CUE = /\b(?:at|behind|beside|near|by) her (?:hip|waist|elbow)\b|\bat the (?:sill|counter lip|table lip|bench edge|ledge)\b/i;
const BODY_CUE = /\b(?:at|across|along|behind|near|by) her (?:shoulders?|chest|collar|chin|neck|ribs)\b|\bat (?:her|the) (?:shoulder|chest|collar|chin) (?:height|line)\b/i;
const OVER_CUE = /\b(?:overhead|above her head|above her hair|above her|ceiling|rafters?|eaves?|awning|sign band|lamp arm|pipe run|pipe joint|wire line|wire span|light string|curtain rod|transom|tower face|stair rail|roof beam|truss|lintel|hood edge|far span|sky band|sky gap|open sky|dust sky|gallery|arch stone|arch base)\b/i;
// PR #99 교차검수 P2-1: `the board above`·`the route board above` 같은 **머리 위 안내판** 문구가
// GROUND_WORDS의 `boards?`에 먼저 걸려 지면(ground)으로 오분류됐다. 그래서 짝 규칙이 정상 문장을
// 결함으로 보고 앵글을 지면 등급으로 바꿔 `KA-V103-YANAGIO03`이 `from the floor` +
// `with the board above`라는 자기모순 문장이 됐다. `board(s) … above`는 머리 위(over) 등급이다.
const BOARD_ABOVE = /\bboards?\b(?:\s+\w+){0,3}\s+above\b/i;

const ANGLE_CLASS = [
  ['from the floor', 'floor'],
  ['from knee height', 'knee'],
  ['from hip height', 'hip'],
  ['from just above her brow', 'above'],
  ['from a step above her', 'above'],
  ['from shoulder height', 'mid'],
  ['at eye level', 'mid'],
  ['from chest height', 'mid'],
  ['at chin height', 'mid'],
  ['level with her collarbone', 'mid']
];

/** 근거 면 문구의 높이 등급. 높이를 직접 말하는 어구(어깨·힙)를 지면 단어보다 먼저 본다. */
export function planeClassOf(plane) {
  const text = String(plane ?? '');
  if (BODY_CUE.test(text)) return 'body';
  if (HIP_CUE.test(text)) return 'hip';
  if (OVER_CUE.test(text) || BOARD_ABOVE.test(text)) return 'over';
  if (GROUND_WORDS.test(text)) return 'ground';
  return 'body';
}

/** 카메라 문장에서 앵글 문구의 높이 등급. */
export function angleClassOf(cameraLine) {
  const text = String(cameraLine ?? '');
  const hit = ANGLE_CLASS.find(([phrase]) => text.includes(phrase));
  return hit ? hit[1] : null;
}

/** 앵글 등급마다 함께 쓸 수 있는 근거 면 등급. */
export const ALLOWED_PLANES = {
  floor: ['ground'],
  knee: ['ground'],
  hip: ['ground', 'hip'],
  mid: ['ground', 'hip', 'body', 'over'],
  // PR #96 교차검수 P3-4: 주석 ②(머리 위 앵글 + 지면 면 = 결함)를 코드로도 잡는다.
  // 생성기는 ANGLES_FOR_PLANE[ground]에 `above`가 없어 이 조합을 만들지 않지만,
  // 손으로 고친 카드·다른 배치가 만들면 감사가 놓치던 구멍이었다.
  above: ['hip', 'body', 'over']
};

/** 근거 면 등급에 함께 쓸 수 있는 앵글 등급(생성기가 고를 후보). */
export const ANGLES_FOR_PLANE = {
  ground: ['floor', 'knee', 'hip', 'mid'],
  hip: ['hip', 'mid'],
  body: ['mid', 'above'],
  over: ['mid', 'above']
};

/** 카메라 문장에서 근거 면 문구를 뽑는다. */
export function planeOf(cameraLine) {
  const match = String(cameraLine ?? '').match(/(?:with )?([^,;.]+?)\s+(?:carrying the lens height|giving the lens its height|fixes the camera height)/);
  return match ? match[1].trim() : '';
}

/**
 * 카메라 한 줄의 앵글 높이와 근거 면 높이가 어긋나면 사유 문자열을, 맞으면 null을 돌려준다.
 * @param {string} cameraLine 카드 2블록(카메라) 문장
 */
export function cameraPairDefect(cameraLine) {
  const plane = planeOf(cameraLine);
  if (!plane) return '근거 면 문구 없음';
  const angle = angleClassOf(cameraLine);
  if (!angle) return '앵글 문구 미상';
  const level = planeClassOf(plane);
  return ALLOWED_PLANES[angle].includes(level) ? null : `앵글 ${angle} ↔ 근거 면 ${level}`;
}

export { ANGLE_CLASS };

