// 업로드용 통합 탭 카탈로그 — X 업로드용 · 크랙 업로드용 · 포스타입 업로드용.
//
// 제목 규칙 (2026-12-07 세린 부장 확정): `[용도 · 화풍 · LoRA <강도>] 제목`
//  - 용도: 포스타입 · X · 크랙
//  - 화풍: 반실사 · 실사 · 카라선화 · 예쁜선화 · 색연필선화 · 로판웹툰체 · 애니메
//  - LoRA 강도: `CHECKPOINT_LORA_MATCHING.md` §1의 화풍별 첫 LoRA(화질·화풍 LoRA) 기본값만 쓴다.
//    근거 없는 수치를 지어내지 않는다 — 아래 `UPLOAD_LORA_STRENGTH` 표가 유일한 기준이다.
//
// 포스타입 13장은 `products/postype-12cuts-for-gen.md`(포스타입 「12컷」 생성 시트)의 프롬프트를
// 한 글자도 바꾸지 않고 옮겼다. `description`은 같은 문서의 「포인트」·「팁」 원문이다.
// 크랙 90장은 `collab/2026-12-07_크랙-B안-C안-v3.2-등록최종본.md`의 `{{img::}}` 슬롯 78개에
// 엔딩 이미지 슬롯 12개(§B-5-4 6 + §C-5-4 6)를 더한 전량이다. 엔딩 12장만 `{{img::}}`가 아닌
// 엔딩 화면 전용 필드라 규격이 2:3 세로(1,005×1,490) · 크롭 금지다.
// v69(2026-12-08)에서 세 용도 모두에 17+와 성인(19+) 신작을 더했다 — 포스타입 17+ 4·성인 8,
// 크랙 17+ 6·성인 12(2:3 세로 1,005×1,490 크롭 금지), X 17+ 8·성인 12. 신작 카드는
// 화면에서 처음부터 함께 보이고, 상단 성인 포함 스위치로 19+만 걸러 볼 수 있다.
//
// X 28장은 X 3·5·2계정·`@po00n77` 분석의 전신 비율 가드·입체 구도·광원 절을 적용한 신작이다
// (로판·선화·애니 12장 + 반실사·실사 16장. 반실사·실사 16장 중 4장은 17세급으로,
// `L4`/`L5` 태그와 긍정 가림 묘사를 달고 전연령 8장 사이에 간헐 배치한다.
// v67(2026-12-08)에서 일일 트렌드 3장(`UP-X-IN09` 모텔방 1인칭 · `UP-X-IN10` 컴팩트 뷰티 ·
// `UP-X-SR09` 지하철 승강장 크림슨 장갑)을 더해 X 업로드용은 31장(반실사 9 · 실사 10)이다.
// 세 카드의 `description`에 포스타입 3단 문법(캐릭터 고정 / 취향껏 추가 1개 / 배경은 concept 문장으로 마무리)을 적었다.
//
// 수위: 포스타입·크랙은 전연령(잠금 문구·목선 가림 유지). X는 성민·화수 님 합의선
// (은근한 상황·앞모습 가림·뒷모습 전체 노출·역바니걸까지) 안에서 쓰고,
// 유두·성기의 직접 노출어는 어느 카드에도 넣지 않는다(CI `ADULT_GENITAL_FORBIDDEN`·`GENERAL_FORBIDDEN`).
// X 17세급 4장은 §7-10대로 추상 잠금 문구 대신 수건·시트·팔·옷으로 가리는 긍정 묘사만 쓴다.

// 화풍별 LoRA 기본 강도 (근거: CHECKPOINT_LORA_MATCHING.md §1 — 마스터피스/화풍 LoRA 기본값)
const UPLOAD_LORA_STRENGTH = {
  "반실사": "1.3",      // 화질미감강화_마스터피스 1.3~1.5 (반실사 Others)
  "실사": "0.7",        // RawGirl [Krea2] v3.0 0.70 (한국인 실사 · 인스타)
  "카라선화": "1.5",    // 화질미감강화_마스터피스 1.5 (선화)
  "예쁜선화": "0.9",    // 화질미감강화_마스터피스 0.9
  "색연필선화": "1.0",  // Colorful_Line_Art_Krea2 1.00
  "로판웹툰체": "0.9",  // irt_5433 style Krea2 v1 EP8 0.9 (단독)
  "애니메": "0.5"       // 카라2-애니메 + 마스터피스 0.5 단독
};

// 크랙 업로드용 — B안 『여사친이 계약연애를 제안했다』 · C안 『몰락 영지의 영주가 되었다』
// `collab/2026-12-07_크랙-B안-C안-v3.2-등록최종본.md`의 `{{img::}}` 슬롯 78개(프롤로그 15 + 인챗 63)를
// 같은 순서로 옮기고, 화면 가이드를 매뉴얼 v3의 P0~P7 순서(화풍 → 인물 → 포즈 → 카메라 → 의상 → 장소 → 빛)로
// 완결형 Krea 2 문장으로 풀어 썼다. 등록 규격은 크랙 미디어와 같은 1:1 중앙 안전영역이다.
// 화풍: B안은 반실사(카라반실사 계열, LoRA 1.3), C안은 로판웹툰체(2.5D 애니 톤, LoRA 0.9).
const SEMI_HEAD = "NijiSIS, semi-realistic anime fashion editorial of ";
const SEMI_TAIL = "masterpiece, very aesthetic, zidiusArt.";
const ROFAN_HEAD = "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ";
const ROFAN_TAIL = "soft rofan manhwa rendering with warm gradient tones, clean expressive linework";
const LINE_HEAD = "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights";
const PRETTY_HEAD = "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color";
const COLOR_HEAD = "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.";
const COLOR_TAIL = "loose colored pencil contour lines with visible paper grain and soft graphite shading.";

// 서아린 DNA — 매뉴얼 v3 §3-4 Krea 2 자연어판 원문. 고정 3종(왼쪽 옆머리 탈색 · 오른쪽 눈썹 위 흉터 · 왼손목 팔찌)을
// 모든 컷에 그대로 두고, 의상만 기본·사무실·예식장 셋으로 바꾼다.
const B_DNA = "A 26-year-old Korean woman, 167cm and slim with narrow shoulders, a shoulder-length dark bob with a bleached blonde streak in the side hair over her left ear, straight bangs cut just above her eyebrows, dark brown eyes with slightly downturned outer corners, short sparse lashes, thick straight brows with a small faint scar above the right brow, a full lower lip with the left corner raised about two millimetres, pale skin with a faint flush on the cheeks, and an old repaired leather bracelet on her left wrist";
const B_HOODIE = "an oversized grey hoodie under a black trench coat, faded jeans and worn white sneakers";
const B_OFFICE = "a black fine-gauge knit sweater with a company ID card clipped at the chest, straight dark trousers and low black loafers";
const B_WEDDING = "a navy silk dress with a high neckline and a thin silver necklace, and low heeled shoes";

// C안 인물 DNA — `collab/2026-12-07_크랙-B안-C안-v3.2-등록최종본.md` §C-2-3 [인물]과 §C-9-4 검수 4점.
const C_YULIAN = "a 34-year-old knight commander, 186cm and broad-shouldered, short ash-brown hair kept off his collar, grey eyes, a diagonal scar running from his left cheekbone to his jaw, a neatly mended patch on the right shoulder of his worn chainmail, and old burn scars across the backs of his hands";
const C_MIRA = "a 29-year-old steward, 168cm, with a square jaw, round metal-rimmed spectacles, dark hair pulled back tight, an ink stain on the middle finger of her right hand, and a plum-coloured wool gown with a high collar";
const C_SOFIA = "a 24-year-old mage on loan from the tower, 162cm, with a silver bob parted on her right, a small mole under her left eye, a star-shaped earring on her left ear, violet eyes, and a dark blue travelling coat over a high-necked tunic";
const C_BERN = "a 45-year-old wandering grain merchant, 172cm and heavy around the middle, with a gap-toothed grin, a rust-orange vest over a stained linen shirt, three brass rings on his fingers";
const C_ISABEL = "a 31-year-old neighbouring liege, 174cm, with dark chestnut hair in a low knot, cold grey eyes, a dark green riding habit with a high collar, and a signet ring on her right hand";
const C_LOCK = "Tasteful non-explicit framing, every garment stays fully in place and opaque.";
const B_HAYUN = "a 26-year-old Korean woman with long dark wavy hair falling past her shoulders, round brown eyes and a soft wide face";
const B_MINJAE = "a 29-year-old Korean man with short black hair pushed back from his forehead, a plain white shirt with the top button open and the sleeves rolled up";
const B_DOHYUN = "a 33-year-old Korean man with neatly parted dark hair and a clean-shaven jaw, wearing a long charcoal wool coat over a grey suit and a thin silver watch";

// X 업로드용 인물 DNA — 화풍마다 한 명을 고정하고 의상·구도만 바꾼다(같은 사람이 시리즈로 읽히게).
const X_NOBLE_DNA = "a 24-year-old noblewoman, 7.5 heads tall with a natural head size, waist-length ash-silver hair, amber eyes, a narrow elegant face";
const X_LINE_DNA = "an early-20s woman, 7.5 heads tall with a natural head size, a sharp black hime cut ending at her jaw, icy blue eyes, a small silver ear cuff on the right ear";
const X_PRETTY_DNA = "a young woman, 7.5 heads tall with a natural head size, chin-length straight black hair cut just below her jaw, dark almond eyes, one crimson hairpin above her left ear";
const X_COLOR_DNA = "a young woman, 7.5 heads tall with a natural head size, a messy shoulder-length brown bob and round wire glasses, warm hazel eyes, a small mole under her right eye";
const X_ANIME_DNA = "a woman in her mid-20s, 7.5 heads tall with a natural head size, long violet hair drifting down her back, bright violet eyes with star-shaped highlights, a small gold ring on her right hand";
const PRETTY_TAIL = "clean ink contours with crimson accent shadows, limited monochrome and crimson color palette";

