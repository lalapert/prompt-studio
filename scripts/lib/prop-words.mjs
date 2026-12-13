// 원작 의상 사전 `detail` 소품 ↔ 카드 `pose` 소품 금지 목록 (v111, 2026-12-13).
//
// PR #90 2차 교차검수(하리 측, `1s5HQHVzoqa1Yn8oLDcUd4dvwtVexiBX0`) P3-6 잔여 관상:
// `JADEO07`(포즈 `one finger on a line of the ledger` + detail `a pen left across an open ledger`) ·
// `SPARKLEO07`(포즈 `the case handle in one hand` + detail `a suitcase set down on the bench`)처럼
// 포즈가 이미 다루는 물건이 배경 `detail`에 또 놓여 같은 사물이 두 번 그려질 수 있었다.
// v110 감사는 `detail`의 **머리 명사 하나**만 포즈와 대조해, 중복 명사가 문장 중간에 있는 건을
// 놓쳤다(교차검수 §6 한계 ①). v111은 detail의 **내용 명사 전체**를 포즈 명사 집합과 대조한다.
//
// 수식어(형용사)·동작어·장소·구조물은 소품이 아니므로 아래 STOP 표로 제외한다. 이 파일 하나를
// 생성기(`generate-anime-v111.mjs`) · 감사(`audit-v111.mjs`) · 테스트(`tests/studio.test.mjs`)가
// 함께 쓰므로, 다음 배치도 같은 기준으로 `detail`을 쓸 수 있다(금지 목록 상설화).

const words = text => String(text).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);

// 관사·대명사·전치사·접속사·be동사 — 명사가 아니다.
const FUNCTION_WORDS = `a an the her his its their this that these those in on at to of for with and or nor but
under over across near against beside besides by from into onto past up down out off through above below along
around between among behind before after during within without as is are was were be been being am it she he
they them there here one two three both each every another own very`.split(/\s+/);

// 수식어·동작어 — 소품의 이름이 아니다.
const ADJ_VERB_WORDS = `folded open raised fallen snow covered small single paper low little spare empty torn
cracked broken frozen wooden wet dried painted sealed stacked loose stray cold hot half fresh cut long
short narrow wide deep bright dark pale soft hard burned flipped set lying
laid standing sitting resting hung hanging dropped spread stuck leaning cooling caught snapped swept turned left
right just only still even already once twice pressed held holding closed shuttered drawn banked lit fitted dressed
worn rolled pushed pulled tied wrapped crossed gathered bound marked gloved bowed plain neat quiet warm cool thick
whole old new near far next last first second third fourth fifth sixth clear`.split(/\s+/);

// 장소·구조물·면 — 소품이 아니라 배경이다(같은 단어가 포즈에 나와도 중복이 아니다).
const PLACE_WORDS = `tabletop wall floor bench rail stair stairs step steps cobble cobbles paving pavement
post rim platform path road verge aisle kerb curb balcony bridge shelf shelves hook ground sand air wing doorway
ledge carpet mat rug tile tiles frame floorboards brick stone stones ice snow water corner nook veranda stall fence
well bed grass shingle deck earth ceiling roof sky gate arch column pillar yard court garden lane street room hall
side edge top line row band eaves awning barrier couch crossing parapet breach concrete pump pallet stove rock slope
circle ring head board trolley stand bar rack sill threshold asphalt plank planks dock pier drain gutter hedge
fireplace hearth windowsill ceiling stairs
table tables crate crates chair chairs window windows counter counters door doors desk desks altar altars`.split(/\s+/);

// 색·재질 — 같은 옷과 소품을 말해도 소품 중복은 아니다(교차검수 P3-4/5의 의상↔detail 검사용).
const COLOUR_MATERIAL_WORDS = `white ivory cream grey gray silver black gold golden pale bone brown chestnut copper
blonde red crimson scarlet green emerald blue navy azure teal cyan violet purple pink rose magenta amber yellow
orange rust olive wool cotton linen leather silk satin velvet denim knit knitted lace fur metal brass iron steel
wood wooden glass dark deep light bright`.split(/\s+/);

export const DETAIL_PROP_STOP = new Set([...FUNCTION_WORDS, ...ADJ_VERB_WORDS, ...PLACE_WORDS, ...COLOUR_MATERIAL_WORDS]);

const contentNouns = text => [...new Set(words(text).filter(word => !DETAIL_PROP_STOP.has(word)))];

/**
 * `detail`의 내용 명사 중 포즈가 이미 다루는 것(단수·복수 변형 포함)을 돌려준다.
 * @param {{detail?: string, pose?: string}} look 사전 장면
 * @returns {string[]} 중복 소품 명사
 */
export function detailPropOverlap(look) {
  const poseWords = new Set(words(look?.pose ?? ''));
  return contentNouns(look?.detail ?? '').filter(word =>
    poseWords.has(word) || poseWords.has(`${word}s`) || poseWords.has(word.replace(/s$/, '')) ||
    poseWords.has(`${word}es`) || poseWords.has(word.replace(/es$/, ''))
  );
}

export { contentNouns as detailPropNouns };

/**
 * `outfit`(3블록 의상 문장)의 내용 명사 중 `detail`(배경 소품)과 겹치는 것을 돌려준다.
 * PR #91 교차검수 P3-4/5: `a wide brimmed hat in her hand` + 배경 `a straw hat set down on a post`,
 * `a black pack` + `a travel pack set down against the rock`처럼 **같은 물건이 두 번** 그려지는 결함.
 * v111의 prop-words는 포즈↔detail만 대조해 이 형태가 범위 밖이었다.
 * @param {{outfit?: string, detail?: string}} look 사전 장면
 * @returns {string[]} 의상↔detail 중복 소품 명사
 */
export function outfitPropOverlap(look) {
  const detailWords = new Set(contentNouns(look?.detail ?? ''));
  return contentNouns(look?.outfit ?? '').filter(word =>
    detailWords.has(word) || detailWords.has(`${word}s`) || detailWords.has(word.replace(/s$/, '')) ||
    detailWords.has(`${word}es`) || detailWords.has(word.replace(/es$/, ''))
  );
}