const UPLOAD_CRACK_CARDS = [
    {
      "id": "UP-CR-B01",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B01 · 비 오는 골목의 서아린",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_골목", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "골목", "비", "서아린"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Rain sheets down a narrow Seoul alley at night, and she stands square to the camera in the middle of it with two damp A4 pages pressed flat against her chest, both hands spread over them, chin tucked and shoulders drawn in. The camera rests at her eye height a few steps away and holds her whole figure, her sneakers on the wet asphalt and grey sky between the buildings above. A convenience-store sign glows behind her shoulder and a puddle breaks that glow into orange dashes at her feet. A square frame keeps her face and the pages in the centre, with rain above and road below. Cold storefront light rims her hair while the alley falls into blue-grey shadow. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "프롤로그 1컷. 편의점 불빛을 뒤 어깨에 두고 얼굴과 A4 두 장을 중앙 1:1 안전영역에 넣었습니다. 비를 더 세게 하려면 rain sheets down을 heavy downpour로, 골목을 지하철 출구로 바꿔도 같은 빛이 유지됩니다."
    },
    {
      "id": "UP-CR-B02",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B02 · 여섯 번째 줄이 번진 계약서",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_계약서", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "계약서", "소품"],
      "body": `${SEMI_HEAD}a close view down onto a convenience-store counter at night, the lens a hand's width above the laminate. Two wet A4 pages lie flat with their edges curled from rain, printed with seven numbered lines in plain type, and the sixth line is smeared where water has run through the ink. A woman's pale hand rests across that line with the palm flat and the fingers slightly spread, a red ballpoint pen caught under her index finger. Condensation and a paper coffee cup sit at the edge of the frame, the store's fluorescent light pooling white on the page and leaving her hand in a soft grey shadow. The square crop holds both sheets and the hand in the centre. No face enters the frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2컷. 한글 문구가 읽혀야 하는 컷이라 생성 뒤 타이포 합성을 권합니다. 손바닥이 여섯 번째 줄을 가리게 두면 문장을 몰라도 서사가 전달됩니다."
    },
    {
      "id": "UP-CR-B03",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B03 · 펜을 건네는 두 손",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_펜", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "펜", "손"],
      "body": `${SEMI_HEAD}an extreme close view of two hands meeting over a folded A4 page on a convenience-store counter at night, the lens level with the paper. From the right of the frame a man's hand holds out an open black ballpoint pen, and from the left a woman's hand reaches for it with the fingertips red from cold and a fresh ink stain on the ring finger. Her cuff is grey hoodie cotton and his is a dark jacket sleeve. The fluorescent tube above throws a hard white highlight along the pen barrel and a short shadow of both hands across the page, the rest of the counter falling into cool shadow. Both hands and the pen sit in the centre of the square, blurred store shelves above and the counter edge below. No faces are in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3컷. 얼굴 없이 손만으로 서명 직전의 긴장을 만드는 컷입니다. 손가락이 붙는 사고를 줄이려면 펜을 쥔 손의 관절 위치를 문장에서 하나씩 지정하세요."
    },
    {
      "id": "UP-CR-B04",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B04 · 반쯤 열린 반지하 문",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_반지하", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "반지하", "문"],
      "body": `${SEMI_HEAD}a night view of a basement flat entrance at the foot of a wet concrete stair, the lens at chest height on the landing. A pale yellow door stands ajar with a wedge of warm light falling across the wet step, and a folded black umbrella leans against the door frame with its tip in a puddle. Rain runs down the stairwell wall, a single bulb burns above the door, and a rubber mat lies crooked at the threshold. The square crop centres the door gap and the umbrella, leaving wet steps below and the stair's underside above. Warm tungsten light from inside meets the cold blue of the street behind the camera. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2-2컷. 불이 켜진 문틈과 접힌 우산만으로 기다리는 사람을 암시합니다. 문 안쪽을 더 밝게 하려면 warm tungsten을 warm desk lamp로 바꿔 보세요."
    },
    {
      "id": "UP-CR-B05",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B05 · 손바닥 위의 놋쇠 열쇠",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_열쇠", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "열쇠", "손"],
      "body": `${SEMI_HEAD}a close overhead view of an open palm at a basement doorway, the lens directly above the hand. A small brass key with a worn bow lies across the palm, its teeth catching a thin line of yellow light, and the pale fingers are loosely curled beneath it. Behind the hand the vinyl floor shows a long dry outline where a wet umbrella has stood, and the edge of a grey hoodie sleeve enters at the top of the frame. Warm light from the doorway falls across the palm, cool light from the stair behind. The square frame holds the key and the dry outline in the centre. No face is in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2-2컷. 마른 우산 자국을 배경에 남겨 방금 들어온 사람을 보여 줍니다. 열쇠 크기를 키우려면 directly above를 a hand's width above로 바꾸면 됩니다."
    },
    {
      "id": "UP-CR-B06",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B06 · 액자 자국만 남은 빈방",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_빈방", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "빈방", "배경"],
      "body": `${SEMI_HEAD}an empty basement room seen from the doorway at standing height, the lens level. A pale rectangle marks the wall where a framed picture has been taken down, dust drifting in the air, a half-height window at the back with its curtain pulled aside and grey daylight coming through. One bare bulb hangs unlit from the low ceiling, the vinyl floor is scuffed where furniture stood, and a folded cardboard box sits by the wall. The square crop holds the frame mark and the window in the centre, with ceiling above and floor below. Flat overcast light through the window, one weak warm reflection on the bulb. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3-1컷. 이사 나간 방의 빈 느낌은 액자 자국과 먼지로 만듭니다. 방을 원룸으로 바꿔도 같은 문장 구조가 그대로 통합니다."
    },
    {
      "id": "UP-CR-B07",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B07 · 가방 끈을 쥔 두 손",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_계약서가방", "업로드용", "크랙", "반실사", "여사친", "프롤로그", "가방", "손"],
      "body": `${SEMI_HEAD}a close view of two hands gripping a canvas bag strap at waist height, the lens slightly below the hands. Both hands are clenched around the strap with the knuckles pale and the tendons standing, the left wrist showing an old repaired leather bracelet, and a corner of white A4 paper with a printed line showing inside the open bag. A grey hoodie sleeve and the black edge of a trench coat frame the hands. The scene sits in a dim stairwell with a single warm bulb above and cool shadow behind. The square crop centres the hands and the paper corner, with the bag's dark interior below. No face is in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3-2컷. 하얗게 힘준 손등과 가방 안 계약서 모서리로 결심을 보여 줍니다. 팔찌는 왼손목에 두어야 DNA가 유지됩니다."
    },
    {
      "id": "UP-CR-B08",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B08 · 팔짱 끼고 무표정",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_무표정", "업로드용", "크랙", "반실사", "여사친", "서아린", "무표정", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She stands facing the lens with her arms folded tight across her chest, her weight on one hip and her mouth closed in a flat line, and her eyes hold the camera without moving. The frame is a waist-up square taken from a step back at her own height, her folded arms and still face sitting in the middle with empty rain-blurred street above and below. Behind her the alley wall is dark brick with a shuttered shop and a strip of wet pavement. Flat grey daylight, no catchlight drama, a faint shadow under her jaw. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "기본 표정 카드. 감정을 지우고 눈꼬리만 남기는 것이 이 캐릭터의 기본값입니다. 팔짱은 손을 숨기므로 손가락 사고도 함께 줄어듭니다."
    },
    {
      "id": "UP-CR-B09",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B09 · 눈을 가늘게 뜨고 째려봄",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_째려봄", "업로드용", "크랙", "반실사", "여사친", "서아린", "째려봄", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Her eyes narrow to a hard line and her chin dips a little, one brow pulling down, while her shoulders stay square to the lens. The camera looks slightly up at her from just below eye level in a narrow office corridor, cropping her from the hair to the collarbone and leaving a blank strip of corridor wall on either side. A row of closed doors recedes behind her shoulder under a low ceiling. Cool fluorescent light from above lays a thin shadow under her brows and along her jaw. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "독설 직전 0.5초를 잡는 컷입니다. 눈을 가늘게 뜨는 지시는 눈썹과 함께 움직여야 얼굴이 무너지지 않으니 brow를 한 문장에 묶어 두세요."
    },
    {
      "id": "UP-CR-B10",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B10 · 말문이 막힌 어이없음",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_어이없음", "업로드용", "크랙", "반실사", "여사친", "서아린", "어이없음", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. One eyebrow climbs while the other stays low, her lips part a few millimetres, and her head tilts slightly as if she has just heard something absurd. The shot is a three-quarter portrait from across a cafe table, the lens at her chin height, her face placed in the centre of the square with the cafe's blurred window behind her. A ceramic cup and a folded newspaper sit out of focus in the foreground. Warm afternoon light through the window catches one cheek and leaves the other in soft shade. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "웃음 직전의 어이없음입니다. 한쪽 눈썹만 올리는 지시는 Krea 2에서 잘 먹으니 비대칭을 문장으로 분명히 적었습니다."
    },
    {
      "id": "UP-CR-B11",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B11 · 10년 만에 처음 보는 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_미소", "업로드용", "크랙", "반실사", "여사친", "서아린", "미소", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Both corners of her mouth lift at once and the line between her brows finally loosens, her eyes softening as she looks a little past the lens, one hand pushed into her coat pocket. The camera sits a few steps away at shoulder height in a riverside park at dusk, a three-quarter view cropped at the waist with her face and raised cheek at the centre of the square. Bare trees and a low rail fence go soft behind her. Low amber light from the west rims her hair and the tip of her nose, the shaded side cool. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "이 작품에서 가장 비싼 표정입니다. 입꼬리보다 눈매가 먼저 풀리게 쓰는 것이 핵심이며, 이 컷만은 역광을 따뜻한 쪽으로 잡았습니다."
    },
    {
      "id": "UP-CR-B12",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B12 · 하윤 앞에서만 쓰는 가짜 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_가짜미소", "업로드용", "크랙", "반실사", "여사친", "서아린", "가짜미소", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_WEDDING}. Her mouth curves into a courteous smile while her eyes stay flat and unchanged, the muscles around them still, and her chin lifts very slightly toward the lens. The view is a square waist-up portrait taken from across a wedding hall lobby, an out-of-focus guest in a pale cardigan at the edge of the frame. Her face sits in the middle with tall flower arrangements blurred behind her. Warm chandelier light from above and a cool fill from the windows keep the smile bright and the eyes cold. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "입은 웃는데 눈은 웃지 않는 표정입니다. eyes stay flat을 빼면 그냥 기쁜 얼굴이 되므로 이 한 구절을 지우지 마세요."
    },
    {
      "id": "UP-CR-B13",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B13 · 읽히고 싶지 않은 문장에 당황",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_당황", "업로드용", "크랙", "반실사", "여사친", "서아린", "당황", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Her eyes go wide and her hand comes up halfway to her chest as if to stop a sentence, her gaze sliding off to the side of the frame while her lips part. A square upper-body crop taken from the doorway of her flat, the lens slightly above her eye line and tilted down. A shoe rack and a mirror edge fill the blurred background behind her, with the door frame run down one side. Cool hallway light from behind the camera, warm lamp light catching the side of her face. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "시선 회피와 반쯤 든 손이 함께 있어야 당황으로 읽힙니다. 손을 내리면 무표정과 구분이 사라집니다."
    },
    {
      "id": "UP-CR-B14",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B14 · 웃으면서 우는 법",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_눈물참음", "업로드용", "크랙", "반실사", "여사친", "서아린", "눈물참음", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Tears sit pooled along her lower lashes without falling, and she keeps a small smile in place as her eyes shine toward the lens, one hand gripping the opposite sleeve. The frame is a tight square from just across a bus stop, level with her face, her expression filling the centre with a lit shelter panel behind her. Rain haze softens the street lights into pale circles behind her head. Cold white light from the shelter and a faint warm glow from a shop across the road. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "울지 않고 우는 컷입니다. 눈물은 흐르지 않은 채 속눈썹에 고이게 해야 표정이 살고, 입꼬리는 반드시 남겨야 합니다."
    },
    {
      "id": "UP-CR-B15",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B15 · 계약서를 베고 잔 밤",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_잠든", "업로드용", "크랙", "반실사", "여사친", "서아린", "잠든", "책상"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She is asleep with her cheek resting on a folded A4 sheet at her desk, eyes closed and lips slightly apart, one hand still loosely holding a red pen and the other tucked under her sleeve. The camera looks across the desk from a low seat, a square crop that keeps her face and the paper in the middle and leaves the desk edge below. A stack of manuscript pages, a cold cup of tea and a switched-on desk lamp crowd the desk around her. Warm lamp light from the right, deep shadow on the left, the room dark behind her. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "잠든 얼굴은 눈을 감고도 DNA가 읽혀야 합니다. 탈색 옆머리가 책상 위로 떨어지게 두고, 손에 쥔 펜을 남겨 서사를 유지하세요."
    },
    {
      "id": "UP-CR-B16",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B16 · 우산을 안 챙긴 날의 젖은 실루엣",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_젖은", "업로드용", "크랙", "반실사", "여사친", "서아린", "비", "실루엣"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Rain has soaked her bob flat against her temples and darkened the shoulders of her hoodie and coat, the damp fabric hanging heavy but fully covering her, and she stands with one arm wrapped around herself and the other hanging at her side. The view is a square three-quarter from a few metres back under a shop awning, her figure filling the centre with the wet street falling away behind her. A neon sign and a parked scooter blur into the background. Backlit by a bright shop window, her outline drawn in a pale rim while her face falls into soft shade. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "젖은 옷은 실루엣으로만 보여 주는 컷입니다. 안쪽 옷이 비쳐 보이지 않도록 damp fabric hanging heavy but fully covering her를 유지하세요."
    },
    {
      "id": "UP-CR-B17",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B17 · 원고를 덮는 손 (사무실 무표정)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_무표정", "업로드용", "크랙", "반실사", "여사친", "서아린", "사무실", "무표정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_OFFICE}. She sits behind an editorial desk with one hand spread flat over a stack of manuscript pages as if closing an argument, her back straight and her face blank, eyes on the lens. The square frame is a waist-up view from the other side of the desk at her seated height, the ID card and her hand on the papers both inside the centre. Monitors, a mug and a drawer of red pens sit around her, with the newsroom blurred beyond. Cool overhead office light leaves a soft shadow under her jaw and a white highlight on the ID card. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "소개할 때 쓰는 원고를 덮는 손이 이 컷의 주인공입니다. 사원증은 가슴 높이에 두어 직업이 한눈에 읽히게 했습니다."
    },
    {
      "id": "UP-CR-B18",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B18 · 민재가 지나간 뒤 짜증",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_짜증", "업로드용", "크랙", "반실사", "여사친", "서아린", "사무실", "짜증"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_OFFICE}. She has pushed her chair back and pressed the heel of one hand to her forehead, eyes shut and brows drawn together, while loose manuscript pages lie scattered across the desk in front of her. A square three-quarter view taken from beside the desk at shoulder height, her bent head and hand at the centre. The office corridor shows through a glass partition behind her. Late afternoon light through the blinds draws thin bright lines across the papers and the wall. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "짜증은 이마에 손을 대는 동작으로만 표현했습니다. 흐트러진 원고를 함께 두면 상황이 읽히고, 표정을 세게 하지 않아도 됩니다."
    },
    {
      "id": "UP-CR-B19",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B19 · 퇴근 10분 전의 작은 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_미소", "업로드용", "크랙", "반실사", "여사친", "서아린", "사무실", "미소"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_OFFICE} with her black trench coat over her arm. She stands at the end of the row of desks with her bag on one shoulder and her coat folded over her forearm, a small closed smile on her mouth and her eyes turned down to her phone. The shot is square, from a step away and a little below her shoulder, one example in the centre with the row of monitors going soft behind. A wall clock and a stack of printed drafts fill the background. Warm evening light from the window side and a cool ceiling strip make two separate highlights on her hair. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "퇴근 직전의 풀린 얼굴입니다. 코트를 팔에 걸치게 해서 사무실 복장과 외투가 한 컷에 함께 보이게 했습니다."
    },
    {
      "id": "UP-CR-B20",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B20 · 네이비 원피스, 처음 입은 날",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_무표정", "업로드용", "크랙", "반실사", "여사친", "서아린", "예식장", "무표정"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_WEDDING}. She stands alone at the edge of a wedding hall with her hands folded in front of her skirt, chin level and face empty, looking straight into the lens. The square crop is a three-quarter length taken from a few steps back at her own height, her figure centred with a tall white floral arrangement softly out of focus beside her. Polished floor and dressed chairs fall away behind. Warm ceremonial light from the chandeliers above, a cool edge from the far windows on her left shoulder. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "예식장 기본 컷입니다. 네이비 원피스의 높은 목선을 그대로 두어야 다른 두 예식장 컷과 같은 사람으로 보입니다."
    },
    {
      "id": "UP-CR-B21",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B21 · 부케를 받은 척",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_당황", "업로드용", "크랙", "반실사", "여사친", "서아린", "예식장", "당황"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_WEDDING}. She holds a small bouquet of white roses and eucalyptus awkwardly at chest height with both hands too far apart, her eyes sliding off toward the left side of the frame while her lips press together. A square waist-up frame from the aisle side, her hands and face in the middle, the ceremony chairs and a ribboned arch blurred behind her. Warm chandelier light on the flowers, soft shadow across the side of her face away from the lens. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "부케를 어색하게 드는 손 모양이 표정보다 먼저 말합니다. 두 손 사이를 넓게 벌리는 지시를 유지하세요."
    },
    {
      "id": "UP-CR-B22",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B22 · 신부보다 밝은 얼굴",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_미소", "업로드용", "크랙", "반실사", "여사친", "서아린", "예식장", "미소"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_WEDDING}. A wide open smile breaks across her face and her eyes crinkle at the corners, her head turned a quarter away while her glance slides back to the lens from the side. The square view is taken from across the reception table at her seated height, her face centred with a glass and a folded napkin in the blurred foreground. A warm string of lights and a white cake table glow behind her. Candle-warm light from the table and a cool window reflection mix on her skin. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "옆을 보면서 이쪽을 곁눈질하는 미소입니다. 고개를 4분의 1만 돌려야 눈이 사라지지 않고, 눈꼬리 주름을 함께 지시해야 진짜 웃음이 됩니다."
    },
    {
      "id": "UP-CR-B23",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B23 · 하윤의 웃음 (결혼 3주 전)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_웃음", "업로드용", "크랙", "반실사", "여사친", "하윤", "웃음"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a cream knit cardigan over a white blouse. She laughs openly at something off to the side with her shoulders raised, one hand lifted near her collarbone. The square frame is a shoulder-up view from a cafe table at her seated height, her face and hand in the middle. Blurred cups and a window with morning traffic behind her. Soft window daylight from the left, warm bounce on her cheek. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "하윤은 밝은 사람으로만 보여야 대비가 삽니다. 치아가 보이는 열린 웃음과 어깨가 올라간 자세를 함께 적으세요."
    },
    {
      "id": "UP-CR-B24",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B24 · 하윤의 추궁",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_추궁", "업로드용", "크랙", "반실사", "여사친", "하윤", "추궁"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a cream knit cardigan over a white blouse. Her arms are crossed high over her chest, her chin is level and her eyes fix on the lens without blinking. Shot head-on from opposite her, the picture squares her crossed arms and set mouth in the middle of the frame at standing height. A bare apartment wall and a hallway door sit behind her. Even overhead light, a narrow shadow beneath her chin, nothing flattering. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "따뜻한 사람이 추궁할 때의 무서움을 노린 컷입니다. 정면 응시와 팔짱, 그리고 부드러운 빛을 빼는 세 가지가 핵심입니다."
    },
    {
      "id": "UP-CR-B25",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B25 · 부케를 들고 우는 하윤",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_울음", "업로드용", "크랙", "반실사", "여사친", "하윤", "울음", "예식장"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a white satin wedding gown with a high neckline. Tears run down both cheeks and her mouth is pulled into a broken shape while she clutches a bouquet of white roses against her waist with both hands. The square crop is a waist-up frame from a little below her eye line, her wet face centred, the ceremony arch and seated guests blurred behind. Warm chandelier light, wet highlights on her lashes and cheeks. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "우는 얼굴은 눈물과입 모양을 따로 적어야 무너지지 않습니다. 부케를 허리 앞에 두면 손이 안정되고 흰 꽃이 얼굴을 받쳐 줍니다."
    },
    {
      "id": "UP-CR-B26",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B26 · 민재의 눈치 없는 웃음",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["민재_웃음", "업로드용", "크랙", "반실사", "여사친", "민재", "웃음", "사무실"],
      "body": `${SEMI_HEAD}${B_MINJAE}. He grins wide with his eyes squeezed nearly shut and leans an elbow on the top of a monitor, his other hand holding a lanyard. The frame is square and taken from a desk away at his standing height, his laughing face and raised elbow in the middle. Rows of desks and pinned pages fall behind him. Flat daytime office light, a bright reflection on the monitor glass. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "민재는 타이밍이 틀린 밝음으로 존재감을 냅니다. 눈이 거의 감길 만큼 웃는 표정과 모니터에 기대는 자세를 함께 쓰면 캐릭터가 살아납니다."
    },
    {
      "id": "UP-CR-B27",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B27 · 목격자가 된 순간의 민재",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["민재_당황", "업로드용", "크랙", "반실사", "여사친", "민재", "당황", "사무실"],
      "body": `${SEMI_HEAD}${B_MINJAE}. He has stopped mid-step with one foot lifted and one hand raised palm-out, his mouth open and his eyes wide toward something beyond the right edge of the frame. The shot is square from the corridor at his chest height, his halted body in the centre and a glass door frame crossing behind him. A photocopier and a water cooler sit blurred in the background. Cool corridor light above, a warm office glow through the glass. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "발을 반쯤 든 자세를 명시해야 멈춘 순간이 됩니다. 시선은 화면 오른쪽 밖으로 빼서 목격 대상을 프레임 안에 넣지 않았습니다."
    },
    {
      "id": "UP-CR-B28",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B28 · 3년 만의 인사, 도윤의 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["도윤_미소", "업로드용", "크랙", "반실사", "여사친", "도윤", "미소"],
      "body": `${SEMI_HEAD}${B_DOHYUN}. He gives a small polite smile with his head slightly bowed and one hand resting on the back of a cafe chair. The square view is a waist-up frame from across the table at his standing height, his face and hand in the centre with the pastry counter softly out of focus behind. Warm interior light from pendant lamps, a cool grey daylight from the front windows. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "정중하지만 온도가 낮은 미소입니다. 고개를 살짝 숙이게 해야 예의로 읽히고, 긴 코트가 인물의 격을 만들어 줍니다."
    },
    {
      "id": "UP-CR-B29",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B29 · 이사 제안의 진짜 이유, 도윤의 냉소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["도윤_냉소", "업로드용", "크랙", "반실사", "여사친", "도윤", "냉소"],
      "body": `${SEMI_HEAD}${B_DOHYUN}. Only one corner of his mouth lifts while his eyes stay cold and steady on the lens, his chin slightly raised and one hand in his coat pocket. The shot is a square three-quarter from a step to his left, his mouth and eyes in the centre of the frame. A bare glass office wall and a dark corridor sit behind him. Cool overhead light from one side, the other side of his face left in shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "한쪽 입꼬리만 올리는 냉소입니다. 눈은 차갑게 두고 입만 웃기는 대비를 한 문장 안에 넣어야 표정이 흐려지지 않습니다."
    },
    {
      "id": "UP-CR-B30",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B30 · 비 오는 골목, 편의점 불빛",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["골목_밤", "업로드용", "크랙", "반실사", "여사친", "배경", "골목", "비"],
      "body": `${SEMI_HEAD}a narrow Seoul back alley at night in heavy rain, seen from a standing eye-height position at one end, the lens level and still. The convenience-store front on the left throws a wide pane of white light across the wet asphalt, its sign blurred by the downpour, and a shallow puddle in the foreground holds a second copy of that glow. Air-conditioner units, a stack of crates and a sagging awning line the walls. The square crop keeps the storefront and the puddle in the middle, with dark sky above and pavement below. Cold white store light against the blue of the night, one warm bulb deeper in the alley. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "인물 없이 골목만 있는 배경 컷입니다. 젖은 아스팔트의 반사를 한 문장으로 따로 적으면 밤 거리의 깊이가 생깁니다. 화면 비율만 16:9로 바꿔도 그대로 쓸 수 있습니다."
    },
    {
      "id": "UP-CR-B31",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B31 · 반높이 창 하나뿐인 반지하",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["방_반지하", "업로드용", "크랙", "반실사", "여사친", "배경", "반지하", "방"],
      "body": `${SEMI_HEAD}the inside of a basement studio flat seen from the kitchen end, the lens at standing height and the room small enough to hold in one square frame. A half-height window at the back lets in grey street light over the top of a low shelf, the ceiling sits close above, and the vinyl floor carries the worn path between the mattress and the sink. A folded blanket, a small desk with a lamp and a wall clock fill the rest. A square crop centres the window and the desk. Weak daylight from the window, one warm lamp on the desk, most of the room in soft shadow. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "반지하의 답답함은 천장 높이와 반높이 창으로 만듭니다. 낮은 천장과 창틀을 한 프레임에 넣어야 공간이 읽힙니다."
    },
    {
      "id": "UP-CR-B32",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B32 · 마감 30분 전의 편집부",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["사무실_편집부", "업로드용", "크랙", "반실사", "여사친", "배경", "사무실", "야간"],
      "body": `${SEMI_HEAD}a webtoon editorial office at night, seen from the doorway down the length of the room, the lens level with the monitors. Every desk is lit by its own screen, cups and page proofs crowd the surfaces, one desk lamp burns at the far end and the ceiling strip is switched off. Chairs are pushed back at odd angles, a whiteboard of deadlines hangs on the wall and a printer blinks green in the corner. The square frame keeps the brightest monitor and the aisle in the centre. Cold blue screen light against one warm desk lamp, deep shadow between the desks. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "야간 편집부는 모니터 빛만으로 그립니다. 천장등을 끄고 화면 빛과 한 개의 스탠드만 남기면 마감 직전의 피로가 그대로 전달됩니다."
    },
    {
      "id": "UP-CR-B33",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B33 · 하윤의 결혼식 홀",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["예식장_홀", "업로드용", "크랙", "반실사", "여사친", "배경", "예식장", "홀"],
      "body": `${SEMI_HEAD}an empty wedding hall seen from the back of the aisle, the lens at standing height in the centre. Two long rows of dressed chairs lead toward an arch of white roses and eucalyptus, a red carpet runs between them and tall windows on the right hold the afternoon. Chandeliers hang low and warm, and the far doors stand open onto a lit lobby. The square crop keeps the arch and the carpet in the middle, with the ceiling above and the aisle below. Warm chandelier light over the seats, cooler daylight from the windows on one side. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "빈 예식장은 의식 전의 고요를 만듭니다. 흰 꽃과 따뜻한 샹들리에만 남기고 하객을 넣지 않으면 곧 열릴 사건이 더 크게 느져집니다."
    },
    {
      "id": "UP-CR-B34",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B34 · 주인 없는 원룸",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["방_원룸", "업로드용", "크랙", "반실사", "여사친", "배경", "원룸", "빈방"],
      "body": `${SEMI_HEAD}a one-room flat seen from just inside the front door, the lens at chest height and tilted slightly down. Two pairs of shoes sit side by side on the entrance mat, one a woman's sneakers and one a man's, and beyond them the room is tidy and empty of people with a made bed, a low table and a lamp switched on. A jacket hangs over the back of a chair and a phone charger trails across the floor. The square frame holds the shoes and the open room in the centre. Warm lamp light from the far corner, cool light from the hallway behind the camera. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "현관 신발 두 벌만으로 관계를 말하는 컷입니다. 방 안을 비우고 신발을 중앙에 두면 누가 있는지가 아니라 누가 있었는지가 보입니다."
    },
    {
      "id": "UP-CR-B35",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B35 · 6조 위에 번진 잉크",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_계약서", "업로드용", "크랙", "반실사", "여사친", "소품", "계약서"],
      "body": `${SEMI_HEAD}a tight overhead view of two A4 pages lying slightly out of alignment on a dark wooden desk, the lens directly above the paper. Seven numbered clauses are printed in plain type, the sixth is blurred where water has soaked the ink into a grey halo, and a hand's shadow falls across the lower third without the hand itself entering the frame. A red pen lies parallel to the page edge and a glass of water stands at the top of the frame. The square crop keeps the smeared clause in the exact centre. Warm desk-lamp light from the left, the right side of the paper in shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "계약서 소품은 한글 대신 타이포 합성을 전제로 만든 컷입니다. 여섯 번째 줄의 번진 잉크만 선명하면 내용을 몰라도 서사가 전달됩니다."
    },
    {
      "id": "UP-CR-B36",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B36 · 10년 된 가죽 팔찌",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_팔찌", "업로드용", "크랙", "반실사", "여사친", "소품", "팔찌", "손목"],
      "body": `${SEMI_HEAD}an extreme close view of a woman's left wrist resting on a dark desk, the lens a hand's width above it. A thin old leather bracelet sits around the wrist with a hand-stitched repair visible along one edge, the leather cracked and darkened with wear, and a faint red ink stain shows on the ring finger just beside it. The grey cuff of a hoodie is pushed back above the bracelet. The square frame holds the bracelet and the ink stain in the centre, the desk grain running behind. Warm lamp light from above and a touch of cool daylight on the leather. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "이 작품의 유일한 과거 소품입니다. 꿰맨 자국과 손목의 빨간 잉크를 함께 잡아야 10년과 현재가 한 컷에 겹칩니다."
    },
    {
      "id": "UP-CR-C01",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C01 · 영주가 처음 연 장부",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_장부", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "장부", "회계실"],
      "body": `${ROFAN_HEAD}a close view down onto a steward's desk in a cold stone room, the lens just above the table edge. An open leather ledger lies flat with columns of figures in brown ink and one line at the bottom still blank, hardened candle wax has pooled along the spine, and a quill rests across an ink bottle with its nib dark. A small window at the top of the frame is frosted with ice on the inside, daylight coming through it thin and pale. The square crop holds the blank line and the ink bottle in the centre. Grey morning light from the window, one candle stub still warm on the left. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 1컷. 마지막 줄이 비어 있는 장부가 이 작품의 반복 장치입니다. 촛농이 굳은 자국과 서리 낀 창을 함께 두면 추운 회계실이 한 번에 전달됩니다."
    },
    {
      "id": "UP-CR-C02",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C02 · 장부 두 권을 안은 미라",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_미라", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "미라"],
      "body": `${ROFAN_HEAD}${C_MIRA}. She stands in a stone doorway holding two thick ledgers against her chest with both arms crossed over them, her spectacles catching a hard line of light, her chin level and her mouth set. Cool dawn light comes from behind her so her shoulders and the ledger edges glow while her face stays in soft shade. The picture holds her from the top of the head to the elbow at close range, the two ledgers and her shaded face centred while the corridor sinks into darkness behind. A faint ink smudge shows on the middle finger of the hand that grips the top ledger. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2컷. 미라는 숫자부터 말하는 사람이라 장부를 방패처럼 안게 했습니다. 역광으로 얼굴을 반쯤 가리면 첫 등장의 인상이 강해집니다."
    },
    {
      "id": "UP-CR-C03",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C03 · 새벽 안개 속 무너진 북쪽 성벽",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_성벽", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "성벽"],
      "body": `${ROFAN_HEAD}a wide view of the north wall of a border castle at dawn, the lens at the foot of the wall looking up along its length. Thirty paces of the parapet have fallen in, broken merlons lean into the gap and fresh timber scaffolding is propped against the stone, a single knight standing small on the remaining walkway with his cloak hanging still. Mist covers the ground behind the wall and the sky above is flat and colourless. The square crop keeps the breach and the lone figure in the centre, empty mist above and rubble below. Cold blue dawn light, one pale gold edge along the top of the intact wall. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3컷. 30보의 붕괴를 한 장에 담으려면 성벽을 비스듬히 눕혀 길이를 보여 주고, 기사를 작게 두어 규모를 대비시킵니다."
    },
    {
      "id": "UP-CR-C04",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C04 · 강둑처럼 깔린 30보의 돌",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_붕괴", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "붕괴", "비"],
      "body": `${ROFAN_HEAD}a night view from the top of a broken castle wall looking down at its own collapse, the lens level and close to the edge. Blocks of stone lie in a long fan across the ground below like a riverbank of rubble, rain shining on every face of them, and torchlight climbs from the foot of the pile where a few small figures move. The gap in the wall frames the scene, its torn edge dark in the foreground. The square crop keeps the fallen stones and the torches in the middle. Cold blue night rain lit by orange torchlight from below, one pale reflection on the wet stone. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-1컷. 무너진 돌을 강둑에 비유한 문장을 그대로 살렸습니다. 횃불을 아래쪽에 두면 밤이 어두워도 규모가 읽힙니다."
    },
    {
      "id": "UP-CR-C05",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C05 · 성문 앞 마흔 명의 횃불",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_난민", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "난민", "성문"],
      "body": `${ROFAN_HEAD}a view from the inside of a closed castle gate along the top of the wall, the lens looking down over the parapet at the crowd outside. Forty torches burn in the rain below, wet cloaks huddle in a loose line, an adult hand holds a child's hand at the front and a cart with a torn cover stands at the back. The gate's iron bands cross the foreground, the wall's stone lip runs along the bottom of the frame. The square crop keeps the torches and the child in the centre. Rainy night with warm torchlight from below and cold blue night light above the crowd. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-2컷. 성벽 안쪽에서 내려다보는 시점이 핵심입니다. 성문 철제 띠를 전경에 두면 문이 닫혀 있다는 사실이 시점만으로 전달됩니다."
    },
    {
      "id": "UP-CR-C06",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C06 · 열린 곡창의 자물쇠",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_열쇠", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "곡창", "열쇠"],
      "body": `${ROFAN_HEAD}a close view of a granary lock at night, the lens level with the hasp. A heavy iron key stands already turned in the open lock, the shackle hanging free, and an ink-stained hand rests on the wood above it with rain running over the knuckles. Drops bead on the iron and fall from the key's bow, a lantern hangs out of focus at the top of the frame and throws a warm circle on the wet planks. The square crop holds the open lock and the hand in the centre. Warm lantern light against the cold blue of the rain. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-3컷. 자물쇠가 이미 열려 있다는 반전은 열쇠가 돌아간 상태를 보여 주는 것으로 끝냅니다. 젖은 나무와 철의 반사를 따로 적으세요."
    },
    {
      "id": "UP-CR-C07",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C07 · 반쯤 서 있는 성벽이 보이는 응접실",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_응접실", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "응접실"],
      "body": `${ROFAN_HEAD}an empty reception room in a border castle, seen from the doorway at standing height. A tall window at the back shows the north wall half rebuilt beyond it, new timber bracing pale against old stone. A cold cup of tea sits on a low table beside a folded map, and a dark green riding cloak is thrown over the back of a chair as if someone has just left. Dust hangs in the afternoon light. The square crop keeps the window and the chair in the centre. Low warm afternoon sun through the window, long shadows across the stone floor. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3-1컷. 성벽이 반쯤 서 있는 모습을 창으로 보여 주면 방 안의 식은 차와 대비됩니다. 걸친 망토 하나로 방금 전의 사람을 암시합니다."
    },
    {
      "id": "UP-CR-C08",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C08 · 서류를 든 이자벨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_이자벨", "업로드용", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "이자벨"],
      "body": `${ROFAN_HEAD}${C_ISABEL}. She stands just inside a reception room with a folded document in one hand and a rolled map in the other, her shoulders square and her face cool and unreadable. The square frame is a waist-up view from a step away at her height, her hands and face in the middle, the tall window and a stone wall behind her. Late afternoon light comes through the window at an angle and puts a hard edge along one side of her jaw and the folded paper. A signet ring shows on her right hand. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3-2컷. 이자벨은 감정이 아니라 조항으로 말하는 사람입니다. 접힌 서류와 만 지도를 양손에 나눠 들려 거래의 사람임을 보여 줍니다."
    },
    {
      "id": "UP-CR-C09",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C09 · 사슬갑 차림의 율리안",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_무표정", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "무표정"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He stands at ease with his arms straight at his sides and his feet apart, grey eyes level on the viewer and his mouth closed. The shot is square and taken from a step away at his chest height, his mended right shoulder pad and scarred face both in the frame, the dark stone of a guardroom behind him. A rack of spears and a narrow arrow slit sit out of focus at the edges. Torchlight from the left draws a hard line down the chainmail and leaves the right side of his face in shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "기본 표정 카드. 수선한 오른쪽 어깨 패드를 프레임에 넣어야 이 인물의 과거가 보입니다. 횃불은 왼쪽에 두어 흉터가 읽히게 하세요."
    },
    {
      "id": "UP-CR-C10",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C10 · 성벽 위의 경계",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_경계", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "경계", "야간"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He stands on the castle wall at night with one hand resting on the grip of his sword and his body turned half away, his head kept toward the lens while his eyes watch the dark beyond the merlons. The camera is square and pulled back to the waist, so the wall walk and the torch bracket beside him sit in the frame with him at its centre. Rain has darkened his cloak and beads on the chainmail. Cold blue night beyond the wall, warm torchlight close on his left side. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "경계하는 사람은 몸과 시선을 따로 둡니다. 손을 검 자루에 올리고 고개만 이쪽으로 두어야 밤 성벽의 긴장이 생깁니다."
    },
    {
      "id": "UP-CR-C11",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C11 · 제가 부족해서 (미안)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_미안", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "미안"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. His head is bowed about a third of the way down, his eyes coming up to the lens from under his brow, and one hand is pressed flat over the mend on his right shoulder as if holding himself in place. The square crop is a chest-up view taken from slightly below so the bowed head reads clearly, the grey stone of the account room behind him softened by a low fire. Warm firelight from one side, a cool shaft of daylight across the scar on his cheek. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "사과하는 사람의 시선은 아래에서 위로 옵니다. 고개를 숙이되 눈은 유저에게 두게 하고, 어깨 패치에 손을 얹어 자책을 몸짓으로 만들었습니다."
    },
    {
      "id": "UP-CR-C12",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C12 · 명령만 주십시오 (결의)",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_결의", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "결의"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He kneels on one knee with his right hand pressed flat over his heart and his head lifted to the viewer, his cloak spread across the stone behind him. The square frame is a full view taken from a few steps away at standing height, his kneeling figure in the centre and the repaired north wall rising behind him under a pale sky. Banners hang slack from the wall and loose stones lie along its foot. Flat grey morning light with a thin gold edge on the wall's top. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "서약 장면입니다. 한쪽 무릎과 오른손 가슴, 두 요소가 동시에 보여야 맹세로 읽힙니다. 성벽을 배경에 두어 맹세의 대상이 영지임을 밝힙니다."
    },
    {
      "id": "UP-CR-C13",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C13 · 처음 웃은 날",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_미소", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "미소"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. A very small smile pulls at one corner of his mouth and the diagonal scar on his left cheek bends with it, while his grey eyes stay steady and a little warmer than usual. The square crop is a close waist-up view from straight on at his height, his scarred face in the middle with the blurred edge of a courtyard and a stack of new timber behind him. Soft late-day light through a gateway from the left, his right side in gentle shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "웃음이 흉터를 따라 굽는 것이 이 컷의 전부입니다. 입꼬리는 작게, 눈은 조금만 풀리게 해야 과묵한 인물이 무너지지 않습니다."
    },
    {
      "id": "UP-CR-C14",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C14 · 붕대를 감은 왼팔",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_부상", "업로드용", "크랙", "로판웹툰체", "몰락영지", "율리안", "부상"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He sits on a plain chair with his chainmail pulled down to his waist, a bandage wrapped from his left shoulder to his forearm with a dark stain soaking through the linen, and his right hand resting on his knee. Squared on his injured side, the picture holds his bandaged arm and lowered chainmail in the middle, a candle and a closed ledger on the table beside him. Warm low light from the table and cold daylight from behind, dust in the air. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "부상 컷은 상처보다 붕대의 상태로 보여 줍니다. 갑옷을 벗어 어깨를 드러내는 대신 허리까지 내린 사슬갑으로 처리해 수위를 지켰습니다."
    },
    {
      "id": "UP-CR-C15",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C15 · 장부를 끼고 선 미라",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_무표정", "업로드용", "크랙", "로판웹툰체", "몰락영지", "미라", "무표정"],
      "body": `${ROFAN_HEAD}${C_MIRA}. She stands with a ledger tucked under one arm and the other hand resting on its cover, her round spectacles centred and her mouth in a straight line. The shot is a square waist-up view from directly in front at her height, her face and the ledger in the middle, a shelf of bound accounts and a narrow window behind her. Cool day light from the window, one warm candle at the edge of the frame. A line of ink on her right middle finger shows against the pale cover. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "미라의 기본값은 장부를 끼고 서 있는 자세입니다. 안경은 반드시 둥근 금속테로, 각진 테가 나오면 폐기해야 합니다."
    },
    {
      "id": "UP-CR-C16",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C16 · 안경 너머의 의심",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_의심", "업로드용", "크랙", "로판웹툰체", "몰락영지", "미라", "의심"],
      "body": `${ROFAN_HEAD}${C_MIRA}. She looks up over the top of her spectacles with her head tilted a little down, one finger held on a line of an open ledger on the table in front of her. The camera is square and close, a chest-up view from the other side of the table at her seated height, her eyes and the pointing finger both in the frame. Rows of figures run under her hand and a cold cup sits at the edge. Low warm low light from the right, cold daylight from the window on the left picking out the lenses. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "의심은 눈과 손가락 두 곳에서 나옵니다. 안경 너머로 보는 구도는 고개를 조금 숙여야 렌즈에 눈이 가리지 않습니다."
    },
    {
      "id": "UP-CR-C17",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C17 · 장부를 덮고 한숨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_한숨", "업로드용", "크랙", "로판웹툰체", "몰락영지", "미라", "한숨"],
      "body": `${ROFAN_HEAD}${C_MIRA}. She has closed the ledger with both hands flat on its cover and her eyes shut, her shoulders dropping, a single candle burning low beside her elbow. Seen slantwise past a stack of cut paper, the frame holds her closed book and tired face while the shuttered window sits in darkness beyond. Warm low light from the near side, everything beyond it falling into brown shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "한숨은 눈을 감고 어깨를 내리는 것으로 충분합니다. 장부 두 손을 덮게 해서 일이 끝난 순간임을 보여 주세요."
    },
    {
      "id": "UP-CR-C18",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C18 · 영주님은 하십니다 (냉소)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_냉소", "업로드용", "크랙", "로판웹툰체", "몰락영지", "미라", "냉소"],
      "body": `${ROFAN_HEAD}${C_MIRA}. One corner of her mouth lifts while the rest of her face stays flat, and she pushes her spectacles up the bridge of her nose with one finger, the ledger held against her hip in the other hand. The picture takes her from the side, one shoulder nearer the lens, with her face and the finger on her spectacles held in the centre and the shelves blurred behind. Cool daylight from the right, a dim warm lamp behind the shelves. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "냉소는 입꼬리 한쪽과 안경을 고치는 손으로 나눠 표현합니다. 두 동작을 함께 쓰면 표정이 과장되지 않습니다."
    },
    {
      "id": "UP-CR-C19",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C19 · 계산이 틀린 날의 당황",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_당황", "업로드용", "크랙", "로판웹툰체", "몰락영지", "미라", "당황"],
      "body": `${ROFAN_HEAD}${C_MIRA}. Her hand has stopped above an open ledger with the quill still in it, her eyes gone wide behind the round lenses and her mouth slightly open, one blank line waiting under the nib. The square frame is a close view from across the desk at her seated height, her still hand and startled face both in the middle, a stack of cut paper and an ink pot around them. Warm low light from the left, a cool blue edge from the window on the right. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "계산이 틀렸다는 사실은 멈춘 손과 빈 줄로 보여 줍니다. 얼굴만 놀라게 하면 장면이 약해집니다."
    },
    {
      "id": "UP-CR-C20",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C20 · 파견 첫날의 소피아",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_무표정", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "무표정"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. She stands in the middle of a bare courtyard with her hands loose at her sides and her chin up, her violet eyes fixed on the viewer with no expression at all. The square frame is a knee-up view from a few steps away at her height, her small figure in the centre and the castle gate rising behind her. A travelling satchel sits at her feet and the silver part in her bob catches the light. Flat grey daylight, cold and even, with one faint blue shimmer at her fingertips. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "파견 첫날은 감정을 지운 얼굴로 시작합니다. 오른쪽 가르마와 왼쪽 귀의 별 귀걸이를 반드시 프레임 안에 두어야 다른 마법사와 구분됩니다."
    },
    {
      "id": "UP-CR-C21",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C21 · 3년 뒤 망한다고 (비웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_비웃음", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "비웃음"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. Her arms are folded and her chin is lifted toward the viewer, one eyebrow arched and her mouth curled on one side, while a thin blue afterglow curls around the fingers of her upper hand. Shot a little under her chin so the lifted head reads, the crossed arms and curled mouth fill the middle, the cracked inner wall behind. Cold daylight from one side, a faint blue bounce from her own hand onto her chin. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "비웃음은 턱을 드는 것만으로 절반이 완성됩니다. 손끝의 푸른 잔광을 손등 쪽에 두면 마법사라는 정보가 표정과 함께 전달됩니다."
    },
    {
      "id": "UP-CR-C22",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C22 · 안 질리네요 (호기심)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_호기심", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "호기심"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. She leans forward over a table with both elbows planted and her chin nearly on her hands, eyes bright and wide, the blue glow at her fingertips brightening with her interest. The square frame is a chest-up view from across the table at her seated height, her tilted face in the middle, candle and scattered papers blurred in the foreground. Warm low light from below her chin, a cool blue reflection on the table edge. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "호기심은 몸이 앞으로 나가는 것으로 먼저 보여 줍니다. 팔꿈치를 탁자에 붙이고 턱을 손 가까이 두면 눈이 반짝이는 인상이 살아납니다."
    },
    {
      "id": "UP-CR-C23",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C23 · 안전한 선택 (지루함)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_지루함", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "지루함"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. She sits sideways in a chair with one cheek propped on her palm, her eyes half closed and her mouth slack as if a yawn is on its way, the fingertips of her other hand drumming on the armrest without any glow. The square crop is a waist-up view from across the room at her seated height, her slumped posture in the middle, the account room's stacked ledgers behind. Dull afternoon light from a high window, long shadows on the floor. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "지루함은 손끝의 잔광을 꺼 버리는 것으로 표현했습니다. 볼에 손을 대고 몸을 비스듬히 두면 표정을 세게 하지 않아도 권태가 보입니다."
    },
    {
      "id": "UP-CR-C24",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C24 · 전쟁 전날의 진지한 얼굴",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_진지", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "진지"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. Her face has lost its smirk and her eyes are steady and dark, her back straight and both hands folded on the table in front of her, the blue glow gone from her fingers. The square frame is a chest-up view from directly in front at her seated height, her still face centred, a map and two candles on the table below her. Low low light from one side, the rest of the war room in shadow. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "이 컷에서는 잔광이 꺼져 있어야 합니다. 존댓말로 돌아간 얼굴, 즉 장난을 내려놓은 표정과 곧은 등을 함께 지시하세요."
    },
    {
      "id": "UP-CR-C25",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C25 · 연장하겠습니다 (미소)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_미소", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소피아", "미소"],
      "body": `${ROFAN_HEAD}${C_SOFIA}. She signs a single sheet on the desk with a quill, her head tilted down toward the paper while her eyes come up to the viewer with a small satisfied smile. Leaning in over the desk edge, the view keeps the signed sheet and her face together in the middle, with a tower seal and a candle beside them. Warm low light on the paper, cool daylight on the side of her face. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "연장 서명 장면입니다. 손과 얼굴이 동시에 보이게 구도를 잡아야 서명하는 사람이라는 사실이 전달됩니다. 봉랍과 탑의 인장을 곁들였습니다."
    },
    {
      "id": "UP-CR-C26",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C26 · 제가 파는 건 때입니다 (베른의 웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_웃음", "업로드용", "크랙", "로판웹툰체", "몰락영지", "베른", "웃음"],
      "body": `${ROFAN_HEAD}${C_BERN}. He laughs with his mouth wide open and his gap teeth showing, one hand lifting a small brass scale by its ring while the other rests on a sack of grain. The frame holds him from the waist up beyond a grain sack, his laughing face and the hanging scale at its centre, shutters closed behind. Warm morning light through the stall's awning, dust in the air. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "베른은 웃음이 먼저 나오는 계산기입니다. 벌어진 앞니와 저울을 한 프레임에 두면 인물 소개가 한 번에 끝납니다."
    },
    {
      "id": "UP-CR-C27",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C27 · 저울을 드는 손 (계산)",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_계산", "업로드용", "크랙", "로판웹툰체", "몰락영지", "베른", "계산"],
      "body": `${ROFAN_HEAD}a close view of a merchant's hand holding a small brass scale level, the lens at chest height across a grain sack. Three brass rings sit on the fingers, the scale's chains are drawn tight and its pans hang perfectly even, and the blurred bulk of a grain sack fills the right of the frame. In the background his face is out of focus with his eyes narrowed in calculation. Warm awning light from above, gold highlights on the brass. The square crop keeps the hand and the balance point in the centre. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "계산하는 사람은 눈이 아니라 손으로 보여 줍니다. 수평이 맞은 저울과 반지 세 개를 함께 잡으면 장사꾼의 성격이 한 컷에 담깁니다."
    },
    {
      "id": "UP-CR-C28",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C28 · 외상은 안 됩니다 (곤란)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_곤란", "업로드용", "크랙", "로판웹툰체", "몰락영지", "베른", "곤란"],
      "body": `${ROFAN_HEAD}${C_BERN}. His smile has gone tight and he spreads one empty palm toward the viewer while the other lowers the brass scale onto the counter, his shoulders lifted in apology. The square crop is a chest-up view from across the stall at his height, the raised palm and his closed smile in the middle. Sacks and a ledger-weighted board sit at the edges of the frame. Flat daylight under the awning, a shadow line across his chest. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "거절하는 장사꾼의 손바닥은 비어 있어야 합니다. 저울을 내려놓는 동작을 함께 적으면 거래가 끝나는 순간이 됩니다."
    },
    {
      "id": "UP-CR-C29",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C29 · 조항을 읽는 이자벨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_무표정", "업로드용", "크랙", "로판웹툰체", "몰락영지", "이자벨", "무표정"],
      "body": `${ROFAN_HEAD}${C_ISABEL}. She reads a folded document held open in both hands, her eyes moving down the page and her face giving nothing away, her signet ring bright against the paper. Watching her from the far end of the reception room, the document and her face stay in the middle with the tall window and stone sill behind. Cool afternoon daylight from the window, a warm fire at the edge of the frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "조항을 읽는 얼굴에는 감정이 없어야 합니다. 문서를 양손에 펼치게 해 손가락이 자연스럽게 보이도록 했습니다."
    },
    {
      "id": "UP-CR-C30",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C30 · 그 성벽은 제 이름으로 (비웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_비웃음", "업로드용", "크랙", "로판웹툰체", "몰락영지", "이자벨", "비웃음"],
      "body": `${ROFAN_HEAD}${C_ISABEL}. Her face stays forward and still while her eyes slide to the side of the frame toward the half-built wall, one eyebrow lifting a fraction and her lips pressing into a thin line. The square crop is a chest-up view from a step to her right, her turned eyes and closed mouth in the middle, the window with the wall beyond it at the edge of frame. Cold daylight from that side, warm shadow on the other. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "시선만 성벽 쪽으로 돌리는 비웃음입니다. 고개를 돌리지 않아야 영주 앞에서 예의를 지키는 사람으로 보입니다."
    },
    {
      "id": "UP-CR-C31",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C31 · 다음엔, 명의 없이 (호의)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_호의", "업로드용", "크랙", "로판웹툰체", "몰락영지", "이자벨", "호의"],
      "body": `${ROFAN_HEAD}${C_ISABEL}. She holds out a single sealed letter with one hand, her shoulders lowered and her mouth eased into something close to comfort for the first time, her signet ring turned inward. Framed close from across the hearth, the letter and her eased face occupy the middle while the fireplace glows softly behind her shoulder. Warm firelight from behind, a soft cool daylight on her hands. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "호의는 표정보다 어깨에서 먼저 나옵니다. 편지 한 장만 내밀게 하고, 반지가 안쪽으로 돌아간 손을 적으면 경계가 풀린 순간이 됩니다."
    },
    {
      "id": "UP-CR-C32",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C32 · 북쪽 30보가 무너진 성벽",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_성벽", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "성벽"],
      "body": `${ROFAN_HEAD}the north wall of a border castle seen from the courtyard, the lens at standing height and slightly below the wall's top. A thirty-pace stretch has collapsed into a low tumble of stone, new timber props lean against the standing sections and rope lashings cross the gap, the broken merlons casting short shadows on the walkway. A wooden bucket and a mason's mallet sit at the foot of the wall. The square crop holds the breach and the timber in the centre, empty sky above and the courtyard ground below. Cold morning light from the right, grey stone with one pale gold highlight along the top edge. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "성벽 배경은 임시 목재와 밧줄로 보수 중임을 보여 줍니다. 무너진 부분을 정면에 두고 하늘을 비워 두면 1:1 크롭에서도 형태가 유지됩니다."
    },
    {
      "id": "UP-CR-C33",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C33 · 촛농이 굳은 회계실",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_회계실", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "회계실"],
      "body": `${ROFAN_HEAD}the inside of a castle account room, seen from beside the door at standing height. A long oak table holds open ledgers, a chipped ink pot, three candles with wax frozen down their sides and a wooden counting board, while one chair lies tipped on its side and another is pushed back. Shelves of bound accounts line the walls and a narrow window lets in grey light. The square crop keeps the table's centre and the tipped chair in the frame. Cold daylight from the window, warm low light on the paper, dust drifting between them. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "회계실은 촛농과 넘어진 의자로 오래된 피로를 보여 줍니다. 장부·촛대·의자 세 가지를 한 프레임에 두었습니다."
    },
    {
      "id": "UP-CR-C34",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C34 · 문을 닫은 보리안 시장",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_시장", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "시장"],
      "body": `${ROFAN_HEAD}a small market street in a border town, seen down its length at standing height. Most shutters are closed and barred, a few stalls stand half folded with empty crates beneath them, and two bundled figures walk away in the middle distance without turning. Mud and straw cover the cobbles, a handcart sits abandoned against a wall and torn notices flap on a post. The square crop keeps the shuttered row and the two figures in the centre. Flat overcast morning, cold and colourless with one warm lantern glow in a doorway. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "쇠퇴한 시장은 닫힌 셔터의 반복으로 만듭니다. 사람은 멀리 두 명만 두어 배경이 비지 않으면서도 주인공이 되지 않게 했습니다."
    },
    {
      "id": "UP-CR-C35",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C35 · 파종 전의 검은 흙",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_들판", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "들판"],
      "body": `${ROFAN_HEAD}an empty field outside a border town, seen from its edge at standing height. Fresh furrows run in long dark lines toward a low horizon, clods of black earth turned up along them, and a wooden plough rests at the end of the row with its handles down. A stone boundary wall and a bare tree mark the far edge, the sky wide and low above. The square crop holds three furrows and the plough in the middle, with sky above and turned soil below. Grey overcast light with a thin break of pale sun on the far field. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "파종 전 들판은 이랑의 원근으로 깊이를 만듭니다. 쟁기와 돌담을 끝에 두면 척박한 땅의 규모가 한 컷에 담깁니다."
    },
    {
      "id": "UP-CR-C36",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C36 · 자물쇠가 열린 곡창",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_곡창", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "곡창"],
      "body": `${ROFAN_HEAD}the inside of a granary at night, seen from the open door at standing height. The double doors stand wide with a lantern hung on one hinge, throwing a moving circle of light across the plank floor, and empty sacks lie flattened in a row along the wall where grain should be stacked. A few spilled kernels catch the light near the threshold and the loft ladder rises into darkness. The square crop keeps the open door and the empty sacks in the centre. Warm lantern light close to the camera, cold blue night beyond the door. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "빈 곡창은 바닥에 눕힌 자루로 보여 줍니다. 등불을 문 경첩에 걸어 빛의 방향을 만들면 어둠 속에서도 공간이 읽힙니다."
    },
    {
      "id": "UP-CR-C37",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C37 · 지하 창고의 장부 궤짝",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_창고", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "창고"],
      "body": `${ROFAN_HEAD}a stone cellar under a castle, seen from the bottom of the stairs at standing height. A heavy iron-bound chest sits against the far wall with its lid closed and a small brass lock hanging open, dust thick on its top, while broken barrels and a coil of rope fill the corners. Cobwebs cross the low vault and a single candle in a holder stands on the floor beside the chest. The square crop holds the chest and the candle in the middle, arch stones above and flagstones below. Warm low light close to the floor, cold damp shadow beyond it. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "지하 창고는 궤짝의 자물쇠와 먼지로 봉인된 과거를 보여 줍니다. 촛불을 바닥에 두어 천장의 낮은 아치가 드러나게 했습니다."
    },
    {
      "id": "UP-CR-C38",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C38 · 연기와 깃발의 원경 전장",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_전장", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "전장"],
      "body": `${ROFAN_HEAD}a distant view of a battlefield from a ridge, the lens at standing height on the crest. Columns of smoke rise from a broken wall in the middle distance, torn banners lean in the wind and small ranks of figures move across the field without any detail, a burned cart and a fallen horse at the edge of the frame. The sky is heavy and low with the sun smothered behind it. The square crop keeps the smoke and the banners in the centre, sky above and scorched grass below. Dull red light through smoke, cold blue shadows on the ridge. Tasteful non-explicit framing, every garment stays fully in place and opaque. No gore. ${ROFAN_TAIL}`,
      "description": "전장은 원경으로만 씁니다. 연기·깃발·작은 행렬 세 가지로 규모를 만들고, 피나 시신은 넣지 않아 전연령 수위를 지켰습니다."
    },
    {
      "id": "UP-CR-C39",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C39 · 언덕 위의 낡은 영주관",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_영주관", "업로드용", "크랙", "로판웹툰체", "몰락영지", "배경", "영주관"],
      "body": `${ROFAN_HEAD}the seat of a border lordship on a low hill, seen from the road below at standing height. The old keep stands in grey stone with one repaired corner, its banners faded, and the account room's window glows faintly on the second floor while the rest of the building stays dark. A switchback path climbs between bare trees and a low wall runs along the hill's shoulder. The square crop holds the keep and the lit window in the centre, sky above and the road below. Cold dusk blue with one warm window glimmer and a thin band of dying gold on the horizon. No people in frame. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "영주관 소개 컷입니다. 불이 켜진 회계실 창을 유일한 따뜻한 점으로 두면 이 영지에서 무슨 일이 벌어지는지가 암시됩니다."
    },
    {
      "id": "UP-CR-C40",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C40 · 마지막 줄이 빈 장부",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_장부", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소품", "장부"],
      "body": `${ROFAN_HEAD}a low view skimming along a dark oak table in a dim room, the lens almost level with the page. Three closed ledgers are stacked under one open volume, its left page dense with ruled figures and its right page finishing on a single empty line. A quill stands upright in a chipped pot beyond the book with one dried drop of ink on the wood, and rain runs down a small window in the background. The square frame keeps the empty line and the standing quill in the middle. Warm firelight from the near side and cold rain light from the window meet across the paper. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "빈 마지막 줄은 이 작품의 상징입니다. 아래에서 위로 비추는 촛불 대신 위에서 내려오는 빛으로 잉크병의 검은 반사를 살렸습니다."
    },
    {
      "id": "UP-CR-C41",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C41 · 성벽 30보의 도면",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_도면", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소품", "도면"],
      "body": `${ROFAN_HEAD}a close view of a parchment plan unrolled on a table, the lens a hand's width above it. A long wall runs across the sheet in fine ink lines with a thirty-pace stretch marked in red and cross-hatched as damaged, a brass ruler and a pair of dividers lie across one corner, and candle wax has stained the lower edge. The square crop keeps the red-marked breach and the dividers in the centre. Warm low light from the side, the parchment's grain and fold lines casting thin shadows. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "도면은 붉은 표시가 읽혀야 합니다. 30보 구간을 빗금으로 표시하고 자와 컴퍼스를 겹쳐 두면 보수 계획이 한눈에 들어옵니다."
    },
    {
      "id": "UP-CR-C42",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C42 · 아스펜의 밀랍 인장",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_인장", "업로드용", "크랙", "로판웹툰체", "몰락영지", "소품", "인장"],
      "body": `${ROFAN_HEAD}an extreme close view of a wax seal on a folded letter, the lens directly above it. Dark red wax holds a clear impression of a crest, a ring with the same crest lying beside it in the frame, and the letter's edge shows a line of ink and a folded crease. A candle stub burns beyond the seal with its light raking across the wax. The square crop holds the seal and the ring in the exact centre. Warm low light from the upper left, a cold blue window reflection on the seal's raised edge. Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "인장 문양은 생성 뒤 확대해 확인하세요. 같은 문장의 반지를 옆에 두면 인장의 주인이 누구인지 문장 없이도 전달됩니다."
    },
    // 크랙 엔딩 12컷 — `collab/2026-12-07_크랙-B안-C안-v3.2-등록최종본.md` §B-5-4 · §C-5-4 엔딩 이미지 슬롯.
    // `{{img::}}` 인챗 슬롯이 아니라 엔딩 화면 전용 필드이므로 규격이 다르다: 1,005×1,490 세로(2:3 근접) · 상하좌우 크롭 금지.
    // 구도는 슬롯 표의 가이드를 그대로 옮기고, 인물 DNA는 §B-9-4 · §C-9-4 고정값을 쓴다.
    {
      "id": "UP-CR-BE01",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE01 · 먼저 차인 사람",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_먼저차인사람", "업로드용", "크랙", "반실사", "여사친", "엔딩", "SSR", "빈방", "계약서"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She stands alone in the middle of a room that has just been emptied, both forearms folded tight across two torn A4 pages held flat against her chest, her chin lifted, tears standing at her lower lids without falling, and both corners of her mouth pulled up at once. The camera waits at her eye height three steps back, and the upright frame takes in her hair, her shoulders and her knees, with air above her head and bare floorboards below, nothing important near an edge. Pale rectangles mark where frames hung on the wall, one floor lamp burns in the corner and a rolled mattress leans by the door. Cool blue evening shade fills the room while the lamp lays a single warm patch across her shoulder. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 인물을 화면 가운데 띠에 두고 위아래 여백을 넓게 남겨 어느 쪽도 잘리지 않게 했습니다. 찢은 종이를 가슴에 안은 팔이 얼굴을 가리지 않는지, 눈물이 실제로 떨어지지 않는지 확인하세요."
    },
    {
      "id": "UP-CR-BE02",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE02 · 다시, 골목에서",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_다시골목", "업로드용", "크랙", "반실사", "여사친", "엔딩", "SR", "골목", "비", "우산"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She stands in a narrow Seoul alley at night with a black umbrella held open in her right hand, the canopy tipped toward the near side of the frame so her left shoulder stays dry and rain runs off the far rim. The camera is set at chest height across the lane, and the vertical crop runs from her hair down to her wet boots, with dark sky above and clear pavement below. The shoulder of a second person in a dark coat enters at the lower left as a soft out-of-focus shape, no face and no hands. A convenience-store front throws a wide white rectangle over the asphalt, its sign blurred by the downpour, and a puddle takes a second copy of that glow. Cold white store light against the blue night. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 우산살과 신발이 위아래 여백 안에 들어오도록 전신을 조금 줄여 잡는 편이 안전합니다. 화면 아래 왼쪽 어깨는 흐린 실루엣으로만 두어 두 사람 구도가 인물 오류로 번지지 않게 했습니다."
    },
    {
      "id": "UP-CR-BE03",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE03 · 8조",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_8조", "업로드용", "크랙", "반실사", "여사친", "엔딩", "R", "이면지", "동그라미"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She sits at a small desk under a half-height window and leans over the back of a folded contract, writing one line with a red pen while her left hand holds the paper flat, the old repaired leather bracelet showing at her wrist. The lens looks down over her shoulder from just above her hair, and the portrait frame holds the page, her hands and the fall of her bangs inside generous margins, with the desk surface at the bottom edge and the wall above her back left empty. At the end of the written line she has drawn a small circle in the same red ink. Grey street light comes down through the half-height window, a mug and a stack of paper sit at the side, and the rest of the room stays in soft shadow. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 손과 종이가 아래쪽 2/3 안에 오도록 내려 잡아 위쪽에 제목을 얹을 여백을 남겼습니다. 빨간 펜 선과 작은 동그라미가 같은 색으로 읽히는지, 팔찌가 왼손목에 있는지 확인하세요."
    },
    {
      "id": "UP-CR-BE04",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE04 · 계약 연장",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_계약연장", "업로드용", "크랙", "반실사", "여사친", "엔딩", "R", "복도", "문손잡이"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. She has stopped in a narrow apartment corridor with her right hand on the door handle, the door already half open onto warm light, and her head turned back over her shoulder toward the lens. The camera stands in the corridor behind her at shoulder height, and the portrait crop runs from her hair to her calves, with the door frame inside the picture and clear space above her head. A shoe rack, a wall switch and a hanging coat fill the near wall, and the open door lays a wedge of warm lamplight across the floor and up her cheek. The corridor behind her falls into cool shadow. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 문틀과 복도 벽이 가장자리를 감싸 안전 여백 역할을 합니다. 뒤돌아보는 각도에서 눈동자가 카메라를 향하는지, 손이 손잡이를 실제로 잡고 있는지 확인하세요."
    },
    {
      "id": "UP-CR-BE05",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE05 · 10년 우정",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_10년우정", "업로드용", "크랙", "반실사", "여사친", "엔딩", "N", "이사트럭", "핸드폰"],
      "body": `${SEMI_HEAD}${B_DNA}. She wears ${B_HOODIE}. Seen through the side glass of a small moving truck from the street, she sits in the passenger seat with a phone resting in her lap, its screen dimming to grey under her hand, her face blank and her eyes lowered. The camera waits outside at the height of the door handle, and the portrait frame takes in the cab door, her seated figure and the glass, with the roofline above and the kerb below. Rain flecks the glass and beads along the rubber seal, the driver's forearm shows out of focus at the far edge of the cab, and cardboard boxes fill the cargo space behind her. Flat dusk light on the cab roof, cool light through the glass. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 유리 너머 구도라 반사가 인물을 덮지 않도록 차창 반사를 한 겹만 남기는 편이 좋습니다. 꺼져 가는 화면 빛이 얼굴을 아래에서 비추는지, 좌석과 문틀이 위아래 여백 안에 들어오는지 확인하세요."
    },
    {
      "id": "UP-CR-BE06",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE06 · 계약 위반",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_계약위반", "업로드용", "크랙", "반실사", "여사친", "엔딩", "N", "식탁", "찢긴계약서"],
      "body": `${SEMI_HEAD}a kitchen table seen from just above standing height, tilted down. Four torn pieces of a printed contract lie spread apart on the wood, two fresh A4 sheets sit squared beside them and a pen rests open with its cap off, and two hands rest at the table edge, fingertips pale and unscratched, the old repaired leather bracelet at the left wrist. The upright crop keeps the torn pieces and the new paper in the middle band, with bare wood above and below. A cooling kettle, a folded dish towel and a chair back fill the edges of the kitchen, and grey afternoon light comes in from one side, laying a soft shadow behind the pen. ${C_LOCK} No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷입니다. 얼굴 없이 손과 종이만으로 끝내는 컷이라 손가락 수와 찢긴 조각 수를 생성 뒤 확인하세요. 식탁 위아래로 빈 목재를 남겨 크롭 금지 규격에서도 여백이 살아 있습니다."
    },
    {
      "id": "UP-CR-CE01",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE01 · 제국 재건",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_재건", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "SSR", "성벽", "새벽"],
      "body": `${ROFAN_HEAD}a rebuilt stone curtain wall at first light, seen along the highest tower walkway. A small Aspen banner lifts on a staff above the tower, and the young liege stands at the parapet with his back to the lens, a long charcoal cloak moving around his boots, one gloved hand flat on the stone and his shoulders squared, his face turned out over the plain. Below the wall a line of soldiers passes buckets along the repaired stretch, and beyond them the rebuilt granary and the first green fields catch the dawn. The upright crop keeps the tower, the cloaked figure and the parapet, with open sky above and masonry below. Pale gold light from the horizon, long blue shadows on the stones. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 영주는 뒷모습으로만 두어 얼굴이 드러나지 않게 했고, 탑과 깃발을 위쪽 여백에 두었습니다. 아래 수비병은 점처럼 작게 두고 곡창과 들판이 새벽빛을 받는지 확인하세요."
    },
    {
      "id": "UP-CR-CE02",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE02 · 북방의 영주",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_북방의영주", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "SR", "성벽", "야경"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He stands on a repaired wall walk at night with one hand flat on the parapet and the mended shoulder turned toward the lens, and the liege beside him in a dark cloak, seen in three-quarter back view with his hood down. The lens waits a few paces along the walk at their shoulder height, and the vertical crop keeps both figures, the merlons and the drop beyond them, with sky above and stone below. Market lamps string along a lane below the wall and a single small Aspen banner stands on a short pole at the corner. Torchlight from brackets on the wall warms their shoulders while the valley goes blue and cold. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 기사는 오른쪽 어깨 패드 수선 자국이 보이는 쪽으로 세우고, 영주는 옆에서 뒷모습으로 붙였습니다. 성벽 아래 시장 불빛이 너무 밝아 인물을 이기지 않도록 노출을 낮춰 잡으세요."
    },
    {
      "id": "UP-CR-CE03",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE03 · 변경백의 길",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_변경백", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "R", "작위문서", "깃발"],
      "body": `${ROFAN_HEAD}${C_MIRA}. She stands in front of the northern wall with a new deed unrolled in both hands and held open at chest height, her gaze level above the page. Above her the empire's banner flies from the highest staff, and the smaller Aspen banner hangs beneath it on the same wall. The camera is level with her chest a few steps away, and the portrait composition runs from her hair to her hem, with the gate tower above and the road below. Behind her a column of imperial horsemen rides past the gate in the dust, and the plum wool of her gown sits dark against the pale stone. Flat afternoon light, dust hanging in the air. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 문서를 든 두 손과 둥근 금속테 안경이 이 컷의 중심이라 얼굴과 손 사이를 화면 중앙에 두세요. 뒤쪽 기병대는 흙먼지에 반쯤 가려지게 두어 인물과 겹치지 않게 했습니다."
    },
    {
      "id": "UP-CR-CE04",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE04 · 속국",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_속국", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "R", "성문", "문장"],
      "body": `${ROFAN_HEAD}${C_ISABEL}. She waits in front of a castle gate with two guards a pace behind her and their spears at rest, her signet ring turned to catch the light. A crest has been cut into one stretch of the wall above the gate, and two banners hang over the arch, one the empire's and one her own. The lens is set low on the approach road, and the vertical composition keeps the gate, the three figures and the carved crest, with sky above and paving below. Fresh chisel dust whitens the stone under the new carving, and a cart waits at the side of the road. Flat grey daylight on the wall, the gate passage falling into shadow. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 성문과 두 깃발이 위쪽에, 인물이 아래쪽에 오는 낮은 앵글입니다. 새로 새긴 문장이 어느 쪽 성벽에 있는지와 호위 두 명의 창이 인물을 가리지 않는지 확인하세요."
    },
    {
      "id": "UP-CR-CE05",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE05 · 겨울을 넘긴 영지",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_겨울", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "N", "방책", "눈"],
      "body": `${ROFAN_HEAD}${C_YULIAN}. He carries a filled grain sack on one shoulder along a market lane ringed by a palisade of sharpened stakes instead of a wall, the mended patch on his right shoulder turned toward the lens. The camera stands in the lane at waist height, and the portrait frame holds him, the stakes and the roofs beyond, with snow-laden eaves above and slush underfoot. Stalls of turnips and dried fish crowd the lane, a woman ties a cart to a post, and warm light shows in the windows of the houses that remain. Snow sits on the roofs and the light is thin and white. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 성벽이 없는 영지라 말뚝 방책이 위쪽을 가로지르게 두고, 곡식 자루와 인물을 중앙에 세웠습니다. 눈이 쌓인 처마와 발밑 진눈깨비가 위아래 여백을 채우는지 확인하세요."
    },
    {
      "id": "UP-CR-CE06",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE06 · 멸망",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_멸망", "업로드용", "크랙", "로판웹툰체", "몰락영지", "엔딩", "N", "회계실", "재"],
      "body": `${ROFAN_HEAD}a burnt accounting room with no one in it. A desk has collapsed at one end, one ledger lies open across the floor with its last line empty, a candle stub has burnt down into a hardened pool, and a chair lies on its side. Ash drifts in the cold air and settles on the pages, and a broken shutter hangs from one hinge. The lens is placed high in a corner and tilted down, and the upright framing keeps the ledger and the fallen chair in the middle, with charred beams above and rubble below. Thin grey light from the broken shutter, everything else in cold shadow. ${C_LOCK} No lettering appears anywhere in the frame. ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 사람이 없는 컷이라 장부의 빈 마지막 줄이 화면 중앙에서 가장 밝게 읽혀야 합니다. 굳은 촛농과 넘어진 의자, 떠다니는 재가 서로 뭉개지지 않게 생성 뒤 확대해 확인하세요."
    },
    // CRACK_CARDS_END
];

const UPLOAD_X_CARDS = [
    {
      "id": "UP-X01",
      "title": "[X · 로판웹툰체 · LoRA 0.9] X01 · 대연회장 계단의 백리스 드레스 뒷모습",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "로판웹툰체", "뒷모습", "연회장", "드레스", "전신"],
      "body": `${ROFAN_HEAD}a full-body view from the foot of a grand staircase in a candlelit ballroom, the camera a few steps back and below the first step so the whole flight rises behind her. ${X_NOBLE_DNA}, her hair caught in a low twist. She stands with her back to the viewer and her weight on one foot, one hand on the banister and her head turned just enough that her profile shows over her shoulder. She wears a floor-length slate-blue satin gown with a low back and long sleeves, its skirt pooling around both heels with a strip of marble floor beneath them. Tall windows and a chandelier blur above. low light from the upper left draws a long highlight down her spine and the satin. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${ROFAN_TAIL}`,
      "description": "X 배포용 전신 카드입니다. 뒷모습 전체를 보여 주되 고개만 돌려 얼굴을 남겼습니다. 7.5등신과 natural head size를 넣어 원경에서도 비율이 무너지지 않게 했습니다."
    },
    {
      "id": "UP-X02",
      "title": "[X · 로판웹툰체 · LoRA 0.9] X02 · 비 오는 서재 창가의 남장 차림",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "로판웹툰체", "서재", "남장", "비", "편지"],
      "body": `${ROFAN_HEAD}a three-quarter view inside a dark wood library on a rainy afternoon, the camera at her standing height a few paces away and framed from the top of her head to mid-thigh. ${X_NOBLE_DNA}, with a few loose strands worked free at her temple. She stands at a tall window with a letter held in both hands and her shoulders slightly turned, reading without looking up. She wears a tailored charcoal waistcoat over a white high-collared shirt buttoned to the throat, dark trousers and polished boots. Rain slides down the glass and shelves of books fall into shadow behind her. Cold grey daylight on her hands and face, a low fire warming the room behind. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${ROFAN_TAIL}`,
      "description": "남장 차림은 단추를 목까지 채워 수위를 낮추고 실루엣으로만 당당함을 냅니다. 창가의 차가운 빛과 벽난로의 따뜻한 빛을 한 문장에 나눠 적었습니다."
    },
    {
      "id": "UP-X03",
      "title": "[X · 로판웹툰체 · LoRA 0.9] X03 · 눈 내리는 정원의 초록 망토 전신",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "로판웹툰체", "겨울", "정원", "망토", "역광"],
      "body": `${ROFAN_HEAD}a full-body shot in a snow-covered formal garden at dusk, the camera low and a few steps back so the hedges and the frozen fountain rise behind her. ${X_NOBLE_DNA}, snow settling in her hair. She walks toward the viewer with one gloved hand gathering a heavy deep-green wool cloak at her throat, the hem sweeping over the snow, both boots and a strip of trodden path visible beneath. Under the cloak she wears a high-necked black dress and dark gloves. Bare espalier trees and a stone bench line the path. Low winter sun behind her cuts a bright rim around her hood and shoulders while her face stays softly lit by snow bounce. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${ROFAN_TAIL}`,
      "description": "겨울 전신은 역광으로 실루엣을 세우고 눈 반사광으로 얼굴을 살립니다. 망토 자락이 눈을 쓸게 해 걸음이 느껴지게 했습니다."
    },
    {
      "id": "UP-X04",
      "title": "[X · 로판웹툰체 · LoRA 0.9] X04 · 발코니 밤, 어깨에서 흘러내린 로브",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "로판웹툰체", "발코니", "밤", "로브"],
      "body": `${ROFAN_HEAD}a three-quarter view on a stone balcony at night, the camera at her shoulder height and close enough to frame her from the hair to the hip, the balustrade and the dark garden beyond filling the right of the frame. ${X_NOBLE_DNA}, her hair hanging loose down her back. She leans one forearm on the balustrade and looks out over the garden, her chin lifted, a thin silk robe slipping from her right shoulder while an opaque ivory silk nightgown covers her from collarbone to wrist and throat. A single lantern burns at the far end of the balcony and night light falls across the stone. Cool night light on her shoulder, warm lantern glow on her cheek. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${ROFAN_TAIL}`,
      "description": "어깨가 드러나는 컷은 안쪽에 불투명한 실크 나이트가운을 반드시 채워 가림을 유지했습니다. 달빛과 등불을 좌우로 나눠 입체를 만들었습니다."
    },
    {
      "id": "UP-X05",
      "title": "[X · 카라선화 · LoRA 1.5] X05 · 네온 골목의 가죽 재킷 전신",
      "category": "카라선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "카라선화", "네온", "골목", "야경", "전신"],
      "body": `${LINE_HEAD}, a full-body figure in a narrow back alley at night, the camera a few steps back and slightly low so the neon signs stack above her head. ${X_LINE_DNA}. She walks toward the viewer with her hands pushed into the pockets of a cropped black leather jacket, one hip forward, both boots and a strip of wet pavement beneath them. She wears the jacket over a grey cropped top that covers her fully, baggy cargo trousers and heavy boots. Layered signboards, a fire escape and a tangle of cables fill the alley behind her, and the wet ground repeats the neon in long vertical smears. Cyan sign light from the left, magenta from the right, a white highlight down one cheek. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text, limited pop-art palette with explosive cyan and magenta accents.`,
      "description": "네온 골목은 젖은 바닥의 세로 반사가 절반입니다. 7.5등신과 발끝 접지 문장을 넣어 원경 전신에서 다리가 떠다니지 않게 했습니다."
    },
    {
      "id": "UP-X06",
      "title": "[X · 카라선화 · LoRA 1.5] X06 · 옥상 난간의 역바니걸 뒷모습",
      "category": "카라선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "카라선화", "옥상", "야경", "뒷모습", "역바니걸"],
      "body": `${LINE_HEAD}, a full-body rear view on a rooftop at night, the camera set back at hip height so the whole skyline and the railing fit inside the frame. ${X_LINE_DNA}, the cuff catching the city light. She stands with her back to the viewer and one hand on the rooftop railing, her head turned a little to the side, her weight on her left leg, both heels and a strip of concrete beneath them. She wears a black satin bunnygirl bodysuit with a high-cut leg and a white collar bow, sheer black tights, white cuffs and a pair of tall bunny ears on a headband, her back bare from shoulder to waist. Glowing towers and traffic stack behind the railing, and a helicopter light crosses the sky. Cold blue city glow on her back, warm sodium light along one arm. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text, limited pop-art palette with explosive electric-blue accents.`,
      "description": "역바니걸 컷은 뒷모습 전체 노출로만 수위를 냈습니다. 앞가슴은 프레임 밖이고, 유두·성기 노출 어휘는 본문에 한 줄도 넣지 않았습니다."
    },
    {
      "id": "UP-X07",
      "title": "[X · 카라선화 · LoRA 1.5] X07 · 댄스 스튜디오 거울 앞 로우앵글",
      "category": "카라선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "카라선화", "스튜디오", "거울", "로우앵글", "전신"],
      "body": `${LINE_HEAD}, a full-body shot in an empty dance studio, the camera low near the floor and tipped up while a wall of mirrors doubles the room behind her. ${X_LINE_DNA}. She stands with her weight on her right leg and one arm lifted above her head, her reflection showing the line of her back, both feet bare on the wooden floor with a strip of floor visible beneath them. She wears a fitted black cropped long-sleeve top that covers her fully, grey leggings and leg warmers pushed down at the ankle. A barre runs along the mirrored wall and a bench with a towel sits at the edge of frame. Cool north light from the tall windows, a faint warm reflection on the floorboards. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text, limited pop-art palette with explosive ice-blue accents.`,
      "description": "거울이 있는 컷은 반사 속 인물을 문장으로 따로 지정해야 얼굴이 두 번 그려지지 않습니다. 카메라를 바닥 가까이 두어 다리 길이를 살렸습니다."
    },
    {
      "id": "UP-X08",
      "title": "[X · 예쁜선화 · LoRA 0.9] X08 · 흰 배경, 크림슨 우산 전신",
      "category": "예쁜선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "예쁜선화", "우산", "순백배경", "전신"],
      "body": `${PRETTY_HEAD}, a young woman standing alone on a blank white page. ${X_PRETTY_DNA}. Full body from head to toe, the camera at chest height a few steps away, both shoes and a short pencil-drawn floor line beneath them. She holds a crimson paper umbrella open over one shoulder with both hands on the handle, her weight on one foot and her chin turned toward the viewer. She wears a high-necked black long-sleeve dress with a pleated skirt that hides her legs to the ankle, and low black shoes. No background objects, only a few loose ink accent strokes around the umbrella. The only colour on the page is the umbrella and the hairpin in the same crimson. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${PRETTY_TAIL}`,
      "description": "순백 배경 전신은 발밑 선 한 줄로 서 있는 자리를 만듭니다. 포인트 컬러를 우산과 머리핀 두 곳에만 써서 한 장의 인상이 선명해집니다."
    },
    {
      "id": "UP-X09",
      "title": "[X · 예쁜선화 · LoRA 0.9] X09 · 벚꽃 아래 앉은 상반신",
      "category": "예쁜선화",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "예쁜선화", "벚꽃", "앉은자세", "상반신"],
      "body": `${PRETTY_HEAD}, a young woman seated on a low stone step under a cherry tree. ${X_PRETTY_DNA}. Framed from the top of her head to her knees, the camera at her seated eye height a step away, her hands folded around a paper cup in her lap. She wears a black high-necked long-sleeve top under a light cardigan that stays closed, and a pleated skirt spread over the step. Bare branches and a few drawn petals cross the white page behind her head, with no ground line. Pale spring light suggested by the white space and a single crimson petal falling past her shoulder. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${PRETTY_TAIL}`,
      "description": "앉은 상반신은 무릎 위치를 프레임 아래 끝으로 잡아야 자세가 무너지지 않습니다. 벚꽃은 꽃잎 몇 점만 남기고 배경을 비웠습니다."
    },
    {
      "id": "UP-X10",
      "title": "[X · 색연필선화 · LoRA 1.0] X10 · 카페 창가의 파스텔 전신",
      "category": "색연필선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "색연필선화", "카페", "창가", "파스텔", "전신"],
      "body": `${COLOR_HEAD} a young woman standing at a cafe window. ${X_COLOR_DNA}. Full body from head to shoes, the camera at her chest height a few steps back, both sneakers and a strip of tiled floor beneath them. She holds a takeaway cup in one hand and a canvas tote on the other shoulder, her weight on one hip and her head tilted toward the glass. She wears an oversized cream knit sweater over a collared shirt, a soft blue midi skirt and white sneakers. The cafe interior is drawn in pale pencil blocks, the window frame and a row of cups kept loose, and pastel washes of butter yellow and dusty blue sit only on her sweater and skirt. Warm morning light through the glass in soft diagonal bands. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${COLOR_TAIL}`,
      "description": "색연필 카드는 종이 결을 살리는 것이 핵심입니다. 배경을 연필 블록으로만 두고 인물의 옷에만 파스텔을 칠해 시선이 인물에 머물게 했습니다."
    },
    {
      "id": "UP-X11",
      "title": "[X · 색연필선화 · LoRA 1.0] X11 · 비 오는 길, 옆모습 전신",
      "category": "색연필선화",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "색연필선화", "비", "우산", "옆모습", "전신"],
      "body": `${COLOR_HEAD} a young woman walking along a wet street in the rain, seen from the side. ${X_COLOR_DNA}, her bob tucked behind one ear and her glasses blurred by drops. Head to boots with room to spare, the lens waits across the street at waist height, her boots and a strip of pavement inside the bottom of the frame. She holds a clear plastic umbrella low over her head with one hand and hugs a paper bag to her chest with the other, her coat collar turned up. She wears a long oatmeal trench coat buttoned to the throat over a rust knit, dark trousers and boots. The street is drawn in loose pencil blocks with a few pastel washes of rust and slate, and rain is suggested by thin diagonal strokes. Cold grey light from the sky, one warm shop glow in the distance. Tasteful non-explicit framing, every garment stays fully in place and opaque. no text. ${COLOR_TAIL}`,
      "description": "옆모습 전신은 보폭을 적어야 걷는 그림이 됩니다. 투명 우산을 낮게 들게 해 얼굴이 가려지지 않으면서 비의 결이 살아납니다."
    },
    {
      "id": "UP-X12",
      "title": "[X · 애니메 · LoRA 0.5] X12 · 옥상 수영장, 별빛과 네온의 와이드",
      "category": "애니메",
      "shot": "wide",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "애니메", "옥상", "수영장", "야경", "와이드"],
      "body": `anime illustration of a rooftop pool at night with the city glowing beyond it, the camera pulled back and set low at the water's edge so the whole pool and the skyline fit in one vertical frame. ${X_ANIME_DNA}. She sits on the pool's tiled rim with both feet in the water and her palms flat on the tiles behind her, her shoulders turned three-quarters toward the viewer. She wears a high-necked dark one-piece swimsuit that covers her fully, a thin gold anklet and nothing else, the wet tiles reflecting her legs. Neon towers, a plane crossing the sky and a bar of underwater lights fill the background. Cyan pool light from below, magenta neon from the city, star reflections on the water. Tasteful non-explicit framing, every garment stays fully in place and opaque. Dazzling rim lighting from the city behind her, no 3D look, -text, -watermark.`,
      "description": "애니메 카드는 -text와 no 3D look으로 마감합니다. 수영장 조명을 아래에서 올려 물빛이 턱과 어깨에 닿게 한 것이 이 컷의 핵심입니다."
    },
    {
      "id": "UP-X-SR01",
      "title": "[X · 반실사 · LoRA 1.3] 01 · 영사실 — 필름을 거는 손",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, soft film grain and gentle halation. A red work lamp screwed to the wall is the only light, staining the bench, her forearms and the stacked reels crimson. The camera sits level with her sternum two paces back, cropping from her hairline to under her ribs with the rewind bench edge cutting the bottom. A woman of about thirty with a short black bob pushed behind the ear on the viewer's right, damp strands at her temple, grey eyes, clear matte skin sheened by the warm air, and a calm, absorbed face. She wears a fine-gauge charcoal turtleneck knit with no rib or cable pattern under a black canvas apron knotted at her waist, and exactly one silver ring catching the red light on her right hand. A strip of 35mm film runs from the projector gate through her right fingers into a take-up reel on her left, and she leans in to read the frame, her shoulders turned three-quarters to the lens while her chin dips. Above her the projector ticks and a thin beam escapes the porthole onto the dark cinema, splicing tape and scissors sit squared on the bench, and the red light draws a bright edge along her jaw and the apron strap. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "X에서 저장이 붙는 단색 조명 컷입니다. 붉은 작업등 한 등만 쓰면 색이 흔들리지 않고, 세로 크롭에서는 리와인드 벤치 앞단을 화면 아래에 남겨 필름을 잡은 손이 잘리지 않게 잡으세요. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR02",
      "title": "[X · 반실사 · LoRA 1.3] 02 · 새벽 셀프 세차장 — 물안개 속 전신",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, mild grain and a cool cast. Fluorescent tubes run across the bay ceiling and a cold dawn sky leaks past the open shutter, so the key comes from above and a soft blue fill climbs off the street. The camera waits on a raised concrete ledge beside the pressure-washer stand above her eye line and tilted gently down, keeping her whole standing figure in frame with air above her hair and both boots planted on the wet floor. A woman of twenty-five, her wet black hair combed back off her face, dark eyes, clear matte skin beaded with water along the jaw, and a tired smile. Her proportions are 7.5 heads tall with a natural head size. She wears a navy cotton coverall with the sleeves knotted around her waist over a white ribbed tank, black rubber boots laced to the ankle, exactly one grey towel over her left shoulder, and her right hand closed on the pressure-washer wand. She stands with her weight on her left boot, her face tipped up into the mist. Fine spray turns each tube into a white halo, foam streaks the tiles, parked cars sit dark beyond the shutter, and her shadow pools short beneath her soles. Cool blue-grey palette with one amber bulb on the far wall. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "전신 컷이라 7.5 heads tall 비율 가드와 부츠 접지를 함께 적어 다리 길이와 발이 무너지지 않게 했습니다. 물안개가 광원을 받아 배경을 지워 주니 세로 2:3에서 인물이 또렷하게 남습니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR03",
      "title": "[X · 반실사 · LoRA 1.3] 03 · 노래방 복도 — 문이 열리는 순간",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, soft grain and a faint bloom around the light sources. A magenta and cyan neon strip runs the length of the corridor ceiling and drops colored spill across one cheek, while the open doorway throws a long warm patch down the carpet. The camera stands at eye height in the hall a step and a half back, cropping at her hairline above and at her waist below, with the door frame standing in the viewer's left of the picture. A woman of about twenty-four with a long dark-brown ponytail pulled over one shoulder, blunt bangs, amber eyes, clear skin at a natural finish, and a laugh that squeezes her eyes shut. She wears a black leather jacket over a fitted white tee tucked into straight black trousers, exactly two small silver hoops in her left ear, and a microphone held loosely in her right hand with its cord trailing back into the room. Her left palm is flat on the door panel as she leans her shoulder into the gap. Beyond her a small singing room glows green and pink around a low table and a half-finished pitcher, the hall carpet runs dark red underfoot, and the neon lands as one thin bright line along the shoulder of her jacket. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "네온 두 색을 얼굴 한쪽과 복도 바닥에 나눠 떨어뜨리는 구성입니다. 문틀을 화면 왼쪽에 세우면 시선이 얼굴로 모이고, 어두운 복도가 배경 글자를 자연스럽게 지워 줍니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR04",
      "title": "[X · 반실사 · LoRA 1.3] 04 · 피시방 — 모니터 불빛 클로즈업",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, a light grain and a soft focus falloff. The only strong source is the glow of a monitor just below her face, its light climbing her throat and picking out the fine hairs at her temple, with one warm desk lamp far down the row behind her. The camera is close, level with her eyes, and holds a tight crop, her hairline at the top edge and her collarbone at the bottom, while the monitor's top edge sits soft in the foreground. A woman of about twenty-seven, dark hair clipped back in a loose half-up style, dark eyes rimmed blue from below, clear matte skin, and a focused face whose brows are barely uneven, one lifted a fraction. She wears an oversized grey hoodie with the hood down over a black high-neck top, a thin silver chain at her throat, and exactly one headset looped around her neck with the earcups turned inward. Her hands stay out of frame; her chin rests on her wrist at the bottom edge and her eyes track across the screen. Rows of monitors behind her dissolve into blue rectangles and empty chairs, a canned drink and a crumpled snack bag sit squared beside the keyboard, and dust drifts through the light spilling off the screen. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "모니터 아래에서 올라오는 차가운 빛 하나로 얼굴을 만드는 클로즈업입니다. 손을 프레임 밖에 두면 손가락 뭉개짐을 피할 수 있고, 눈썹을 아주 살짝 비대칭으로 적으면 표정이 살아납니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR05",
      "title": "[X · 반실사 · LoRA 1.3] 05 · 호텔 창가 — 새틴 슈미즈와 얇은 커튼 빛",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "17세급", "L4", "유혹구도"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, soft grain and a warm haze across the highlights. Late afternoon sun comes through a sheer curtain on the left and lays a soft band of light over her shoulder and collarbone, while the room behind her keeps its cool shade. The camera waits just above her eye line and a little to one side, the frame closing at her hairline and at mid-thigh, with the curtain's edge crossing the viewer's right. A woman of about twenty-nine with long loose chestnut waves spilling over one shoulder, hazel eyes, clear skin with a soft sheen along the collarbone, and a level, unreadable gaze turned to the lens. She wears a black satin chemise with thin straps and a lace edge at the neckline, its hem resting at mid-thigh, and exactly one thin gold bracelet on her left wrist. She stands with her weight on one hip, her right hand drawing the curtain back a hand's width and her left palm flat against the window frame. Past the glass the city is a pale wash of rooftops and haze, the bed and a single lamp fall away behind her, and her shadow stretches long over the carpet. Warm skin against a cool grey room. No lettering appears anywhere in the frame.",
      "description": "17세급(L4) 컷입니다. 란제리가 가장 바깥 옷인 구도라 커튼을 잡은 손 하나로 시선을 옮기고, 창밖을 밝게 날려 배경을 단순화했습니다. 세로 크롭 시 무릎 위에서 끊으면 실루엣이 가장 안정적입니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR06",
      "title": "[X · 반실사 · LoRA 1.3] 06 · 여관 욕실 — 김 서린 창가",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "17세급", "L5", "유혹구도"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, light grain and a soft bloom from the steam. A warm bulb over the basin and the cold grey of the frosted window split the light between them, and the steam takes the hard edge off everything in the small room. The camera holds chest height at the doorway, cropping from her hairline to mid-thigh, and the fogged window behind her keeps only the shape of one shoulder and a blur of hair. A woman of about twenty-five with wet dark hair slicked back, water still running from the ends onto her shoulder, dark eyes, clear skin flushed warm at the cheeks, and a quiet, tired face with her eyes lowered to the basin. A white bath towel is wrapped from under her arms to mid-thigh and tucked firmly at the front, and a smaller towel is folded in her right hand against her collarbone. Her left hand is braced flat on the chipped tile ledge as she stands at the basin. Steam curls against the ceiling and beads along the brass tap, a folded robe hangs on the hook by the door, and the warm bulb in the wet floor is the only color in the room. No lettering appears anywhere in the frame.",
      "description": "17세급(L5) 컷입니다. 수건이 어깨 아래에서 허벅지 중간까지 온다는 범위를 못 박고, 김이 낀 창에는 어깨와 머리만 비치게 적어 반사 사고를 막았습니다. 김과 타일이 배경을 지워 주니 세로 화면에서 인물만 남습니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR07",
      "title": "[X · 반실사 · LoRA 1.3] 07 · 12월 야시장 — 플래시 직광 3/4",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, mild grain and a hot bloom right where the flash lands. A phone flash fires straight at her from the lens and sets a hard white pool on her face and collar, while the market lane behind her keeps a warm string of bulbs far out of focus. The camera is held at chest height an arm's length away, the frame closing at her hairline above and her waist below, with a stall's striped canopy cutting into the viewer's left corner. A woman of about twenty-eight with long dark waves tucked behind both ears, a small silver hoop on the viewer's right, grey eyes, clear skin with a cold flush across the nose, and a level look down her nose at the lens with her chin lifted a fraction. She wears a black cashmere roll-neck under a charcoal wool coat that hangs open but stays on both shoulders, its collar turned up, and exactly one thin gold ring on her right hand closed around a paper cup of hot chocolate, the steam drifting across her jaw. Behind her the winter market runs away in bokeh, a wooden stall stacked with jars, a sagging line of warm bulbs above the lane, her breath faint in the cold. Hard flash against warm bulbs, crisp edge on the coat. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #ai모델 그리드의 야간 크리스마스 컷과 @fit_aitana의 직광 플래시를 그대로 옮긴 구성입니다. 플래시를 렌즈 위치에 두고 배경 불빛은 전부 보케로 날리면, 어두운 거리에서도 얼굴만 또렷하게 남습니다. 턱을 살짝 들고 아래로 내려다보는 시선이 이 계열의 표정 포인트입니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-SR08",
      "title": "[X · 반실사 · LoRA 1.3] 08 · 소파에 기대 — 위에서 내려다본 얼굴 클로즈업",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture, soft grain and a gentle falloff around her face. Grey daylight drops from a tall window behind and above her and wraps her forehead and cheekbones, with the room falling away dark at the edges. The lens is directly above her face, a hand's width from her forehead and tilted straight down, holding a tight frame from her hairline to her collarbone and cutting her shoulders at both sides. A woman of about twenty-five with a copper bob fanned out across the cushion, freckles over the bridge of her nose, hazel eyes open and looking up into the lens, both eyes clearly visible, clear matte skin, and a small, unhurried smile. She lies back over the arm of a deep cream sofa with her head tipped back on the cushion, one hand tucked behind her head and the other resting across her ribs on the folded sleeve of an oversized oatmeal knit. Snow light fills the tall window above her, a radiator and a stack of magazines sit out of focus beyond the sofa, the ceiling drops away at the top edge, and a strand of hair lifts across her cheek. Cool window white with one warm lamp far behind. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #ai모델 그리드에서 반응이 좋았던 '정수리 위에서 내려다보는' 각도를 얼굴 클로즈업으로 바꾼 컷입니다. 카메라를 이마 바로 위에 두고 수직으로 내리면 배경이 저절로 지워지고, 눈을 위로 뜨게 해 두 눈이 살아 있게 적는 것이 핵심입니다. 세로 2:3에서 턱과 목선이 길게 빠집니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    {
      "id": "UP-X-IN01",
      "title": "[X · 실사 · LoRA 0.7] 01 · 지하 주차장 경사로 — 헤드라이트 역광",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 35mm lens wide open at f/2.8, natural skin texture with visible pores, fine baby hairs and a little uneven tone, no plastic smoothing. A car's headlights behind her rim her in warm white against a cold fluorescent ceiling, and the beam falls away into the shadow of the ramp. The camera holds chest height a few paces down the slope, cropping at her hairline and at her waist, with a yellow edge stripe running away behind her hip. A woman of about thirty with dark hair in a low knot and loose strands at the nape, dark eyes, and exactly one small silver stud on the viewer's left nostril. She is in a long charcoal wool coat buttoned to the neck over a black turtleneck, a canvas tote on her shoulder, a set of car keys held in her right hand with the fob between two fingers. She stops mid-step and turns her head back over her shoulder, both eyes clearly visible, the hem of the coat swinging at her calf. Concrete columns recede into shadow, a bare bulb burns above an empty bay, and a damp patch under a leaking pipe mirrors the ceiling in long streaks. Cool grey palette with the one warm note of the headlights. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "역광 림라이트로 어두운 주차장에서 인물 테두리만 살리는 실사 컷입니다. 코트를 목까지 채운 안감(터틀넥)을 명시해 이너가 임의로 생기지 않게 했고, 뒤돌아보기에서는 두 눈이 보이도록 적었습니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN02",
      "title": "[X · 실사 · LoRA 0.7] 02 · 해질녘 스케이트 공원 — 긴 그림자 전신",
      "category": "실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 24mm lens at f/4, natural skin texture with visible pores, no plastic smoothing. The sun sits low behind the bowl and throws a warm haze across the whole park. The camera is up on the walkway above her eye line and tilted gently down, holding her full figure inside the frame, head to shoes, with the bowl's curved lip and scuffed concrete spreading out below both sneakers. A woman of about twenty-eight with sun-bleached brown hair in a messy braid, freckles across the nose, and a squint of a smile. Her proportions are 7.5 heads tall with a natural head size. She wears a faded olive windbreaker over a white tee, wide black skate trousers and worn canvas sneakers, and exactly one board tucked under her right arm with the wheels turned out. She steps toward the camera with her weight rolling onto her right shoe, her free hand shading her eyes. Two skaters blur past the far ramp, a chain-link fence and a line of poplars stand against the orange sky, and her shadow stretches long and thin over the concrete. Photographic grading, warm highlights, deep shadows, a little grain. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "해질녘 역광 전신입니다. 7.5 heads tall과 양발 접지를 함께 적어 다리와 신발이 무너지지 않게 했고, 하이앵글이라 넓은 콘크리트가 화면 아래를 채웁니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN03",
      "title": "[X · 실사 · LoRA 0.7] 03 · 꽃집 새벽 — 냉장 진열대 앞 클로즈업",
      "category": "실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic beauty editorial photograph, shot on a full-frame body with an 85mm lens at f/1.8, natural skin texture with visible pores and fine downy hair, no heavy retouching. The cold white of a flower cooler glows at the left of the frame and a single warm shop lamp sits behind her shoulder, so one cheek takes blue and the other amber. The camera is close and level with her eyes and holds head and shoulders only, with the rim of a steel bucket soft at the bottom of frame. A woman of about thirty-two, dark hair tied low with a few strands stuck to her damp temple, brown eyes, and a soft, tired smile. She is in a moss-green canvas apron over a grey long-sleeve tee with the sleeves pushed to the elbow, a bead of condensation running down her forearm. Her hands stay out of frame below, and she turns her face toward the cooler with her eyes half closed against the cold. Water runs down the cooler glass, white ranunculus and pale eucalyptus crowd behind it, and a fine mist hangs in the cold air around her jaw. Cool white against warm amber, shallow depth of field. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "실사 클로즈업은 피부 결이 전부입니다. visible pores와 fine downy hair, 냉장고 유리에 맺힌 물방울과 찬 공기의 미세한 김을 함께 적으면 밀랍 피부를 피할 수 있고, 차가운 흰빛과 따뜻한 앰버를 좌우로 나누면 얼굴 윤곽이 살아납니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN04",
      "title": "[X · 실사 · LoRA 0.7] 04 · 다리 아래 — 콘크리트 교각과 강바람",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/2, natural skin texture with visible pores, no plastic smoothing. Flat overcast light bounces off the water and fills the underside of the bridge evenly, so no hard shadow crosses her face. The camera holds eye height a few paces back, cropping from her hairline to her waist, with a concrete pier rising behind one shoulder and the river's grey band cutting the frame low. A woman of about twenty-seven with short black hair blown across the forehead, dark eyes, clear skin with a cold flush at the cheeks, and a direct, steady look at the lens. She wears an oversized grey wool blazer over a black crew-neck knit, loose black trousers and a single rust-red scarf knotted at her throat, both hands pushed deep into her pockets, a thin silver earring on the viewer's right. One shoulder rests against the pier, her chin lifted into the wind and her hair lifting off her collar. The bridge's steel girders repeat overhead into the distance, gulls wheel past the far bank, and the water below is dull pewter, its ripples breaking between the piers. Muted grey palette with one rust-red note. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "흐린 날 물빛을 반사광으로 쓰는 컷입니다. 스팟컬러를 스카프 한 곳에만 두면 회색 화면에서 시선이 얼굴로 돌아오고, 교각을 등지게 하면 인물이 배경에서 분리됩니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN05",
      "title": "[X · 실사 · LoRA 0.7] 05 · 비 오는 밤 창가 — 남자 셔츠와 새틴 브라",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "17세급", "L4", "유혹구도"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/1.4, natural skin texture with visible pores, fine grain, no plastic smoothing. Streetlight and shop neon from the rain-wet street below climb through the glass in broken blue and orange. The camera holds chest height across the room and crops from just above her head down to one hip, with the wet pane behind her softening the city into color. A woman of about twenty-nine with damp auburn hair pushed back off her face, green eyes, fair skin with a faint flush at the cheeks, and a slow, knowing look toward the lens. She is in an oversized white dress shirt worn open over a black satin bra covering her bust, the sleeves hanging past her wrists, a thin silver chain at her throat. Her back is to the glass and one shoulder is dropped, her right hand holding the shirt's collar closed at her chest. Rain runs down the pane in long threads and turns the streetlights into vertical streaks, a cold radiator and a drying umbrella stand in the dark beside her, and the wet light catches along her shoulder. Cool blue shadows against warm skin. No lettering appears anywhere in the frame.",
      "description": "17세급(L4) 실사 컷입니다. 열린 셔츠 아래 새틴 브라가 가슴을 덮는다는 문장을 같은 절에 붙였고, 한 손으로 깃을 여미는 동작이 가림을 한 번 더 잡아 줍니다. 비 오는 밤은 조명이 많아 배경이 지저분해지니 창을 화면 전체로 두지 마세요. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN06",
      "title": "[X · 실사 · LoRA 0.7] 06 · 다락방 — 시트를 끌어올린 오후",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "17세급", "L5", "유혹구도"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 35mm lens at f/2, natural skin texture with visible pores, no plastic smoothing. Hard afternoon sun comes through a dormer window and lays a bright parallelogram across the floorboards and the edge of the mattress. The camera holds eye height from the low end of the room and crops at her hairline and at mid-calf, with the sloped ceiling cutting the top corner of the frame. A woman of twenty-six or so, her long dark hair loose and a little tangled, brown eyes, clear skin with a faint pillow crease still on one cheek, and a sleepy, unguarded face. A white bedsheet is drawn up over her chest and falls to her knees, and her bare shoulders are the only skin above the fabric. She sits on a low mattress with both knees drawn up under the sheet. Her arms are crossed over her chest holding the fabric in place, and her chin rests on her wrist. Dust turns slowly in the beam, a stack of books and a small fan sit on the boards at the edge of the light, and the sheet glows white along its fold. Warm white sunlight with cool shadow in the corners. No lettering appears anywhere in the frame.",
      "description": "17세급(L5) 컷입니다. 시트가 가슴을 덮고 무릎까지 내려온다는 범위를 문장으로 못 박고, 팔을 포갠 자세로 한 번 더 고정했습니다. 오후 햇빛의 사선과 먼지가 배경을 대신하니 벽지·소품은 최소로 두세요. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN07",
      "title": "[X · 실사 · LoRA 0.7] 07 · 겨울 오후 벽돌담 앞 — 카멜 코트 전신",
      "category": "실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/2, natural skin texture with visible pores and a little uneven tone, no plastic smoothing. Low winter sun rakes in from the left and lays long orange bands across the brick, while the shaded side of the wall drops to a cold blue. The camera stands level at her chest three paces back on the pavement and holds her whole figure, with clear air above her hair and both leather boots on the stone slabs, the shop's faded fascia running straight above her head. A woman of about twenty-nine with dark hair falling straight past her collarbone and tucked behind the ear on the viewer's right, brown eyes, pale skin with one flushed cheek, and a small closed-mouth smile. Her proportions are 7.5 heads tall with a natural head size. She wears a camel wool coat hanging open over a grey ribbed turtleneck and straight black trousers, a black leather shoulder bag on her left side, one brown glove pulled halfway onto her right hand and the other held loosely in her fingers. She stands with her weight on her left heel and her right toe turned in, her shoulders staying square to the wall as her chin comes round toward the lens. A bicycle leans by the shop door, a stack of crates and a chalkboard sit at the edge of the frame, and the low sun draws her shadow long across the pavement. Warm orange against blue shade, thin winter haze. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #데일리룩 상위에서 반복된 '질감 있는 벽면 앞 코트 전신' 문법입니다. 카메라를 가슴 높이에 두고 50mm로 세 걸음 물러나면 비율이 자연스럽고, 겨울 저녁의 낮은 해를 왼쪽에 두면 벽돌이 주황 띠로 갈라져 코트 색이 살아납니다. 발끝은 양발 모두 바닥에 닿은 것으로 적어야 신발이 떠 보이지 않습니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN08",
      "title": "[X · 실사 · LoRA 0.7] 08 · 현관 거울 셀카 — 휴대폰이 얼굴 아래를 가림",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic editorial photograph, shot on a phone camera with a wide lens at f/2.2, natural skin texture with visible pores, a slight wide-angle stretch at the corners and a little sensor noise, no plastic smoothing. One cool fluorescent tube on the entry ceiling lights her flat from above and the mirror throws it back, while a warm kitchen light leaks through the doorway on the viewer's left. She stands square to the entryway mirror with the phone raised in her right hand at chin height, and the glass holds only her face above the phone and the pale wall behind her. The frame closes at her hairline above and at her hips below, with the top of a shoe rack sitting level at the bottom edge. A woman of about twenty-six with dark hair in a loose low ponytail and a scarf still looped at her neck, brown eyes, clear skin, and a neutral face as she checks the screen. She wears a cream quilted coat open over a black fine-knit top and dark jeans, a clear phone case in her right hand and a small tote hooked over her left forearm. The entry stays tidy around her, a key hook and a bundle of letters by the door, tile underfoot and a matte glass panel in the door behind, her breath still faint in the cold of the hall. Flat fluorescent white with one warm spill from the kitchen. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #데일리룩에서 현관·엘리베이터 거울 셀카가 두 건 나란히 상위에 있었습니다. 미러 컷은 '거울이 얼굴 위쪽만 담는다'는 문장을 꼭 넣어야 뒤쪽 벽이나 몸이 함께 비치는 사고를 막습니다. 형광등을 정면 위에 두고 넓은 렌즈를 쓰면 폰 사진 특유의 평평한 빛이 납니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN09",
      "title": "[X · 실사 · LoRA 0.7] 09 · 모텔 방 — 1인칭 시선의 전신",
      "category": "실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic lifestyle snapshot taken on a phone camera with a 26mm lens at f/1.8, a little sensor noise in the darker corners and honest skin with visible pores, fine down and one small blemish, no retouching. The setting is a plain roadside motel room: tan wallpaper with a faint scroll pattern, a low double bed with the white duvet pulled smooth, a dark wall-mounted television on the left, a folding luggage stand beside the nightstand. The phone is propped at standing eye height on the far side of the bed three steps back, and it holds her whole figure with air above her head and both white socks on the grey carpet. Her proportions are 7.5 heads tall with a natural head size. A woman of about twenty-seven with long straight black hair clipped back off her face, dark eyes and a tiny mole under her left eyebrow. She wears an oversized plain black hoodie pushed to her elbows over grey running shorts, and holds a sweating can of iced coffee against her hip in her right hand while her left hand pulls one curtain aside. A warm bedside lamp throws amber across the duvet, cold white from the bathroom doorway cuts a stripe down the wallpaper, and the window shows a wet parking lot at dusk, styled as a quiet first-person travel diary entry. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #ai모델 상위에 있던 '모텔·여관방 1인칭 일상' 포맷입니다. 폰을 침대 건너편 눈높이에 세워 두고 찍은 것처럼 적으면 방이 좁아도 전신이 들어오고, 형광등 대신 스탠드 하나와 욕실 문틈 빛만 남기면 실제 숙소 사진의 색이 납니다. 포스타입 3단 문법으로는 캐릭터 블록(후드+반바지+양말)을 고정하고, 취향껏 추가는 아이스커피 캔이나 접이식 가방걸이 하나만, 배경 블록은 quiet first-person travel diary entry 문장으로 닫습니다. 태그 추천: 실사, AI사진, 프롬프트공유."
    },
    {
      "id": "UP-X-IN10",
      "title": "[X · 실사 · LoRA 0.7] 10 · 컴팩트를 볼 옆에 — 베리 톤 뷰티 클로즈업",
      "category": "실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "실사", "전연령"],
      "body": "Photorealistic beauty close-up shot on a full-frame camera with a 100mm macro lens at f/2.8, skin left honest with visible pores, fine peach fuzz along the jaw and a small freckle at the cheekbone, no smoothing. Grey daylight from a large studio window falls from her left, so the shadow side of her face keeps its shape and a soft highlight sits on one cheekbone. The frame holds her face from the crown of her head to the base of her throat, and she holds an open blush compact beside her cheek at chin height, the pressed berry powder and the small mirror both turned toward the lens, one fingertip resting on the hinge. A woman of about twenty-nine with dark auburn hair in a loose low knot and two strands falling past her ear, hazel eyes with a thin line of liner, lips in a soft berry tone that matches the powder. She wears an ivory cotton shirt buttoned to the collar with a thin gold chain resting on it, her left hand out of frame below. The compact case is blank and unbranded, the background a plain warm-grey paper sweep. Neutral photographic color with a berry accent. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "픽시브 일일 랭킹 상위권에 화장품 팔레트를 얼굴 옆에 세운 메이크업 컷이 있었고, 오늘 #ai모델에도 제품을 턱 옆에 붙인 뷰티 컷이 올라와 있었습니다. 손가락은 경첩 위 한 개만 남겨 손 모양이 무너지지 않게 했고, 케이스를 blank·unbranded로 못 박아 글자가 새지 않게 했습니다. 취향껏 추가는 립 틴트나 파우치 하나까지, 배경은 warm-grey paper sweep 한 줄로 닫습니다. 태그 추천: 실사, AI사진, 뷰티, 프롬프트공유."
    },
    {
      "id": "UP-X-SR09",
      "title": "[X · 반실사 · LoRA 1.3] 09 · 지하철 승강장 — 크림슨 장갑 한 점",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": ["업로드용", "X", "반실사", "전연령"],
      "body": "Semi-realistic anime fashion editorial with fine skin texture and a light film grain. A woman in her mid-20s stands alone on an empty subway platform, the whole scene held in cool grey tones. Platform screen doors with a pale grey safety stripe run behind her, and a train waits on the far side of the glass with its windows dark. The lens is set on the stair landing above her eye line and tilted gently down, so her whole figure sits inside the frame and both black boots rest flat on the tiled floor, the polished top of the tiles drawing a clean line across the bottom. Her proportions are 7.5 heads tall with a natural head size. She has a chin-length black bob with airy bangs, cool grey eyes and a small silver hoop in her left ear, and she wears a fitted black long-sleeve top tucked into high-waisted light-wash denim, a knitted charcoal scarf wound at her neck, a long charcoal wool coat worn open over the top, and a pair of crimson leather gloves, her right hand hanging loose at her side and her left hand pushed into the coat pocket. She waits with her weight on her back foot and her chin lifted toward the far end of the platform. The frame stays monochrome except the crimson gloves and the pale grey line along the doors, and the tiled floor runs away in a clean grid. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage. No lettering appears anywhere in the frame.",
      "description": "오늘 #ai모델 상위의 지하철 승강장 전신과, 픽시브 1위·X 프롬프트 계정의 '모노크롬에 한 점만 색' 문법을 합친 컷입니다. 크림슨 장갑 한 색만 남기고 나머지는 회색으로 두면 화면이 조용해지고 시선이 손으로 갑니다. 전신이라 카메라를 계단참 위에 두고 아래로 기울여 바닥 타일 윗면을 화면 아래에 남겼습니다. 캐릭터 블록은 고정(코트·장갑 양쪽), 취향껏 추가는 스카프 색이나 이어링 하나만, 배경은 empty platform, cool grey tones 문장으로 닫습니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
    },
    // X_CARDS_END
];

// ── 17+ · 성인(19+) 신작 카탈로그 (v69, 2026-12-08 하리 님 지시) ───────────────
//
// "포스타입이랑 크랙 업로드 x업로드에는 왜 17+급 프롬포트가 없지?" — 세 용도 모두에
// 17+급(아슬아슬한 그라비아·란제리·젖은 셔츠·관능적 포즈)와 성인(19+) 연출을 함께 넣는다.
//  · 표식: 17+ 카드는 태그 `17+`, 성인 카드는 태그 `성인` + 레벨 `L4`(란제리가 가장 바깥 옷)·
//    `L5`(천·수건으로 가린 알몸)를 붙인다. 카드 필드 `adult: true`는 성인(19+)에만 준다.
//  · 수위: 유두·유륜·성기 직접 노출 어휘는 부정어 형태로도 쓰지 않는다(CI `ADULT_GENITAL_FORBIDDEN`).
//    가림은 `covering her chest`, `the sheet drawn over her chest`처럼 긍정 묘사로만 적는다.
//  · 크랙 신작은 엔딩 이미지와 같은 2:3 세로(1,005×1,490) · 크롭 금지 규격이다.
//    (B안은 반실사 · 서아린 DNA, C안은 로판웹툰체 · 이자벨 DNA를 그대로 쓴다.)

// 로판 성인 확장팩의 고정 인물 — C_ISABEL과 같은 인물이되 의상은 컷마다 따로 적는다(옷 충돌 방지).
const CZ_ISABEL_DNA = "Isabel, a 31-year-old neighbouring liege lady, 174cm tall with dark chestnut hair, cold grey eyes, a small pale scar beside one brow and a slim hourglass figure on long legs";

// 크랙 17+ — 반실사 3컷(B안 계약연애 확장) + 로판 3컷(C안 영지 확장).
const UPLOAD_CRACK_17_CARDS = [
  {
    "id": "UP-CR-T01",
    "title": "[크랙 · 반실사 · LoRA 1.3] 17+ B-T01 · 호텔 복도 끝 · 셔츠 한 장",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "17+", "유혹구도", "여사친", "호텔", "셔츠"],
    "body": `${SEMI_HEAD}${B_DNA}. She wears one oversized white cotton shirt to mid-thigh, the sleeves rolled twice and the front buttoned from the fourth button down, with bare legs and a pair of hotel slippers on her feet. She stands at the end of a dim hotel corridor with one shoulder against the door frame, her weight on her back foot and the door held ajar by her fingertips, her chin lowered and her eyes coming up to the lens with a slow, considering look. The camera sits a step back at her waist height and keeps the full standing figure inside the upright frame, her slippers on the carpet at the bottom and the corridor ceiling at the top. Wall sconces throw warm pools along the wallpapered wall, a housekeeping cart waits at the far corner, and the room behind her is dark. No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
    "description": "크랙 성인 확장팩 17+ 1컷. 2:3 세로(1,005×1,490) 크롭 금지 규격입니다. 셔츠 단추를 네 번째부터 잠그는 문장으로 앞가슴 가림을 고정했고, 복도 조명을 벽에만 떨어뜨려 배경을 단순하게 유지합니다. 문을 살짝 열어 둔 손끝이 상황을 만듭니다."
  },
  {
    "id": "UP-CR-T02",
    "title": "[크랙 · 반실사 · LoRA 1.3] 17+ B-T02 · 비 맞은 셔츠 · 현관 신발장",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "17+", "유혹구도", "여사친", "비", "현관"],
    "body": `${SEMI_HEAD}${B_DNA}. She wears a soaked white cotton shirt that clings across her shoulders and back with an opaque flesh-tone camisole underneath, its wet hem dripping onto her jeans, and the cuffs still buttoned at her wrists. She stands in the entryway of a small flat with her back to the camera and both palms flat on the shoe rack, her head turned so only her profile shows over her near shoulder, water running from her bob onto her collar. Shot from a step behind her at shoulder level, the tall picture runs from her sneakers on the wet mat up to the coat hooks and the closed door above. Rain hammers the window at the far end and a single ceiling bulb burns yellow over the hall. No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
    "description": "17+ 젖은 셔츠 컷. 젖은 천이 비쳐 보이지 않도록 불투명 캐미솔을 같은 절에 넣었습니다. 2:3 세로 1,005×1,490, 크롭 금지. 뒷모습 3/4에 옆얼굴만 남겨 수위를 올리면서도 얼굴은 살립니다."
  },
  {
    "id": "UP-CR-T03",
    "title": "[크랙 · 반실사 · LoRA 1.3] 17+ B-T03 · 시트 위의 아침 · 어깨끈",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "17+", "유혹구도", "여사친", "침실", "아침"],
    "body": `${SEMI_HEAD}${B_DNA}. She sits up in a wide hotel bed with the duvet pooled at her waist and a thin white cotton camisole with a lace edge covering her chest, one strap fallen to her upper arm and the other still on her shoulder. Her hair is flattened on one side from the pillow and her eyes are still heavy, one knee drawn up under the sheet, her left hand pushing her fringe back from her forehead. The lens waits at mattress height on the far side of the bed and holds her between crown and mid-thigh, creased pillows and headboard filling the top, the carpet and a fallen room key below. Grey morning comes in around the curtain and a warm bedside lamp still burns. No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
    "description": "17+ 아침 침대 컷. 흘러내린 어깨끈은 캐미솔이 가슴을 덮고 있다는 문장과 함께 써서 노출로 번지지 않게 했습니다. 이불을 허리까지 올려 하체 노출을 막고, 방 키를 바닥에 두어 전날 밤을 암시합니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T04",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T01 · 응접실 등불 · 풀린 코르셋",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "응접실", "코르셋"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. She wears the dark green riding habit of the estate with the collar unhooked and the bodice laced open at the back, an opaque ivory chemise covering her front from throat to waist, one hand braced on the mantel and the other holding the loose lacing cord. She stands with her shoulders turned three-quarters away and her face tipped back toward the lens, a tired, private smile at the corner of her mouth. The camera waits at her waist height across the reception room, an upright frame that keeps her from crown to mid-thigh with the hearth stones below and the beam above. A branch of candles stands on the mantel and a half-emptied cup of wine sits on the side table. No lettering appears anywhere in the frame. Warm lamplight along one side, deep shadow behind her shoulder, ${ROFAN_TAIL}`,
    "description": "로판 17+ 코르셋 컷. 등끈을 푼 상태를 '앞은 불투명 캐미슬로 덮였다'는 문장과 함께 적어 앞가슴 노출을 막습니다. 응접실 벽난로 앞 3/4 뒷모습이라 등선만 강조됩니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T05",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T02 · 목욕 뒤 · 수건과 촛대",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "목욕", "수건"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Fresh from the bath with her hair combed back from her face, a thick linen towel wrapped from under her arms to mid-thigh and tucked firmly above her chest, and a second small cloth held at her cheek. She sits sideways on a low stone bench in the estate bath house, both legs extending clearly below the seat and both bare feet set on the wet tiles, one shoulder turned to the lens and her face lifted with the steam. The camera holds her eye height a few paces back in an upright frame, her crown near the top and her feet near the bottom. Steam curls off a copper basin, a branch of candles gutters on the ledge, and folded linen waits on the next bench. No lettering appears anywhere in the frame. Warm lamplight with a cool blue edge from the high vent, ${ROFAN_TAIL}`,
    "description": "로판 17+ 목욕 컷. 수건이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 단단히 여며졌다는 범위를 못 박았습니다. 앉은 자세는 두 다리와 두 발이 의자 아래로 이어지게 적어 하체 결손을 막습니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T06",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T03 · 침실 커튼 그림자 · 얇은 잠옷",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "침실", "커튼"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is loose down her back, and she wears a thin ivory linen nightgown with a high gathered neck and long sleeves that covers her from throat to ankle, the fabric hanging soft against her legs. She stands half behind a heavy bed curtain with one hand holding it aside and her bare feet set together on the boards, her body turned toward the curtain and her head turned back to the lens. The camera is placed low and a few steps away for an upright full-length frame, the curtain rail and canopy above her and a strip of dark floor beneath her feet. A guttering candle on the nightstand throws a long shadow of the curtain across the wall behind her, and the bed is still made. No lettering appears anywhere in the frame. Warm candle glow from the right, cold blue night through a shuttered window, ${ROFAN_TAIL}`,
    "description": "로판 17+ 커튼 실루엣 컷. 잠옷이 목에서 발목까지 덮는다는 것을 명시해 얇은 천이 비쳐도 노출로 가지 않게 했습니다. 커튼 그림자를 벽에 길게 떨어뜨려 실루엣만으로 분위기를 냅니다. 2:3 세로 1,005×1,490 크롭 금지."
  }
];

// 크랙 성인(19+) — 반실사 6컷(B안 확장) + 로판 6컷(C안 확장). 모두 2:3 세로 1,005×1,490, 크롭 금지.
const UPLOAD_CRACK_ADULT_CARDS = [
  {
    "id": "UP-CR-A01",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A01 · 스위트 침대 · 검정 레이스 세트",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "호텔", "란제리"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}. She wears a black lace bra covering her chest and matching lace briefs, a long unbuttoned white hotel shirt hanging from her shoulders and sliding down her arms, and nothing on her feet. She kneels on the turned-down bed with her weight on one hip, one hand pressed into the mattress and the other lifting a strand of hair from her cheek, her chin down and her eyes raised to the lens. The camera stands at the foot of the bed for an upright full-length frame, her knees and the crumpled sheet at the bottom and the padded headboard at the top. A room-service tray with two glasses sits on the nightstand, her coat is flung over the armchair, and one stiletto lies on its side by the door. No lettering appears anywhere in the frame. Warm wall sconces on the left, cold city glow on the right, ${SEMI_TAIL}`,
    "description": "크랙 성인 확장팩 1컷. 2:3 세로(1,005×1,490) 크롭 금지 규격입니다. 란제리가 가장 바깥 옷인 L4 컷으로, 흘러내린 호텔 셔츠는 어깨에만 걸쳐 두었습니다. 침대 끝에서 정면으로 잡아 전신이 세로로 길게 빠집니다."
  },
  {
    "id": "UP-CR-A02",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A02 · 창가 스툴 · 시트를 두르고",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "호텔", "시트"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}. A white bedsheet is drawn up over her chest and wrapped twice around her body from under her arms to her calves, held closed with one forearm pressed across the front at her collarbone. She sits sideways on a low velvet stool by the window with both legs hanging clear of the stool and both bare feet flat on the carpet, her back straight and her shoulder turned toward the lens. The camera sits at her seated eye height and a step to the side for an upright frame, the pale curtain above her and the carpet below her feet. Her dress lies over the back of a chair, a cooling cup of tea stands on the sill, and the city is a soft grey wash behind the glass. No lettering appears anywhere in the frame. Cool daylight from the window on her shoulder, warm lamp glow along her cheek, ${SEMI_TAIL}`,
    "description": "성인 L5 시트 컷. 시트가 겨드랑이 아래에서 종아리까지 감기고 앞에서 팔로 여며진다는 것을 한 문장에 고정했습니다. 앉은 자세는 두 다리와 두 발이 스툴 아래로 이어지게 적어 하체 결손을 막습니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-A03",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A03 · 욕실 거울 · 타월과 김",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "욕실", "거울"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}, her bob wet and pushed back, water beading along her shoulder. A thick white towel is wrapped from under her arms to mid-thigh and folded firmly across the front, one hand holding the tuck at her collarbone while the other wipes a clear streak through the steam on the glass. She stands before the mirror at an angle, her face turned to the lens and her reflection in the glass reduced to a fogged shape of one shoulder and her hair. Taken at eye height from the doorway, the picture runs from the top of her head down to her thighs. The basin runs warm water, a robe hangs on the hook behind her, and the tiled wall is lost in steam past her shoulder. No lettering appears anywhere in the frame. Warm bulb light over the basin, cold grey daylight through the high window, ${SEMI_TAIL}`,
    "description": "성인 L5 타월 컷. 거울이 있으면 앞가슴이 비치기 쉬워, 거울에는 어깨와 머리 형태만 흐릿하게 남는다고 범위를 제한했습니다. 손이 젖은 유리를 닦는 동작으로 시선을 얼굴 쪽에 붙입니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A04",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A04 · 소파 · 가터와 검정 스타킹",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "거실", "가터"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}. She wears a deep merlot satin bra covering her chest with fine straps over her shoulders and matching satin briefs, a black garter belt at her waist holding sheer black stockings, and one stocking rolled to her knee while she lifts her other foot to the cushion. She sits sideways on the wide grey sofa with both legs extending clearly over the seat and both feet inside the stockings, her back against the armrest and her chin lifted to the lens. Kneeling at cushion height, the picture holds her whole length, a wall print above her and the fallen skirt on the rug below. A glass of red wine stands on the floor, her blouse is draped over the lamp, and the room is otherwise dark. No lettering appears anywhere in the frame. Warm lamplight through the blouse, cold blue from the balcony door, ${SEMI_TAIL}`,
    "description": "성인 L4 가터 컷. 스타킹은 신는 중간 상태로 두고, 양말 한 쌍과 신발 상태를 함께 적어 짝짝이를 막았습니다. 앉은 자세에서 두 다리가 좌석 위로 이어지는 것을 명시해 허벅지 아래가 사라지지 않게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A05",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A05 · 침대에 엎드려 · 시트를 당긴 뒷모습",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "침실", "뒷모습"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}. She lies face down across the bed with her cheek turned on the pillow, the sheet pulled up over her hips and held at her lower back by one hand, her bare back and shoulders turned fully to the lens with her thighs pressed tight together and her knees held close together beneath the sheet. Her other arm is folded under the pillow and one foot lifts at the ankle. The camera is set back and slightly above her shoulder line for an upright frame from her crown to the backs of her knees, leaving the headboard at the top and the sheet's tail at the bottom. Morning light in narrow bands falls through the blind across her spine, her shirt is crumpled on the floor by the bed, and the room stays dim beyond her. No lettering appears anywhere in the frame. ${SEMI_TAIL}`,
    "description": "성인 L5 뒷모습 컷. 엎드린 구도는 다리 사이가 벌어지면 사고가 나므로 허벅지를 붙이고 무릎을 모은다고 두 번 적었습니다. 시트로 골반 앞을 덮고, 블라인드 빛줄기만 등 위에 떨어뜨립니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A06",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A06 · 샤워 뒤 · 남은 셔츠와 젖은 머리",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "욕실", "셔츠"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}, her bob dripping and a towel still wrapped around her hair. She wears only his white dress shirt, buttoned from the waist up but hanging open over a black lace bra covering her chest, the tails reaching her thighs, and her bare feet on the tile. She leans one hip against the vanity with one hand on the counter and the other bringing the shirt's cuff up to her nose, her eyes on the lens over the fabric. From chest height across the bathroom the frame closes above her head and below her thighs, a row of amber bottles and the mirror edge behind her. Steam still hangs under the ceiling and the shower door stands open. No lettering appears anywhere in the frame. Warm bulb light, cold tile bounce, ${SEMI_TAIL}`,
    "description": "성인 L4 셔츠 컷. 셔츠가 열려 있어도 안에 가슴을 덮는 레이스 브라가 있다는 문장을 같은 절에 넣었습니다. 소매 냄새를 맡는 손 하나로 시선을 얼굴에 고정하고, 배경은 김과 타일로 지웁니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A07",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A01 · 부두아르 · 버건디 실크와 로브",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "부두아르", "란제리"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is let down from its knot and spills over one shoulder. She wears a deep burgundy silk bra covering her chest and matching silk briefs, with a long ivory lace-trimmed robe fallen open off both shoulders and trailing on the chaise behind her. She sits sideways on the chaise with one knee drawn up and the other leg hanging so both bare feet rest on the rug, one hand lifting a locket from her collarbone, her chin turned toward the lens with a level, patient look. The camera holds her seated eye height a few paces back for an upright frame, the carved screen above her and the rug below her feet. A jewelled hairpin lies on the cushion, a folded letter on the floor, and the shutters are closed. No lettering appears anywhere in the frame. Warm lamplight through a lace shade, ${ROFAN_TAIL}`,
    "description": "성인 L4 부두아르 컷. 로브를 벗은 상태가 아니라 어깨에서 흘러내린 상태로 적고, 그 아래 브라가 가슴을 덮는다는 것을 함께 두었습니다. 케이오스에 걸터앉아 다리와 발이 이어지게 적었습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A08",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A02 · 사대주 침대 · 두른 시트와 등",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L5", "몰락 영지", "침실", "시트"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is down her back. A broad linen sheet is wound from her armpits to her ankles covering her chest and pinned with one hand at her collarbone, her bare shoulders and upper back turned three-quarters away from the lens, and she looks back over her near shoulder with both eyes visible. She stands beside the four-poster with her bare feet set together on the boards. The camera waits at her waist height a few steps off for an upright frame, the curtained canopy above her and the cold hearth below. A folded gown lies over the bed rail, a lone taper gutters on the table, and the room beyond her bed is in shadow. No lettering appears anywhere in the frame. Warm taper glow at her back, deep shadow in front, ${ROFAN_TAIL}`,
    "description": "성인 L5 시트 컷. 시트가 겨드랑이 아래에서 발목까지 감긴다고 길이를 명시해 하체 노출을 막았습니다. 어깨를 3/4 뒤로 돌리고 얼굴만 돌려 두 눈이 보이게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A09",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A03 · 욕조 · 김이 오른 물과 수건",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L5", "몰락 영지", "욕조", "수건"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is damp at the ends and a flush sits across her cheeks. She sits in a copper tub with the opaque water surface at her collarbone covering her chest and hiding everything below it, a folded linen cloth pressed to her chest by one hand, her other arm resting along the rim. Her knees show as soft shapes under the water and her bare toes curl over the far rim. The camera holds her eye height a pace from the tub for an upright frame, the steam and the high window at the top, the tub's foot and the wet floor at the bottom. A star-shaped earring sits on the stool beside her, her travelling coat is folded over a chair, and candles burn low on the ledge. No lettering appears anywhere in the frame. Warm lamplight on the steam, ${ROFAN_TAIL}`,
    "description": "성인 L5 욕조 컷. 물이 쇄골까지 차올라 그 아래가 전부 가려진다는 문장을 첫 절에 넣었습니다. 무릎은 수면 아래 형태로만 읽히게 하고, 발가락을 욕조 끝에 걸어 하체가 끊기지 않게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A10",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A04 · 서재 · 등 지퍼를 내리는 손",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "서재", "드레스"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her back is to the tall shelves. Her dark green gown hangs unzipped down her spine with the bodice loosened and a black satin band covering her bust beneath it, her shoulders bare above the fabric, one hand reaching back to draw the zipper lower and the other holding the front of the gown against her ribs. Her face is turned over her near shoulder to the lens, lips parted, both eyes visible. The view comes from a step behind her shoulder in portrait format, shelf tops above her head and the desk edge below. A ledger lies open, an inkpot is uncapped, and one candle has gone out. No lettering appears anywhere in the frame. Warm lamplight across her shoulder blades, deep shadow in the shelves, ${ROFAN_TAIL}`,
    "description": "성인 L4 지퍼 컷. 드레스가 등을 따라 열렸지만 앞은 새틴 밴드가 가슴을 덮는다고 한 절에 함께 적었습니다. 손이 지퍼를 내리는 동작 하나만 남기고 나머지 소품은 책상 위에 고정했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A11",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A05 · 알코브 창가 · 스타킹을 올리는",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "알코브", "스타킹"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is pinned up with two strands escaping. She wears a black satin corset covering her chest, with a short black petticoat, with one sheer black stocking drawn to her knee and the other rolled at her ankle as she lifts her foot onto the window bench. Both legs extend clearly below her hips and both feet stay inside the stockings, her weight on the other hip against the stone reveal. The camera sits low and a few paces back for an upright full-length frame, the alcove arch above her and the cold flagstones beneath her feet. Her riding boots stand together by the bench, a riding crop lies across them, and the garden beyond the glass is white with frost. No lettering appears anywhere in the frame. Cold daylight through the narrow alcove, warm ember light from the hearth opposite, ${ROFAN_TAIL}`,
    "description": "성인 L4 스타킹 컷. 한 쪽은 무릎까지, 다른 쪽은 발목에 걸린 상태로 적어 짝짝이 사고를 막았습니다. 코르셋이 가슴을 덮는다고 먼저 못 박고, 신발은 벤치 옆에 나란히 두었습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A12",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A06 · 발코니 밤 · 얇은 로브와 브라",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드용", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "발코니", "로브"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}. Her hair is loose and blowing across her cheek. She wears a plum silk bra covering her chest and matching briefs under a thin sheer robe that hangs open from her shoulders, the robe's sash still knotted at her waist and the fabric gathered in one hand at her hip. She leans her forearms on the stone balustrade with her weight forward and her chin lifted toward the lens, both eyes level and a tired smile at the corner of her mouth. The camera stands at her chest height on the balcony for an upright frame, the dark sky and the tower beyond at the top, the balustrade and her hands at the bottom. The garden below is in shadow, one lit window shows in the far wing, and a goblet stands on the rail. No lettering appears anywhere in the frame. Warm light from the window behind her, cold night air in front, ${ROFAN_TAIL}`,
    "description": "성인 L4 발코니 컷. 시스루 로브 아래에 브라와 브리프가 있다는 것을 먼저 적고, 로브는 어깨에서 열린 상태로만 두었습니다. 허리 끈을 잡은 손 하나로 시선을 고정합니다. 2:3 세로 1,005×1,490, 크롭 금지."
  }
];

// 포스타입 17+ — 「미드나잇 에디션」 4컷(반실사 2 · 실사 2). 2:3 세로 1024×1536.
const UPLOAD_POSTYPE_17_CARDS = [
  {
    "id": "UP-PS-T01",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 13 · 피팅룸 — 등 지퍼를 내리는 손",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "17+", "유혹구도", "피팅룸", "드레스"],
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The camera waits at her shoulder height inside a fitting room, close enough to frame her from the crown to the waist, with the curtain's hem and the carpet below and the rail above. A woman of about twenty-nine with a low chestnut chignon and three strands loose at her nape, warm brown eyes, clear skin with a satin highlight on one cheekbone, wearing a bias-cut midnight-blue satin gown that hangs open down her spine with an opaque camisole covering her front from throat to ribs. She reaches one hand back to work the zipper lower, her other arm folded across her front, her face turned over her near shoulder with both eyes on the lens and her lips parted. Three unselected dresses hang on the rail, a pair of heels stands toe-to-toe by the mirror, and the curtain glows from the shop light behind it. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
    "description": "포스타입 17+ 1컷. 드레스 등이 열려도 앞은 불투명 캐미솔이 덮는다고 한 절에 함께 적었습니다. 지퍼를 내리는 손 하나만 남겨 시선이 얼굴로 돌아오게 했고, 피팅룸 커튼을 밝게 날려 배경을 단순화했습니다."
  },
  {
    "id": "UP-PS-T02",
    "title": "[포스타입 · 실사 · LoRA 0.7] 17+ 14 · 비 오는 밤 편의점 — 젖은 흰 블라우스",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "17+", "유혹구도", "비", "편의점"],
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 50mm lens at f/1.8, natural skin texture with visible pores, fine film grain, no plastic smoothing. A neon strip above the convenience-store door and the cold white of the interior split the light across her, and the rain behind her is a wall of soft bokeh. The camera holds her chest height an arm's length away, framing her from the crown to the waist, with the door frame on the viewer's right. A woman of about thirty-one with dark hair tied back and soaked flat at the temples, brown eyes, clear skin with rain still shining on her jaw, wearing a white cotton blouse gone translucent where the rain has reached it, a plain skin-tone camisole underneath keeping the fabric decent, and a black skirt. She holds a paper bag against her ribs with both hands and looks past the lens down the street, shoulders drawn in. Wet asphalt mirrors the sign in long red streaks, a bicycle leans under the awning, and her reflection is only a bright smear in the puddle. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
    "description": "포스타입 17+ 2컷. 젖은 흰 블라우스가 비쳐 보이는 사고를 막으려고 같은 절에 눅눅한 캐미솔을 넣었습니다. 네온 한 줄과 비 보케로 배경을 지우면 세로 화면에서 얼굴만 남습니다."
  },
  {
    "id": "UP-PS-T03",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 15 · 아침 침실 — 오버사이즈 셔츠 한 장",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "17+", "유혹구도", "침실", "아침"],
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. Morning light comes in low through a slatted blind and lays thin bars across the floor and the bed, while the rest of the room stays in cool grey shade. The camera sits at knee height a few paces off for a full-length vertical frame, her crown near the top and her bare feet on the floorboards near the bottom. A woman of about twenty-seven with a short dark bob flattened on one side, grey eyes still puffy with sleep, clear skin, wearing a man's white cotton shirt to mid-thigh with the sleeves rolled and the front buttoned to the collar, and nothing on her feet. She stands at the window with one hand holding the blind aside and her weight on her back foot, looking out at the street a moment before she turns her face to the lens. A unmade bed fills the left of the frame, a glass of water stands on the sill, and a cardigan has slid to the floor. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
    "description": "포스타입 17+ 3컷. 셔츠를 목까지 채운 상태로 두어 앞가슴을 완전히 덮고, 길이를 허벅지 중간으로 못 박았습니다. 슬랫 블라인드의 빛줄기가 바닥과 침대에만 떨어지게 해 아침의 방향을 만듭니다."
  },
  {
    "id": "UP-PS-T04",
    "title": "[포스타입 · 실사 · LoRA 0.7] 17+ 16 · 호텔 바 — 등이 파인 블랙 드레스",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "17+", "유혹구도", "호텔", "바"],
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with an 85mm lens at f/2, natural skin texture with visible pores, fine film grain, warm tungsten balance, no plastic smoothing. Small brass pendants over the bar light the near side of her face while the bottles behind stay in shadow. The camera is set a pace away at her shoulder height, framing her from the crown to the waist, with the bar counter cutting the bottom of the frame. A woman of about thirty-three with black hair swept to one side, dark eyes, a warm undertone in her skin, wearing a black crepe gown with a deep cowl back and a high neck at the front, a single pearl drop at one ear, and both hands resting on the counter around a glass of soda water. She has turned her back to the bar to face the lens, her weight on one hip, her chin lowered and her smile slow and private. A napkin, a small dish of olives and her phone sit along the counter, and the mirror behind the bottles holds only the back of her head. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
    "description": "포스타입 17+ 4컷. 등이 깊게 파인 드레스로 수위를 내되 앞은 하이넥으로 막았습니다. 바 뒤 거울에는 머리 뒤통수만 비치게 적어 반사 사고를 막았고, 텅스텐 조명으로 피부를 따뜻하게 살립니다."
  }
];

// 포스타입 성인(19+) — 「미드나잇 에디션」 8컷(반실사 4 · 실사 4). 2:3 세로 1024×1536.
const UPLOAD_POSTYPE_ADULT_CARDS = [
  {
    "id": "UP-PS-A01",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 17 · 호텔 침대 — 블랙 레이스 세트",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "성인", "유혹구도", "L4", "호텔", "란제리"],
    "adult": true,
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. Two warm bedside lamps make the only light in the suite, one on each side of the bed, so her face is lit evenly and the far wall drops into brown shadow. The camera sits at mattress height on the near side for an upper-body vertical frame, her crown at the top and her hips at the bottom. A woman of about twenty-eight with long loose chocolate waves, warm brown eyes under a soft fringe, clear skin glowing faintly from the lamps, wearing a black lace bra covering her chest and matching lace briefs, a fine gold chain at her throat and nothing at her wrists. She lies back against the propped pillows with one arm above her head and the other resting across her stomach, her knees bent under the duvet, chin tipped down and her gaze coming up the lens. A lipstick-stained glass stands on the nightstand, her dress is folded over a chair, and the curtains are drawn against the night. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 1컷. L4 — 란제리가 가장 바깥 옷입니다. 침대 양옆 스탠드를 광원으로 써서 얼굴이 고르게 살고 벽은 갈색으로 떨어지게 했습니다. 이불을 무릎까지 올려 하체는 가립니다."
  },
  {
    "id": "UP-PS-A02",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 18 · 거품 욕조 — 젖은 팔과 김",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "성인", "유혹구도", "L5", "욕조", "김"],
    "adult": true,
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. Steam thickens the air and softens the tiled wall behind her into a pale grey field, with one warm bulb above the tub giving the only edge light. The camera holds her eye height a pace from the rim for an upper-body vertical frame, her crown near the top and the waterline near the bottom. A woman of about twenty-nine with wet hair twisted up and pinned, a few strands stuck to her neck, dark eyes half awake, clear skin flushed from the heat, resting in a deep tub of opaque milky water that sits at her collarbone and hides everything below it. Her shoulders and upper arms are above the surface, one arm draped along the rim and the other folding a corner of foam back toward herself, a folded towel resting behind her head against the rim. A candle stub, a bar of soap and a small glass of water wait on the ledge, and her clothes are folded on a stool out of focus. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 2컷. L5 — 불투명한 우유빛 물이 쇄골까지 차올라 그 아래가 전부 가려진다고 첫 절에 못 박았습니다. 어깨와 팔만 남기고 김으로 배경을 지워 세로 화면을 단순하게 유지합니다."
  },
  {
    "id": "UP-PS-A03",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 19 · 스튜디오 — 시트를 두르고 무릎 세워",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "성인", "유혹구도", "L5", "스튜디오", "시트"],
    "adult": true,
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A single large softbox from the viewer's left wraps her in cream light while the seamless paper behind her falls to a warm grey, with a thin white fill under her chin. The camera is placed at her seated eye height two paces back for a full-length vertical frame, her crown at the top and both bare feet near the bottom. A woman of about thirty with a sleek black bob and a sharp fringe, dark almond eyes, clear skin with a satin finish, sits on a low apple box with both knees pulled high in front of her so her thighs cover her bust, a white studio sheet wrapped around her back and hips and gathered in her fists at her knees. Her shoulders are bare and her head is tilted against one knee with her gaze flat on the lens. A pair of heels stands beside the box, a fan lies open on the floor, and a light stand shows at the very edge of the frame. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 3컷. L5 — 무릎을 높이 세워 허벅지가 가슴을 덮는다는 것까지 적었습니다(단순히 무릎을 세우는 것만으로는 가려지지 않습니다). 시트를 무릎에서 움켜쥐게 해 손의 역할을 하나로 고정했습니다."
  },
  {
    "id": "UP-PS-A04",
    "title": "[포스타입 · 실사 · LoRA 0.7] 성인 20 · 침실 창가 — 남자 셔츠와 아침",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "성인", "유혹구도", "L4", "침실", "셔츠"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/2, natural skin texture with visible pores, fine baby hairs, no plastic smoothing. Low morning sun through a thin curtain lays a warm stripe across her collarbone while the rest of the bedroom stays in blue shade. The camera sits at her chest height a pace away for an upper-body vertical frame, the curtain edge on the viewer's right and her hip at the bottom. A woman of about thirty-two with tousled honey-brown hair, freckles across her nose, hazel eyes still soft with sleep, stands at the window holding the curtain back with one hand. She wears an oversized pale blue cotton shirt unbuttoned down the front over a black lace bra covering her chest, the tails falling over her thighs, and nothing else. Her bare shoulder shows where the collar has slipped, and a fine chain rests on her collarbone. A rumpled bed shows behind her, a man's watch on the sill, and a coffee cup going cold on the dresser. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 4컷. L4 — 열린 셔츠 안에 가슴을 덮는 레이스 브라를 같은 절에 적었습니다. 아침 저각광 한 줄과 파란 그늘의 대비로 피부결이 살아나고, 시계와 식은 커피로 전날 밤을 암시합니다."
  },
  {
    "id": "UP-PS-A05",
    "title": "[포스타입 · 실사 · LoRA 0.7] 성인 21 · 호텔 욕실 — 타월 하나와 젖은 등",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "성인", "유혹구도", "L5", "욕실", "타월"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 50mm lens at f/2, natural skin texture with visible pores, water droplets caught sharp, warm tungsten balance. A warm bulb over the mirror lights her from the front and the frosted window behind her gives a cold rim along her shoulder. The camera is set at her chest height two paces off for an upper-body vertical frame, her crown at the top and the towel's hem at the bottom. A woman of about twenty-eight with wet hair slicked back and water running down her neck, dark eyes, clear skin with a flushed chest and shoulders, stands turned three-quarters away from the lens with her face brought back over her shoulder, both eyes visible. A thick white bath towel is wrapped from under her arms to mid-thigh and tucked firmly at the front, one hand holding the tuck at her collarbone and the other braced on the marble vanity. A folded robe hangs behind her, her ring sits by the basin, and the mirror is fogged to a single bright smear. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 5컷. L5 — 타월이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 단단히 여며진다고 적었습니다. 김 서린 거울은 밝은 얼룩 하나로만 남겨 등이 반사되지 않게 했습니다."
  },
  {
    "id": "UP-PS-A06",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 22 · 소파 — 가터와 검정 스타킹",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "반실사", "성인", "유혹구도", "L4", "거실", "가터"],
    "adult": true,
    "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. One floor lamp behind the sofa throws a warm pool over the cushions and leaves the rest of the living room in soft charcoal shadow. The camera kneels at cushion height two paces away for a full-length vertical frame, her crown at the top and both feet near the bottom. A woman of about twenty-seven with a long auburn ponytail over one shoulder, green eyes, clear skin with a warm sheen, sits sideways on a deep teal velvet sofa with both legs laid along the seat and both feet inside sheer black stockings. She wears a champagne silk camisole covering her chest with fine straps, matching silk shorts, and a black garter belt holding the stockings, one strap unfastened and hanging loose. One hand rests on the garter clip at her thigh and the other holds a book against her stomach, her chin lifted and her gaze level on the lens. A glass of wine sits on the floor, a blanket has slipped to the rug, and a record sleeve lies face down on the armrest. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 6컷. L4 — 캐미솔과 쇼츠, 가터가 가장 바깥 옷입니다. 가터 끈 하나를 푼 상태로 두어 시선이 다리로만 흐르게 했고, 소파에 눕힌 두 다리와 두 발을 함께 적어 하체 결손을 막았습니다."
  },
  {
    "id": "UP-PS-A07",
    "title": "[포스타입 · 실사 · LoRA 0.7] 성인 23 · 루프탑 수영장 — 물가에 앉아",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "성인", "유혹구도", "L4", "루프탑", "수영장"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/4, natural skin texture with visible pores, fine grain, warm evening balance. The last sun sits low behind the skyline and puts a bright rim along her shoulder while the water throws moving highlights up onto her legs. The camera stands at her seated height two paces off for a full-length vertical frame, her crown at the top and both feet in the water near the bottom. A woman of about thirty-one with wet hair pushed back and shoulders freckled from the sun, brown eyes, clear skin, sits on the tiled edge of a rooftop pool with both legs hanging into the water and both feet just below the surface, her weight on one hand behind her hip. She wears an opaque black one-piece swimsuit with a high neck covering her chest and a scooped back, a thin gold anklet, and a hotel key card beside her on the tile. City towers recede behind her, a rolled towel and a pair of sandals wait by the ladder, and the pool's overflow channel runs a bright line away from her hip. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 7컷. L4 — 불투명 원피스 수영복으로 가슴과 골반을 모두 덮었습니다. 해질녘 역광으로 어깨 테두리를 세우고, 물반사광을 다리에 올려 여름 밤의 공기를 만듭니다."
  },
  {
    "id": "UP-PS-A08",
    "title": "[포스타입 · 실사 · LoRA 0.7] 성인 24 · 침대 위 시트 — 등을 보인 채",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "포스타입", "실사", "성인", "유혹구도", "L5", "침실", "뒷모습"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame camera with an 85mm lens at f/2.2, natural skin texture with visible pores, fine grain, cool daylight balance. Grey light from a curtained window wraps her back and the far side of the bed falls into soft shadow. The camera is set above her shoulder line and slightly behind for an upper-body vertical frame, her crown at the top and the sheet at her waist near the bottom. A woman of about twenty-nine with dark hair loose over one shoulder blade, clear skin with a faint tan line across her back, lies on her front across the bed with her cheek turned on the pillow and her arms folded under it. A white sheet is drawn up over her hips and held at her lower back with one hand, so her back and shoulders are turned fully to the lens, and her thighs stay pressed tight together beneath the sheet. A cup of tea and her phone sit on the nightstand, a dress hangs on the wardrobe door, and the light through the glass stays flat and quiet. No lettering appears anywhere in the frame.",
    "description": "포스타입 성인 8컷. L5 — 시트를 골반 위로 당겨 앞은 보이지 않게 하고, 엎드린 자세에서 허벅지를 붙이고 무릎을 모은다고 적었습니다. 흐린 창빛으로 등 피부결만 살리는 조용한 컷입니다."
  }
];

// X 업로드 17+ — 8컷(반실사 4 · 실사 4). 2:3 세로 1024×1536.
// X 합의선(매뉴얼 v3 §2-4): 은근한 상황·앞모습 물리 가림·뒷모습 전체 노출·역바니걸까지. 유두·성기 직접 노출 없음.
const UPLOAD_X_17_CARDS = [
  {
    "id": "UP-X-T01",
    "title": "[X · 반실사 · LoRA 1.3] 17+ T01 · 스튜디오 폴 — 백리스 톱과 등을 보인 채",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "17+", "유혹구도", "스튜디오", "폴", "뒷모습"],
    "body": "Semi-realistic anime fashion editorial with fine skin texture, soft grain and a hard key light from the top left of the set. A black studio backdrop and one bare bulb strip make the whole room, and the floor is scuffed grey concrete. Shot tall from a low tripod three paces out, the picture runs from the top of her bun to the soles of her feet, scuffed concrete filling the lower edge. A woman near twenty-eight with a tight black bun and a few wet strands at her temple, sharp grey eyes, clear skin, one thin silver cuff at her wrist, turns her back to the lens and reaches one hand high up the steel pole, her hips shifted and her head turned so only a sliver of her cheek shows. She wears a black knitted backless top whose front panel covers her chest completely, high-waisted black trousers, and nothing on her feet. A folded towel and a water bottle sit at the base of the pole, and the backdrop swallows everything past her. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 1컷. 백리스 톱은 등만 열고 앞판이 가슴을 덮는다고 명시해 노출이 앞으로 번지지 않게 했습니다. 폴을 잡은 팔과 돌린 얼굴로 등선과 옆얼굴만 남깁니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
  },
  {
    "id": "UP-X-T02",
    "title": "[X · 반실사 · LoRA 1.3] 17+ T02 · 호텔 침대 — 시트를 가슴 앞에 두르고",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "17+", "유혹구도", "호텔", "시트", "아침"],
    "body": "Semi-realistic anime fashion editorial with fine skin texture, gentle grain and a low warm lamp behind the pillows. The room beyond the bed holds a cold blue tone from the curtain gap, so the frame reads warm at the centre and cool at the corners. A tight vertical crop taken a step from the mattress sits between her crown and her hips, the headboard behind her. A woman of about twenty-six with long copper waves mussed over one shoulder, amber eyes, clear skin with a faint flush along her cheek, sits up against the headboard with her knees drawn together under the bedding. A thick white sheet is wound from her armpits to her hips and held closed by both forearms crossed over her front, her chin resting on one wrist and her eyes lifting to the lens. A phone and a room card lie on the far pillow, a blouse has dropped to the carpet, and the ceiling fan blurs at the top of the frame. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 2컷. 시트를 겨드랑이 아래에서 골반까지 감고 두 팔로 앞을 여민 상태를 한 문장에 고정했습니다. 따뜻한 램프와 차가운 커튼 빛을 좌우로 나눠 침대 위의 공기를 만듭니다."
  },
  {
    "id": "UP-X-T03",
    "title": "[X · 반실사 · LoRA 1.3] 17+ T03 · 유리 샤워 부스 — 김 뒤의 실루엣",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "17+", "유혹구도", "욕실", "샤워", "실루엣"],
    "body": "Semi-realistic anime fashion editorial with fine skin texture, a soft bloom through fogged glass and cool grey shadows everywhere else. A small window high on the wall gives flat daylight, and the steam turns the glass into a pale screen with a warm bulb glowing behind her. Held at shoulder level from the doorway, the frame is cut off under her collarbone and below her waist, the shower frame crossing the viewer's left. A woman near thirty with wet hair smoothed back, features softened by the glass, stands behind the fogged panel with one palm flat on it at her shoulder height. Only her shoulders, the line of her back and the shape of one hip read through the steam; below her waist the glass turns solid white. A second towel hangs over the rail, a razor sits on the ledge, and water beads run down the outside of the pane. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 3컷. 김 서린 유리 뒤 실루엣만 남기는 구도라 몸의 윤곽도 허리 아래에서는 완전히 흰색으로 지워진다고 적었습니다. 손바닥 하나를 유리에 붙여 사람이 있다는 신호만 남깁니다."
  },
  {
    "id": "UP-X-T04",
    "title": "[X · 반실사 · LoRA 1.3] 17+ T04 · 옥상 난간 — 시스루 블라우스와 브라",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "17+", "유혹구도", "옥상", "야경", "시스루"],
    "body": "Semi-realistic anime fashion editorial with fine skin texture, grainy night tones and the city behind her melted into coloured bokeh. Red aircraft lights blink on a distant tower while a cold white floodlight from the stairwell rim her from the left. A low, back-set camera three paces out keeps her whole body inside the tall picture, heels planted on the gravel at the lower edge. A woman close to twenty-seven with a black hime cut and blunt fringe, icy blue eyes, clear skin, one angular silver ear cuff, leans back against the rooftop rail with both hands gripping it behind her, one leg crossed over the other. She wears a sheer ivory blouse with the sleeves pushed to her elbows over a black lace bra covering her chest, a short black skirt, and strappy heels. Wind lifts the blouse away from her body. A drying rack and a water tank sit at the far corner of the roof. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 4컷. 시스루 블라우스는 안에 가슴을 덮는 레이스 브라가 있다는 것을 같은 절에 적어 비침이 노출로 이어지지 않게 했습니다. 로우앵글로 다리와 난간의 원근을 살립니다."
  },
  {
    "id": "UP-X-T05",
    "title": "[X · 실사 · LoRA 0.7] 17+ T05 · 호텔 복도 — 목욕 가운과 맨발",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "17+", "유혹구도", "호텔", "복도", "가운"],
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 35mm lens at f/2, natural skin texture with visible pores, fine grain, cool corridor balance. A row of ceiling downlights lays pools of warm light down the carpet while the far end of the hall goes dark, and one wall sconce catches the side of her face. Held at waist level from several paces down the hall, the frame takes in everything from her crown to her bare feet on the patterned carpet. A woman around thirty with damp dark hair combed back and no makeup, dark eyes, clear skin with a flush at the cheeks, walks toward the lens holding a white hotel robe closed at the waist with one hand and a key card in the other. The robe is thick terry cloth tied firmly at the waist and it covers her from throat to knees. Her slippers are carried in one hand and her bare feet press into the patterned carpet, the hem swinging at her shins. Room service trays sit outside two doors and a lift indicator glows at the far end. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 5컷. 목욕 가운을 허리에서 단단히 묶어 목에서 무릎까지 덮는다고 적어 노출을 막고, 맨발과 슬리퍼를 든 손으로 '방금 나왔다'는 상황만 남겼습니다. 복도 조명을 등간격으로 떨어뜨려 원근을 만듭니다."
  },
  {
    "id": "UP-X-T06",
    "title": "[X · 실사 · LoRA 0.7] 17+ T06 · 폭우 정류장 — 흰 티셔츠",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "17+", "유혹구도", "비", "정류장", "티셔츠"],
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/1.8, natural skin texture with visible pores, rain drops sharp in the foreground, no plastic smoothing. A bus shelter panel behind her burns cold white and the street lamps beyond dissolve into orange bloom, so her face is lit from the back and filled by a soft bounce off the wet pavement. Framed close and upright from the crown of her head to her waist, the shelter rail cutting the bottom of the picture. A woman of twenty-nine with dark hair plastered to her forehead by rain, brown eyes, clear skin streaming with water, wears a white cotton t-shirt soaked through with a plain skin-tone sports bra underneath keeping it decent, a denim jacket hanging from one shoulder, and a phone in her hand. She laughs at something off camera with her chin tucked, water flicking from her fringe. Buses blur past behind her, the timetable board is unreadable through the rain, and her reflection breaks apart in the puddles. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 6컷. 젖은 흰 티셔츠에 불투명 스포츠 브라를 한 겹 적어 비침을 처리했습니다. 등 뒤에서 오는 셸터 빛과 젖은 노면 반사로 얼굴을 채우고, 앞쪽 빗방울을 살려 장면을 만듭니다."
  },
  {
    "id": "UP-X-T07",
    "title": "[X · 실사 · LoRA 0.7] 17+ T07 · 피팅룸 거울 — 옷을 걸친 채 셀카",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "17+", "유혹구도", "피팅룸", "셀카", "거울"],
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 28mm lens at f/2.8, natural skin texture with visible pores, slight edge softness, no plastic smoothing. Fluorescent tubes in the fitting room ceiling flatten the light and a black curtain behind the mirror keeps the frame tight and dark. The phone's lens points up into the mirror and stops at her crown above and her waist below, its dark edge covering the lower half of her face. A woman of twenty-seven with a long dark ponytail over one shoulder, dark eyes visible above the phone, clear skin, stands square to the mirror in an unbuttoned white shirt over a black bra that covers her chest and dark jeans, one thumb resting on the shutter. Two dresses hang on the hook behind her, three hangers lie stacked on the bench, and the mirror shows only her and the curtain. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 7컷. 피팅룸 셀카 문법으로 폰 뒷면이 얼굴 절반을 가리게 했습니다. 셔츠는 단추를 푼 채 어깨에 남아 있고 안에는 가슴을 덮는 브라가 있다는 문장을 넣었습니다. 형광등의 평평한 빛을 그대로 살립니다."
  },
  {
    "id": "UP-X-T08",
    "title": "[X · 실사 · LoRA 0.7] 17+ T08 · 호텔 수영장 가장자리 — 물에서 올라와",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "17+", "유혹구도", "수영장", "비키니", "여름"],
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 70mm lens at f/4, natural skin texture with visible pores, water beads sharp, fine grain, bright midday balance. Hard sun from above puts a small shadow under her chin and the pool turns the light into moving bands on the tiles behind her. From just above the waterline the vertical picture carries her from hairline to the feet still hanging in the pool. A woman of thirty-one with wet hair slicked back, sun freckles across her shoulders, brown eyes, climbs out of the pool with both hands on the coping and one knee on the tile. She wears an opaque black bikini whose top covers her chest completely and a high waist bottom, with a thin gold chain at her ankle. Water sheets off her arms, a rolled towel and sunglasses wait on a lounger, and the pool ladder gleams at the edge of the frame. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 17+ 8컷. 비키니는 위아래 모두 불투명하고 가슴을 완전히 덮는다고 적었습니다. 물에서 올라오는 동작은 두 손과 한 무릎의 위치를 지정해야 팔이 꼬이지 않습니다. 한낮 직사광과 물반사로 몸의 윤곽을 세웁니다."
  }
];

// X 업로드 성인(19+) — 12컷(반실사 5 · 실사 5 · 로판 2). 2:3 세로 1024×1536.
// X 정책상 유두·성기의 직접 노출은 쓰지 않고, 란제리·시트·수건·각도로 수위를 낸다.
const UPLOAD_X_ADULT_CARDS = [
  {
    "id": "UP-X-A01",
    "title": "[X · 반실사 · LoRA 1.3] 성인 A01 · 침대 위 — 블랙 레이스 세트",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "성인", "유혹구도", "L4", "침실", "란제리"],
    "adult": true,
    "body": "Semi-realistic anime fashion editorial with fine skin texture, soft grain and a single warm lamp making a pool on the pillows. The rest of the bedroom sits in brown shadow, and a thin strip of hallway light crosses the far wall. The picture starts at her crown and ends at her hips, taken from just over her shoulder with the lamp at the top edge. A woman of twenty-six with long platinum hair spread across the sheet, pale grey eyes, clear luminous skin, a fine silver chain at her collarbone, lies back with one arm bent above her head. She wears a black lace bra covering her chest and matching lace briefs, one strap eased down to her upper arm, and her knees are bent under a thin duvet. Her chin turns toward the lamp and her gaze slides back to the lens with a lazy smile. A lipstick tube and a phone sit on the nightstand, and her dress lies across a chair. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 1컷. L4 란제리 컷입니다. 어깨끈 하나만 내리고 나머지는 그대로 두어 시선이 얼굴과 쇄골로 돌아오게 했습니다. 이불을 무릎까지 올려 하체 노출은 없습니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
  },
  {
    "id": "UP-X-A02",
    "title": "[X · 반실사 · LoRA 1.3] 성인 A02 · 창가 — 시트를 두르고 서서",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "성인", "유혹구도", "L5", "호텔", "시트"],
    "adult": true,
    "body": "Semi-realistic anime fashion editorial with fine skin texture, grainy late-afternoon light and cool shadows across the carpet. Sun comes through a tall window on her left and throws the window's mullions across the wall behind her. A tall crop from the top of her head down to the carpet under her heels, shot from four paces at hip height. A woman of twenty-nine with a long dark braid over one shoulder, amber eyes, clear skin warm from the sun, stands at the window with one hand holding the curtain aside. A white hotel sheet is wrapped from her armpits to her ankles, covering her chest and held closed by one forearm pressed across the front at her collarbone, her shoulders bare above the fabric, her weight on her back foot. A suitcase lies open on the luggage rack, heels are kicked off by the bed, and the city outside is a pale blur. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 2컷. L5 — 시트가 겨드랑이 아래에서 발목까지 감기고 앞에서 팔로 여며진다고 적었습니다. 창틀 그림자를 벽에 크게 떨어뜨려 인물과 배경을 분리합니다."
  },
  {
    "id": "UP-X-A03",
    "title": "[X · 반실사 · LoRA 1.3] 성인 A03 · 의자 — 가터벨트와 스타킹",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "성인", "유혹구도", "L4", "부두아르", "가터"],
    "adult": true,
    "body": "Semi-realistic anime fashion editorial with fine skin texture, deep grain and two candles burning on the dressing table. The room behind her keeps a magenta-dark tone and a mirror catches only the back of the chair. The whole seated figure fits the narrow picture, from her crown to the stockinged toes on the stool. A woman near thirty with a sleek black bob and a crimson ribbon at her throat, dark fox eyes, clear skin, sits on a velvet vanity chair with both legs crossed at the knee and both feet resting on a low stool. She wears a burgundy satin bra covering her chest, matching satin briefs, and a black garter belt holding sheer black stockings, one strap unfastened and hanging down her thigh. Her hands work the loose strap and her eyes stay on the lens. A pearl necklace lies across the table, gloves have dropped to the floor, and the window is shut. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 3컷. L4 — 브라·브리프·가터가 가장 바깥 옷입니다. 끈 하나를 푼 상태로 두고 다리를 꼰 자세를 쓰면 가터가 자연스럽게 보입니다. 거울에는 의자 등만 비치게 적어 반사를 막았습니다."
  },
  {
    "id": "UP-X-A04",
    "title": "[X · 반실사 · LoRA 1.3] 성인 A04 · 욕실 — 타월과 김, 젖은 어깨",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "성인", "유혹구도", "L5", "욕실", "타월"],
    "adult": true,
    "body": "Semi-realistic anime fashion editorial with fine skin texture, a hazy bloom from the steam and one cool window high above the tub. The wall tiles fade into white steam past her shoulder and the wet floor reflects the window as a bright slab. Close in at chin level, the picture runs from her crown to the edge of the towel and no lower. A woman of twenty-six with silver-grey hair pinned up and damp at the nape, violet eyes, clear skin pink from the heat, stands at the basin with her weight on one hip. The towel runs from beneath her arms to mid-thigh, its edge folded over and covering her chest, held by one hand while the other wipes a circle in the fogged mirror. Her shoulders and collarbone stay bare above the towel. A brush and a jar sit on the ledge, and a robe hangs out of focus behind her. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 4컷. L5 — 수건이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 여며진다고 못 박았습니다. 김으로 벽을 지우고 젖은 바닥 반사 한 줄만 남겨 욕실의 공기를 만듭니다."
  },
  {
    "id": "UP-X-A05",
    "title": "[X · 반실사 · LoRA 1.3] 성인 A05 · 엎드린 등 — 시트를 허리에",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "반실사", "성인", "유혹구도", "L5", "침실", "뒷모습"],
    "adult": true,
    "body": "Semi-realistic anime fashion editorial with fine skin texture, cool morning grain and the bed linen the only bright thing in the room. Grey light through half-open blinds draws a few thin lines down her spine and leaves the corners deep. The view looks down her back from above her shoulder blades and ends at the sheet across her hips. A woman of twenty-eight with short ash-blonde hair mussed against the pillow, grey eyes turned back over her shoulder, clear skin with faint freckles across her back, lies face down with her arms folded beneath the pillow. A white sheet is pulled over her hips and held at the small of her back with one hand, so her bare back and shoulders face the lens and her thighs stay pressed tight together beneath the sheet. A book lies open on the floor, a mug sits on the nightstand, and the room beyond the bed is soft grey. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 5컷. L5 — 시트를 허리에 당기고 허벅지를 붙여 엎드린 자세를 고정했습니다. 블라인드 빛줄기를 척추에만 떨어뜨려 등 피부결을 살리고, 방은 회색으로 비워 둡니다."
  },
  {
    "id": "UP-X-A06",
    "title": "[X · 실사 · LoRA 0.7] 성인 A06 · 호텔 침대 — 남자 셔츠와 검정 브라",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "성인", "유혹구도", "L4", "호텔", "셔츠"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/2, natural skin texture with visible pores, fine grain, warm tungsten balance. One bedside lamp lights her from the side and the television off-screen throws a faint blue flicker across the sheet. A mattress-level crop in portrait format, from the top of her hair to the duvet at her waist. A woman of thirty-one with long dark waves pushed back from her face, brown eyes, clear skin with a slept-in flush, sits up against the headboard with one knee up under the duvet. She wears a man's white dress shirt open down the front over a black lace bra covering her chest, the sleeves rolled to her elbows, and a thin gold necklace. One hand holds the shirt closed at her ribs and the other turns a phone face down on the sheet. A glass of water, a watch and a crumpled tie sit on the nightstand. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 6컷. L4 — 열린 셔츠 안에 가슴을 덮는 레이스 브라를 같은 절에 적었습니다. 침대 옆 램프 하나와 TV의 푸른 반짝임으로 실내를 나눠 어두운 호텔 방의 질감을 만듭니다."
  },
  {
    "id": "UP-X-A07",
    "title": "[X · 실사 · LoRA 0.7] 성인 A07 · 샤워 뒤 — 타월 하나, 젖은 머리",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "성인", "유혹구도", "L5", "욕실", "타월"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame body with an 85mm lens at f/2, natural skin texture with visible pores, water still beaded on her shoulders, soft grain. A diffused ceiling light spreads evenly over the small bathroom and the frosted glass door behind her glows a warm white. The vertical picture holds her from hairline to the towel's hem, taken from a step away across the mat. A woman of twenty-nine with wet hair twisted into a knot with the ends dripping down her neck, dark eyes, clear skin flushed across the chest, faces the lens with her weight on one foot. The bath towel sits under her arms and reaches mid-thigh, folded shut and covering her chest, one hand pressing it at her collarbone and the other holding a smaller towel against her hair. Her shoulders are bare above the fabric. A shower cap, a bottle and a folded mat wait behind her. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 7컷. L5 — 수건의 위아래 범위와 앞 여밈을 한 문장으로 고정했습니다. 젖은 머리끝과 어깨의 물방울을 살려 샤워 직후의 시간을 만들고, 흐린 유리문 빛으로 배경을 지웁니다."
  },
  {
    "id": "UP-X-A08",
    "title": "[X · 실사 · LoRA 0.7] 성인 A08 · 소파 — 란제리와 커피",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "성인", "유혹구도", "L4", "거실", "란제리"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 35mm lens at f/2.8, natural skin texture with visible pores, warm morning grain, no plastic smoothing. Sun through a linen curtain floods the living room from the left and the shadows of the fabric fall across the sofa and her legs. From knee height three paces off, the picture takes in her crown at the upper edge and both feet on the rug below. A woman of thirty-two with short honey waves and a bare face, grey-green eyes, clear skin, sits back on a worn cream sofa with both legs folded to one side and both feet tucked under her. She wears a pale pink lace camisole covering her chest with thin straps, matching lace briefs, and an oversized cardigan hanging open off her shoulders. One hand wraps a mug on her knee and the other rests behind her neck. A newspaper and a plate with crumbs sit on the floor, and a cat sleeps on the chair beyond. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 8컷. L4 — 캐미솔과 브리프가 가장 바깥 옷이고 가디건은 어깨에만 걸쳤습니다. 커튼 그림자를 소파와 다리에 걸쳐 놓아 낮의 실내를 만들고, 고양이와 신문으로 생활감을 더합니다."
  },
  {
    "id": "UP-X-A09",
    "title": "[X · 실사 · LoRA 0.7] 성인 A09 · 시트 — 등을 보이고 눕다",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "성인", "유혹구도", "L5", "침실", "뒷모습"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 50mm lens at f/2.2, natural skin texture with visible pores, soft grey grain. Late light through a window behind the bed fills the room with a flat silver tone and puts a small bright edge along her shoulder. Shot from above and behind at a slant, the picture stops at her crown and at the sheet over her hips. A woman of twenty-eight with long strawberry-blonde hair spread across the pillow, her face turned away with one cheek in shadow, clear skin with a faint mark from the sheet on her back, lies on her side with her back to the lens and one arm tucked under the pillow. The sheet is drawn up over her hips and one shoulder so her back and shoulder blades face the camera, and her knees stay together under it. A phone glows face down, a glass of water sits by the bed, and the curtain sways slightly. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 9컷. L5 — 시트를 골반과 한쪽 어깨까지 올려 등만 보이게 했고, 무릎을 모은 상태를 명시했습니다. 창빛을 등 뒤에서 받아 어깨선에 얇은 하이라이트만 남깁니다."
  },
  {
    "id": "UP-X-A10",
    "title": "[X · 실사 · LoRA 0.7] 성인 A10 · 거울 앞 — 브라와 셔츠, 얼굴만 비치게",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "실사", "성인", "유혹구도", "L4", "거실", "거울"],
    "adult": true,
    "body": "Photorealistic editorial photograph, shot on a full-frame body with a 35mm lens at f/2.5, natural skin texture with visible pores, warm afternoon grain. A tall window behind the camera fills the room with soft daylight and the mirror throws a second, weaker light back onto her shoulder. A three-quarter view into the glass, cropped between her crown and her waist. A woman of thirty with a dark bob tucked behind both ears, dark eyes meeting her own reflection, clear skin, stands with her back three-quarters to the lens. A black lace bra covering her chest sits beneath an unbuttoned white shirt that hangs from both shoulders, the cuffs loose at her wrists. One hand lifts her hair off her neck and the other rests at her hip. The mirror shows only her face and one shoulder, the rest of the glass reflecting a bare wall. A chair with a dress over it stands to the side. Her proportions are 7.5 heads tall with a natural head size. No lettering appears anywhere in the frame.",
    "description": "X 성인 10컷. L4 — 거울 구도라 반사 범위를 얼굴과 한쪽 어깨로 제한하고 나머지 유리에는 빈 벽만 비친다고 적었습니다. 머리를 들어 올린 손 하나로 목선과 쇄골을 살립니다."
  },
  {
    "id": "UP-X-A11",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 성인 A11 · 부두아르 — 실크 브라와 얇은 로브",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "로판웹툰체", "성인", "유혹구도", "L4", "로판", "부두아르"],
    "adult": true,
    "body": `${ROFAN_HEAD}${X_NOBLE_DNA}. She sits at a dressing table before a tall mirror with her back three-quarters turned, her long ash-silver hair gathered over one shoulder, wearing a black silk bra covering her chest and matching silk briefs under a thin cream robe that has slid off both shoulders and pools at her elbows. One hand lifts a silver hairpin, the other keeps the robe from dropping past her hip. In the glass only her face and the crown of one shoulder appear, the rest of it catching a dark room. Taken at seated eye height from the side, the picture stops at her crown and at her waist, the candles and the velvet drape filling the edges. A perfume bottle and a fan lie open on the table, and the bed behind her is turned down. No lettering appears anywhere in the frame. Warm candle flame on the near side, deep shadow beyond, ${ROFAN_TAIL}`,
    "description": "X 성인 11컷. L4 — 실크 브라와 브리프가 가장 바깥 옷이고 로브는 어깨에서 흘러내린 상태로만 두었습니다. 거울에는 얼굴과 어깨 위만 비치게 제한하고, 촛불을 한쪽에만 두어 등선을 살립니다."
  },
  {
    "id": "UP-X-A12",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 성인 A12 · 커튼 뒤 — 시트를 두르고 돌아보기",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드용", "X", "로판웹툰체", "성인", "유혹구도", "L5", "로판", "커튼"],
    "adult": true,
    "body": `${ROFAN_HEAD}${X_NOBLE_DNA}. She stands half behind a heavy crimson curtain with one hand holding it aside, her body three-quarters turned away and her head brought back over her near shoulder so both eyes find the lens. A broad ivory sheet runs from beneath her arms down to her ankles, covering her chest and pinned at her collarbone by her forearm, her shoulders and upper back bare above the fabric, her bare feet set together on the cold stone. A low camera a few paces off holds her full height in the tall frame, the curtain rail at the top and the stone floor at the bottom. A guttering branch of candles stands on the chest by the window and the bed is still made behind the curtain. No lettering appears anywhere in the frame. Warm candle glow on her back, blue night pressing in from the shuttered glass, ${ROFAN_TAIL}`,
    "description": "X 성인 12컷. L5 — 시트가 겨드랑이 아래에서 발목까지 감기고 팔로 앞을 여민다고 적었습니다. 커튼을 반쯤 몸에 걸쳐 천의 결만 보이게 하고, 로우앵글로 커튼 레일까지 살려 세로 길이를 냅니다."
  }
];


const UPLOAD_PROMPT_CATALOG = {
  "postype": [
    {
      "id": "UP-PS00",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 00 · 맛보기 — 카페 창가 유리잔 (무료 구간)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령",
        "맛보기"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and soft film grain. A three-quarter portrait from across a cafe table at eye height, the lens just above the brim of a glass. A woman in her late 20s with a loose dark-chocolate low bun and a few escaping strands at her temple, warm brown eyes, clear matte skin with a satin highlight along her cheekbone and no shine on her nose, a small silver stud in one ear, wearing an ivory linen shirt buttoned to the collar with the sleeves rolled to the elbow. She sits turned slightly toward the window with both hands wrapped around a tall glass of iced water with a lemon slice, condensation beading on the glass. Midday sun through the window throws rippling caustic light across her cheek and the tabletop, cool slate shadows on the far side of her face, warm bounce from a cream wall behind the camera, the white tiled cafe wall soft behind her. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "잔을 iced americano로, 창가를 brick-wall cafe로 바꾸면 같은 빛으로 다른 컷이 나옵니다. 이 한 장이 마음에 든다면, 12컷은 같은 문법으로 장소와 빛만 바꾼 것입니다."
    },
    {
      "id": "UP-PS01",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 01 · 카메라 가게 — 뷰파인더에 눈을 대고",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A waist-up view inside a secondhand camera shop, the lens level with her chest across a glass display case. A woman in her late 20s with a short dark-chestnut bob tucked behind one ear, side-swept bangs, warm hazel eyes, clear matte skin with a satin highlight and no shine on her nose, a slim build, wearing a cream fine-gauge cardigan buttoned to the neck over a white cotton high-neck top and high-waisted straight indigo jeans. She brings a small silver rangefinder camera up to her eye and frames the shopfront through it, her right index finger resting on the shutter and her left hand cradling the base plate, a worn leather strap looped twice around her wrist. Rows of old cameras sit on dark felt behind the glass and a drawer of lenses stands open at her elbow, her lashes low over the viewfinder. Soft daylight bends through the shop glass and across the metal bodies. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "카메라를 얼굴 앞에 두는 구도라 얼굴이 반쯤 가려집니다. 얼굴 흔들림이 큰 날에도 결과가 안정적이고, 손이 하는 일이 분명해서 손가락이 덜 무너집니다. silver rangefinder를 film camera로 바꾸면 더 빈티지해집니다."
    },
    {
      "id": "UP-PS02",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 02 · 악기점 — 기타를 내리는",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A three-quarter view taken from the far side of a narrow music shop, the lens level with her collar and a step back among the floor stands. A woman in her early 30s with long loose auburn waves and side-swept bangs, dark brown eyes, light freckles across the bridge of her nose, clear skin with fine visible texture, a tall slender build, wearing a pale sage linen shirt buttoned to the collar and wide-leg cream trousers. She lifts a sunburst acoustic guitar down from a wall hook, her right hand closed around its neck below the headstock and her left palm cupped under the body, a frayed strap swinging loose from the tail pin. Electric guitars hang in a dark row along the wall behind her and a small practice amp sits squared on the counter, her chin dipped toward the strings while her eyes come up to the lens. Flat daylight through the shop window slides along the frets. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "기타를 드는 동작은 팔과 손이 몸에서 떨어져 있어 AI가 특히 어려워하는 자세입니다. right hand closed around its neck below the headstock처럼 관절 위치를 하나씩 지정하면 손가락이 붙는 사고가 크게 줄어듭니다."
    },
    {
      "id": "UP-PS03",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 03 · 세탁소 창가 — 손끝 턱에",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The camera stands close at eye height with the lens level, the lower rail of a laundry window crossing behind her shoulder, framing her from the top of her hair to just below her collarbone. A woman in her mid-20s with glossy black hair pulled into a low ponytail and a few loose strands at her temple, dark almond eyes, clear skin with a soft matte finish, wearing a camel double-breasted wool coat over a smooth fine-gauge cream turtleneck knit with no rib or cable pattern. She rests one shoulder lightly against the cold glass with the quiet street soft behind it, her right fingertips curled under her chin and her left hand tucked deep in her coat pocket, one loose strand fallen across her cheek. Her skin finish is matte with a satin highlight running along her cheekbone and no shine on her nose. A large diffused daylight panel fills the window behind the camera so only a faint shadow sits under her jaw, folded towels squared on the counter beyond her elbow, a faint warm haze where her breath meets the glass. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "겨울 창가 확산광 컷입니다. diffused daylight panel과 no shine left on her nose(문장에서는 no shine on her nose)가 피부를 플라스틱처럼 만들지 않는 핵심 문구입니다. 배경을 laundry window에서 cafe window로 바꿔도 같은 빛이 유지됩니다."
    },
    {
      "id": "UP-PS04",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 04 · 볼더링장 — 초크를 묻히는",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. A low view from the crash mat of a bouldering gym, the lens near knee height and tipped up so the wall climbs out of frame above her. A woman in her early 30s with copper-red hair twisted into a messy bun and loose strands at her neck, green eyes, clear skin with a light sheen after effort, an athletic build with strong shoulders, wearing a fitted charcoal long-sleeve athletic top and black climbing trousers. She stands with both climbing shoes set on the mat and chalks her hands over the bag at her waist, her right palm open above the chalk and her left hand loose at her side. Holds scattered up the grey wall in bright plastic, a brush and a water bottle set down on the mat by her heel, her neck arched back as she reads the line of the route. Even daylight from the skylights. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "낮은 앵글로 다리와 벽의 원근을 살린 전신 컷. both climbing shoes set on the mat처럼 양발의 접지점을 적어야 발이 떠다니지 않습니다. 손에 초크를 묻히는 동작이라 손가락 디테일도 자연스럽게 나옵니다."
    },
    {
      "id": "UP-PS05",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 05 · 정오 모퉁이 — 손바닥으로 햇빛 가리며",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The lens holds her at eye height from a few paces back on the corner of a quiet street, the awning line of a corner shop cutting across the frame behind her shoulder at the same height, framing her from the top of her hair to her waist as she steps off the kerb. A woman in her late 20s with shoulder-length ash-brown hair and wind-lifted bangs, grey-blue eyes, clear matte skin, a slim build, wearing a charcoal wool blazer open over a white cotton shirt tucked into straight blue jeans. She raises her right palm flat above her brow to shade her eyes from the hard noon sun, her left hand curled around the strap of a leather tote at her hip, her head tipped back a little and her mouth open in a bright laugh. Noon sun from high on the camera left throws the shadow of her hand down across her brow and a clean edge along her jaw, the road behind her blown out white with heat. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "'정오 직사광 + 손 그림자'는 요즘 사진 연출에서 가장 반응이 좋은 조합입니다. the shadow of her hand down across her brow처럼 그림자가 어디에 떨어지는지까지 적으면 빛이 훨씬 또렷해집니다."
    },
    {
      "id": "UP-PS06",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 06 · 엘리베이터 거울 셀카 — 폰이 얼굴 절반",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. The snapshot is taken with her own phone, its rear camera held at chest height in her right hand with the lens facing an elevator mirror, the phone's black edge covering the left half of her face, her reflection squared to the brushed-steel wall and holding her from the top of her hair down to her waist. A woman in her mid-20s with long dark-brown hair falling past her shoulders, amber eyes, clear skin with a natural finish, wearing a black smooth fine-gauge turtleneck knit with no rib or cable pattern over straight dark trousers, a black quilted crossbody bag at her side. The floor indicator glows above her shoulder and the handrail runs behind her hip, her weight settled on one hip, her left hand tucking a strand of hair behind her ear. The ceiling strip light pulls a cool vertical highlight down the mirror edge and leaves a soft shadow under her jaw, the closed doors mirrored in a thin line at the frame's edge. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "거울 셀카 문법을 그대로 옮긴 컷. the phone's black edge covering the left half of her face가 핵심입니다. 얼굴을 가리는 소품이 하나 있으면 '폰으로 찍은 것 같은' 느낌이 살고, 얼굴 흔들림도 줄어듭니다."
    },
    {
      "id": "UP-PS07",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 07 · 파리 오스만 거리 — 블랙 코트 & 베레모",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Semi-realistic fashion editorial illustration with fine skin texture and a light film grain. From a few paces across the sidewalk, the camera sits below her eye line and angles gently upward, with the underside of a bistro awning catching warm light behind her raised hand, leaving space for the beret and the pavement beneath both boots. A woman in her early 30s with sandy-blonde beach waves to the collarbone, soft curtain bangs, blue-grey eyes, light laugh lines, clear skin with a fresh outdoor finish, a slim model build, wearing a belted double-breasted black wool coat over a fitted turtleneck, sheer black tights and pointed ankle boots, a black beret on her head. She pauses with one hand steadying the beret against the wind on a quiet Haussmann boulevard, cool blue dusk crossed by amber light from the bistro awning. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "여행 화보 느낌의 전신 컷. cool blue dusk crossed by amber light처럼 차가운 색과 따뜻한 색을 한 문장에 넣으면 저녁 거리의 입체감이 살아납니다. 도시만 바꿔도(교토 골목, 부다페스트 광장) 같은 문법이 통합니다."
    },
    {
      "id": "UP-PS08",
      "title": "[포스타입 · 반실사 · LoRA 1.3] 08 · 재즈 라운지 — 램프라이트 새틴 랩 드레스",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "반실사",
        "전연령"
      ],
      "body": "Three-quarter body moody semi-realistic fashion illustration with fine skin texture and a light film grain. A level lens at the subject's eye height across the scene, warm low light as the main source. A woman in her early 30s with a sleek chin-length black bob, sharp dark-brown eyes, clear skin with a satin finish, a slim curvy figure, a small gold stud in one ear, wearing a deep emerald silk wrap dress with a high neckline and long slender sleeves, delicate layered rings on her fingers. She is seated in a velvet booth at an intimate dimly lit jazz lounge, a hand resting around a low glass on the table, brass lamps glowing softly behind her and drawing a warm rim along her cheek and shoulder. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "어두운 실내에서 얼굴이 죽지 않게 하는 컷. brass lamps glowing softly behind가 뒤에서 빛을 만들어 윤곽을 살립니다. 드레스 색만 바꿔도(버건디, 미드나이트 블루) 분위기가 크게 달라집니다."
    },
    {
      "id": "UP-PS09",
      "title": "[포스타입 · 실사 · LoRA 0.7] 09 · 루프탑 아침 — 하드 라이트 전신",
      "category": "실사",
      "shot": "full",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/4, natural skin texture with visible pores and fine baby hairs, no plastic smoothing, no beauty retouching. A full-body vertical frame on a bare concrete rooftop just after sunrise. A woman in her late 20s with dark hair pulled into a low bun, warm brown skin, dark eyes, an easy upright posture, wearing an oversized white cotton shirt tucked into tailored beige trousers and flat leather sandals. She stands at the parapet with one hand resting flat on the concrete edge and the other holding a paper coffee cup, her weight on her back foot, looking off past the camera. Hard low sun from camera right cuts long shadows across the concrete and puts a crisp rim along her jaw and shoulder, the city skyline soft and hazy behind her, a thin metal railing crossing the lower frame. Photographic color grading, natural contrast, slight film grain. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "실사 파트의 기본형. 35mm at f/4와 visible pores가 그림체로 흐르는 것을 막습니다. 해가 낮은 아침이라 그림자가 길게 깔려 인물이 배경에서 분리됩니다."
    },
    {
      "id": "UP-PS10",
      "title": "[포스타입 · 실사 · LoRA 0.7] 10 · 스튜디오 — 뷰티 클로즈업",
      "category": "실사",
      "shot": "closeup",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic beauty editorial photograph, shot on a full-frame camera with an 85mm lens at f/2, natural skin texture with visible pores, fine hairs and soft imperfections, no plastic smoothing, no heavy retouching. A tight head-and-shoulders portrait against a seamless warm-grey studio backdrop. A woman in her early 30s with freckled fair skin, copper hair slicked back into a low knot, hazel eyes, a small silver hoop at one ear, wearing a simple ivory ribbed top that covers the chest fully. She faces the camera with her chin slightly lowered and her lips relaxed, one hand lifted to rest two fingers against her temple. A large softbox from camera left gives creamy wrap light with a soft falloff on the shadow side, a thin white fill card bouncing under her chin, catchlights shaped like the softbox in both eyes, matte skin with a subtle sheen on the cheekbone. Neutral photographic color, clean contrast. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "실사에서 가장 어려운 건 피부입니다. visible pores, fine hairs, soft imperfections 세 단어가 밀랍 피부를 막습니다. 소프트박스의 모양(catchlights shaped like the softbox)까지 적으면 눈이 진짜 사진처럼 보입니다."
    },
    {
      "id": "UP-PS11",
      "title": "[포스타입 · 실사 · LoRA 0.7] 11 · 비 내리는 골목 — 투명 우산",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 50mm lens at f/1.8, natural skin texture, slight motion blur in the background, fine film grain, no plastic smoothing. A waist-up frame in a narrow city alley at night in the rain. A woman in her late 20s with dark hair damp at the temples, brown eyes, wearing a black raincoat buttoned to the collar over a grey knit, holding a clear plastic umbrella with her right hand, its ribs catching the light, a canvas tote on her left shoulder. She looks past the camera down the alley, a few strands of wet hair across her cheek. Shop signs and street lamps behind her dissolve into warm and cyan bokeh, raindrops streak the foreground, wet asphalt mirrors the neon in long vertical smears, a thin highlight runs down the edge of the umbrella and along her jaw. Color grading with deep shadows and saturated highlights. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "젖은 바닥의 반사가 이 컷의 절반입니다. wet asphalt mirrors the neon in long vertical smears처럼 반사가 어떤 모양으로 늘어나는지 적으면 밤 거리의 깊이가 생깁니다. 우산살(its ribs catching the light)도 좋은 디테일입니다."
    },
    {
      "id": "UP-PS12",
      "title": "[포스타입 · 실사 · LoRA 0.7] 12 · 호텔 바 — 텅스텐 조명",
      "category": "실사",
      "shot": "upper",
      "ratio": "2:3 (1024×1536)",
      "tags": [
        "업로드용",
        "포스타입",
        "실사",
        "전연령"
      ],
      "body": "Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/2, natural skin texture with visible pores, fine film grain, warm tungsten color balance, no plastic smoothing. A half-body frame across a dark wood hotel bar in the evening. A woman in her early 30s with deep-brown skin, short natural curls, gold hoop earrings, a calm direct gaze, wearing a black satin shirt buttoned to the collar with the sleeves rolled to the elbow. She sits side-on to the bar with her elbow on the counter and a short glass of sparkling water in her hand, her shoulder turned toward the camera. Small brass pendant lights above the bar throw warm pools of light across her face and the satin, the bottles behind her falling into soft shadow, a mirror edge catching a thin highlight along the counter, deep shadows in the room with warm highlights on skin. Tasteful non-explicit framing, every garment stays fully in place and opaque. Modest neckline with the chest fully covered, no visible cleavage.",
      "description": "텅스텐(따뜻한 전구색) 조명은 실사에서 피부를 가장 예쁘게 만듭니다. warm pools of light across her face처럼 빛이 떨어지는 덩어리를 적으면 호텔 바 특유의 고요한 분위기가 나옵니다."
    },
    ...UPLOAD_POSTYPE_17_CARDS,
    ...UPLOAD_POSTYPE_ADULT_CARDS
  ],
  "crack": [...UPLOAD_CRACK_CARDS, ...UPLOAD_CRACK_17_CARDS, ...UPLOAD_CRACK_ADULT_CARDS],
  "x": [...UPLOAD_X_CARDS, ...UPLOAD_X_17_CARDS, ...UPLOAD_X_ADULT_CARDS]
};

const UPLOAD_CHARACTERS = {
  postype: {
    title: "포스타입 업로드용",
    summary: "프롬프트북 「12컷」 생성 시트 — 유료 12컷 + 맛보기 1컷 · 반실사 9 · 실사 4 + 17+ 4컷 · 성인 8컷(미드나잇 에디션)"
  },
  crack: {
    title: "크랙 업로드용",
    summary: "작품별 2편 — B안 『여사친이 계약연애를 제안했다』 51컷 · C안 『몰락 영지의 영주가 되었다』 57컷 = 108컷 · {{img::}} 슬롯 전량(1:1) + 엔딩 12컷(2:3 세로 1,005×1,490 크롭 금지) + 17+ 6컷 · 성인 12컷"
  },
  x: {
    title: "X 업로드용",
    summary: "캐릭터별 — 고정 캐릭터 5명 15컷(은발 영애 6 · 히메컷 4 · 크림슨 2 · 안경 보브 2 · 바이올렛 1) + 1인 캐릭터 36컷 = 51컷(17+ 8 · 성인 12) · 2:3 전신·입체 구도"
  }
};

// ── 업로드용 작품 · 캐릭터 구분 (v70, 2026-12-08 하리 님 지시) ───────────────────
// 「크랙 업로드용은 작품별로 구분 / X 업로드용은 캐릭터 별로 구분 해.」(2026-12-08 22:30)
//
// 카드 스키마에는 원래 작품·캐릭터 필드가 없다. 그래서 아래 두 가지, 곧 카탈로그 안에 이미 있는
// 근거만으로 `group`(묶음 ID)과 `work`/`character`(카드에 보이는 이름)를 판정해 붙인다.
//  - 크랙: 카드 ID 접두(B/C)와 태그(여사친/몰락영지), 제목 접두(`여사친 B01`·`몰락 영지 C01`),
//    그리고 파일 상단 41행의 작품명 주석. 없는 작품명은 만들지 않는다.
//  - X: 화풍별 고정 DNA 상수(X_NOBLE_DNA~X_ANIME_DNA)를 실제로 쓰는 카드만 그 캐릭터로 묶고,
//    나머지 신작은 카드마다 다른 인물이라 각자의 외형(머리·눈)을 그대로 짧게 적어 `character`로 둔다.
//    (이름을 지어내지 않는다 — 데이터에 있는 외형 묘사만 옮긴다.)
const UPLOAD_GROUPS = {
  crack: [
    {
      id: "work-b",
      label: "여사친이 계약연애를 제안했다",
      short: "여사친",
      badge: "B안 여사친",
      note: "B안 · 반실사 LoRA 1.3 · 1:1 슬롯 36 + 엔딩 6 + 17+ 3 + 성인 6"
    },
    {
      id: "work-c",
      label: "몰락 영지의 영주가 되었다",
      short: "몰락 영지",
      badge: "C안 몰락 영지",
      note: "C안 · 로판웹툰체 LoRA 0.9 · 1:1 슬롯 42 + 엔딩 6 + 17+ 3 + 성인 6"
    }
  ],
  x: [
    {
      id: "ch-noble",
      label: "은발 영애",
      short: "은발 영애",
      badge: "은발 영애",
      note: "로판웹툰체 고정 DNA(은발 물결 · 호박안) · X01~04 + 성인 A11·A12"
    },
    {
      id: "ch-hime",
      label: "히메컷",
      short: "히메컷",
      badge: "히메컷",
      note: "카라선화 고정 DNA(블랙 히메컷 · 아이스 블루) · X05~07 + 17+ T04"
    },
    {
      id: "ch-ribbon",
      label: "크림슨 머리핀",
      short: "크림슨",
      badge: "크림슨",
      note: "예쁜선화 고정 DNA(검은 단발 · 크림슨 머리핀) · X08·X09"
    },
    {
      id: "ch-glasses",
      label: "안경 보브",
      short: "안경 보브",
      badge: "안경 보브",
      note: "색연필선화 고정 DNA(갈색 보브 · 둥근 안경) · X10·X11"
    },
    {
      id: "ch-violet",
      label: "바이올렛",
      short: "바이올렛",
      badge: "바이올렛",
      note: "애니메 고정 DNA(보랏빛 장발 · 별 하이라이트) · X12"
    },
    {
      id: "ch-solo",
      label: "1인 캐릭터",
      short: "1인 캐릭터",
      badge: "1인",
      note: "카드마다 다른 인물 — 반실사·실사 신작 36컷(17+ 7 · 성인 10 포함)"
    }
  ]
};

// 화풍별 고정 DNA를 실제로 쓰는 카드 — 파일 73~78행의 상수 정의와 카드 본문으로 확인한 목록.
const X_FIXED_CHARACTER_IDS = {
  "ch-noble": ["UP-X01", "UP-X02", "UP-X03", "UP-X04", "UP-X-A11", "UP-X-A12"],
  "ch-hime": ["UP-X05", "UP-X06", "UP-X07", "UP-X-T04"],
  "ch-ribbon": ["UP-X08", "UP-X09"],
  "ch-glasses": ["UP-X10", "UP-X11"],
  "ch-violet": ["UP-X12"]
};

// 1인 캐릭터 36컷의 표시 이름 — 카드 본문의 인물 묘사(나이·머리·눈·특징)만 줄여 적는다.
const X_SOLO_CHARACTER_LABELS = {
  "UP-X-SR01": "흑발 단발·회안",
  "UP-X-SR02": "젖은 흑발·흑안",
  "UP-X-SR03": "갈색 포니·호안",
  "UP-X-SR04": "하프업 흑발·흑안",
  "UP-X-SR05": "밤색 웨이브·헤이즐",
  "UP-X-SR06": "젖은 흑발·흑안",
  "UP-X-SR07": "흑발 웨이브·회안",
  "UP-X-SR08": "구리 보브·주근깨",
  "UP-X-SR09": "회색 톤·크림슨 장갑",
  "UP-X-IN01": "낮은 묶음·흑안",
  "UP-X-IN02": "땋은 갈색·주근깨",
  "UP-X-IN03": "낮은 묶음·갈안",
  "UP-X-IN04": "짧은 흑발·흑안",
  "UP-X-IN05": "적갈색 머리·녹안",
  "UP-X-IN06": "긴 흑발·갈안",
  "UP-X-IN07": "긴 흑발·갈안",
  "UP-X-IN08": "낮은 포니·갈안",
  "UP-X-IN09": "긴 흑발·흑안",
  "UP-X-IN10": "적갈색 묶음·헤이즐",
  "UP-X-T01": "흑발 묶음·회안",
  "UP-X-T02": "구리 웨이브·호안",
  "UP-X-T03": "젖은 머리·김 서림",
  "UP-X-T05": "젖은 흑발·흑안",
  "UP-X-T06": "젖은 흑발·갈안",
  "UP-X-T07": "긴 포니테일·흑안",
  "UP-X-T08": "젖은 머리·주근깨",
  "UP-X-A01": "백금발·회안",
  "UP-X-A02": "흑발 땋기·호안",
  "UP-X-A03": "검은 보브·붉은 리본",
  "UP-X-A04": "은회색 머리·보라안",
  "UP-X-A05": "애쉬블론드·회안",
  "UP-X-A06": "흑발 웨이브·갈안",
  "UP-X-A07": "젖은 묶음·흑안",
  "UP-X-A08": "허니 웨이브·회록안",
  "UP-X-A09": "딸기 금발·옆얼굴",
  "UP-X-A10": "검은 보브·흑안"
};

for (const card of UPLOAD_PROMPT_CATALOG.crack) {
  // 작품 판정 — 17+·성인 카드는 ID에 B/C가 없어 태그(여사친 / 몰락 영지)로 먼저 가른다.
  const tags = card.tags ?? [];
  const isC = tags.includes("몰락 영지") || tags.includes("몰락영지") || /^UP-CR-C/.test(card.id);
  const work = isC ? "work-c" : "work-b";
  card.group = work;
  card.work = UPLOAD_GROUPS.crack.find(group => group.id === work).label;
}
for (const card of UPLOAD_PROMPT_CATALOG.x) {
  const fixed = Object.keys(X_FIXED_CHARACTER_IDS).find(id => X_FIXED_CHARACTER_IDS[id].includes(card.id));
  card.group = fixed ?? "ch-solo";
  card.character = fixed
    ? UPLOAD_GROUPS.x.find(group => group.id === fixed).label
    : X_SOLO_CHARACTER_LABELS[card.id] ?? "1인 캐릭터";
}
