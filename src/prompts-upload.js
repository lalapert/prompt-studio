// 업로드 카탈로그 — X 업로드 · 크랙 · 포스타입. 세 용도는 각각 독립 메뉴이고, 이 파일은 그 카드만 담는다.
// (화면에서 `업로드용`으로 묶는 헤더·서브메뉴는 2026-12-08 하리 님 지시로 없앴다.)
//
// 제목 규칙 (2026-12-07 세린 부장 확정): `[용도 · 화풍 · LoRA <강도>] 제목`
//  - 용도: 포스타입 · X · 크랙
//  - 화풍: 반실사 · 실사 · 카라선화 · 예쁜선화 · 색연필선화 · 로판웹툰체 · 카라 애니메
//  - LoRA 강도: `CHECKPOINT_LORA_MATCHING.md` §1의 화풍별 첫 LoRA(화질·화풍 LoRA) 기본값만 쓴다.
//    근거 없는 수치를 지어내지 않는다 — 아래 `UPLOAD_LORA_STRENGTH` 표가 유일한 기준이다.
//
// 포스타입 25장은 2026-12-08 하리 님 지시로 **전량 세나(SENA) 고정**으로 다시 썼다. 생성용(`body`)은
// 세나 공식 DNA + 반실사 NijiSIS 헤더·테일, 판매용(`publicBody`)은 세나 인물 DNA를 뺀 같은 장면이다.
// `description`은 `products/postype-12cuts-for-gen.md`의 「포인트」·「팁」에 세나 고정·판매용 안내를 덧붙인 것이다.
// 크랙 108장은 `collab/2026-12-07_크랙-B안-C안-v3.2-등록최종본.md`의 `{{img::}}` 슬롯 78개에
// 엔딩 이미지 슬롯 12개(§B-5-4 6 + §C-5-4 6)와 17+ 6·성인 12를 더한 전량이다.
//
// X 60장(v71, 2026-12-08) — 하리 님 지시로 `영사실·세차장·노래방·피시방·1인 캐릭터` 같은 임의
// 인물 프롬프트를 전부 걷어내고, **우리 화풍 모델·오리지널 캐릭터 + 애니·게임 캐릭터**만
// 캐릭터별로 다시 썼다. 60컷, 화풍별 반실사 11 · 실사 8 · 로판웹툰체 8 · 카라선화 9 · 예쁜선화 8 ·
// 색연필선화 7 · 카라 애니메 9, 등급별 전연령 38 · 17+ 12 · 성인 10.
// 2026-12-09 20시 트렌드 리서치분 4종(UP-X-SERA04·SENA02·INSTA09·AO04)을 더해 64컷,
// 화풍별 반실사 13 · 실사 9 · 로판웹툰체 8 · 카라선화 9 · 예쁜선화 8 · 색연필선화 7 · 카라 애니메 10,
// 등급은 전연령 42 · 17+ 12 · 성인 10 그대로다.
//
// X 60장을 v72(2026-12-08 23:52 하리 님 긴급 지시)에서 화풍별 모델 경계로 다시 정리했다 — 모델만 바꾸고
// 컷 수·화풍 구성·등급 구성은 그대로다. 카라선화·예쁜선화·색연필선화·로판웹툰체에는 우리 화풍 모델만
// (카라 9 = 아오·시온·민티 3씩, 예쁜 8 = 키라·노아 4씩, 색연필 7 = 하윤 4·다인 3, 로판 8 = 이브·노엘 4씩),
// 키라는 예쁜선화 전용, 실사 8은 인스타 계열 한국인 실사 인물(인스타 01~08)만, 애니·게임 캐릭터는
// 반실사·카라 애니메 두 화풍에만 둔다. 캐릭터 23명(우리 모델 13 + 애니·게임 10).
// 인물 DNA는 `src/prompts.js`·`src/prompts-adult.js`에 이미 등록된 원문(단부루 태그 DNA / K2 자연어 DNA)만
// 옮겼고, 원작 미성년 캐릭터는 성인 카탈로그 규칙대로 넣지 않았다. 카드 ID 접두가 곧 캐릭터 묶음이다
// (`UP-X-KAFKA03` → `ch-kafka`).
//
// 수위: 포스타입·크랙·X 전연령 카드는 잠금 문구·목선 가림을 유지한다. 17+와 성인(19+)은
// 성민·화수 님 합의선(은근한 상황·앞모습 물리 가림·뒷모습 전체 노출·역바니걸까지) 안에서 쓰고,
// 유두·성기의 직접 노출어는 어느 카드에도 넣지 않는다(CI `ADULT_GENITAL_FORBIDDEN`·`GENERAL_FORBIDDEN`).


// 화풍별 LoRA 기본 강도 (근거: CHECKPOINT_LORA_MATCHING.md §1 — 마스터피스/화풍 LoRA 기본값)
const UPLOAD_LORA_STRENGTH = {
  "반실사": "1.3",      // 화질미감강화_마스터피스 1.3~1.5 (반실사 Others)
  "실사": "0.7",        // RawGirl [Krea2] v3.0 0.70 (한국인 실사 · 인스타)
  "카라선화": "1.5",    // 화질미감강화_마스터피스 1.5 (선화)
  "예쁜선화": "0.9",    // 화질미감강화_마스터피스 0.9
  "색연필선화": "1.0",  // Colorful_Line_Art_Krea2 1.00
  "로판웹툰체": "0.9",  // irt_5433 style Krea2 v1 EP8 0.9 (단독)
  "카라 애니메": "0.5"       // 카라2-애니메 + 마스터피스 0.5 단독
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
const LINE_HEAD = "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations";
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
      "tags": ["서아린만화_골목", "업로드", "크랙", "반실사", "여사친", "프롤로그", "골목", "비", "서아린"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Rain sheets down a narrow Seoul alley at night,

and she stands square to the camera in the middle of it with two damp A4 pages pressed flat against her chest, both hands spread over them, chin tucked and shoulders drawn in.

The camera rests at her eye height a few steps away and holds her whole figure,

her sneakers on the wet asphalt and grey sky between the buildings above.

A convenience-store sign glows behind her shoulder and a puddle breaks that glow into orange dashes at her feet.

A square frame keeps her face and the pages in the centre, with rain above and road below.

Cold storefront light rims her hair while the alley falls into blue-grey shadow. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "프롤로그 1컷. 편의점 불빛을 뒤 어깨에 두고 얼굴과 A4 두 장을 중앙 1:1 안전영역에 넣었습니다. 비를 더 세게 하려면 rain sheets down을 heavy downpour로, 골목을 지하철 출구로 바꿔도 같은 빛이 유지됩니다."
    },
    {
      "id": "UP-CR-B02",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B02 · 여섯 번째 줄이 번진 계약서",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_계약서", "업로드", "크랙", "반실사", "여사친", "프롤로그", "계약서", "소품"],
      "body": `${SEMI_HEAD}a close view down onto a convenience-store counter at night, the lens a hand's width above the laminate.

Two wet A4 pages lie flat with their edges curled from rain, printed with seven numbered lines in plain type, and the sixth line is smeared where water has run through the ink.

A woman's pale hand rests across that line with the palm flat and the fingers slightly spread, a red ballpoint pen caught under her index finger.

Condensation and a paper coffee cup sit at the edge of the frame,

the store's fluorescent light pooling white on the page and leaving her hand in a soft grey shadow. The square crop holds both sheets and the hand in the centre. No face enters the frame.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2컷. 한글 문구가 읽혀야 하는 컷이라 생성 뒤 타이포 합성을 권합니다. 손바닥이 여섯 번째 줄을 가리게 두면 문장을 몰라도 서사가 전달됩니다."
    },
    {
      "id": "UP-CR-B03",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B03 · 펜을 건네는 두 손",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_펜", "업로드", "크랙", "반실사", "여사친", "프롤로그", "펜", "손"],
      "body": `${SEMI_HEAD}an extreme close view of two hands meeting over a folded A4 page on a convenience-store counter at night,

the lens level with the paper. From the right of the frame a man's hand holds out an open black ballpoint pen,

and from the left a woman's hand reaches for it with the fingertips red from cold and a fresh ink stain on the ring finger. Her cuff is grey hoodie cotton and his is a dark jacket sleeve.

The fluorescent tube above throws a hard white highlight along the pen barrel and a short shadow of both hands across the page, the rest of the counter falling into cool shadow. Both hands and the pen sit in the centre of the square,

blurred store shelves above and the counter edge below. The crop holds only the two hands, the pen and the folded page.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3컷. 얼굴 없이 손만으로 서명 직전의 긴장을 만드는 컷입니다. 손가락이 붙는 사고를 줄이려면 펜을 쥔 손의 관절 위치를 문장에서 하나씩 지정하세요."
    },
    {
      "id": "UP-CR-B04",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B04 · 반쯤 열린 반지하 문",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_반지하", "업로드", "크랙", "반실사", "여사친", "프롤로그", "반지하", "문"],
      "body": `${SEMI_HEAD}a night view of a basement flat entrance at the foot of a wet concrete stair,

the lens at chest height on the landing.

A pale yellow door stands ajar with a wedge of warm light falling across the wet step, and a folded black umbrella leans against the door frame with its tip in a puddle.

Rain runs down the stairwell wall, a single bulb burns above the door,

and a rubber mat lies crooked at the threshold.

The square crop centres the door gap and the umbrella, leaving wet steps below and the stair's underside above. Warm tungsten light from inside meets the cold blue of the street behind the camera. The frame holds only the ajar door, the umbrella and the wet step.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2-2컷. 불이 켜진 문틈과 접힌 우산만으로 기다리는 사람을 암시합니다. 문 안쪽을 더 밝게 하려면 warm tungsten을 warm desk lamp로 바꿔 보세요."
    },
    {
      "id": "UP-CR-B05",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B05 · 손바닥 위의 놋쇠 열쇠",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_열쇠", "업로드", "크랙", "반실사", "여사친", "프롤로그", "열쇠", "손"],
      "body": `${SEMI_HEAD}a close overhead view of an open palm at a basement doorway, the lens directly above the hand.

A small brass key with a worn bow lies across the palm,

its teeth catching a thin line of yellow light,

and the pale fingers are loosely curled beneath it. Behind the hand the vinyl floor shows a long dry outline where a wet umbrella has stood, and the edge of a grey hoodie sleeve enters at the top of the frame. Warm light from the doorway falls across the palm,

cool light from the stair behind.

The square frame holds the key and the dry outline in the centre.

The crop holds only the palm, the brass key and the dry outline.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 2-2컷. 마른 우산 자국을 배경에 남겨 방금 들어온 사람을 보여 줍니다. 열쇠 크기를 키우려면 directly above를 a hand's width above로 바꾸면 됩니다."
    },
    {
      "id": "UP-CR-B06",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B06 · 액자 자국만 남은 빈방",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_빈방", "업로드", "크랙", "반실사", "여사친", "프롤로그", "빈방", "배경"],
      "body": `${SEMI_HEAD}an empty basement room seen from the doorway at standing height,

the lens level. A pale rectangle marks the wall where a framed picture has been taken down, dust drifting in the air,

a half-height window at the back with its curtain pulled aside and grey daylight coming through. One bare bulb hangs unlit from the low ceiling,

the vinyl floor is scuffed where furniture stood,

and a folded cardboard box sits by the wall. The square crop holds the frame mark and the window in the centre,

with ceiling above and floor below. Flat overcast light through the window, one weak warm reflection on the bulb. The frame holds only the bare wall, the window and the folded box.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3-1컷. 이사 나간 방의 빈 느낌은 액자 자국과 먼지로 만듭니다. 방을 원룸으로 바꿔도 같은 문장 구조가 그대로 통합니다."
    },
    {
      "id": "UP-CR-B07",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B07 · 가방 끈을 쥔 두 손",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린만화_계약서가방", "업로드", "크랙", "반실사", "여사친", "프롤로그", "가방", "손"],
      "body": `${SEMI_HEAD}a close view of two hands gripping a canvas bag strap at waist height, the lens slightly below the hands.

Both hands are clenched around the strap with the knuckles pale and the tendons standing, the left wrist showing an old repaired leather bracelet,

and a corner of white A4 paper with a printed line showing inside the open bag.

A grey hoodie sleeve and the black edge of a trench coat frame the hands.

The scene sits in a dim stairwell with a single warm bulb above and cool shadow behind. The square crop centres the hands and the paper corner, with the bag's dark interior below.

The crop holds only the hands, the strap and the corner of paper.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "프롤로그 3-2컷. 하얗게 힘준 손등과 가방 안 계약서 모서리로 결심을 보여 줍니다. 팔찌는 왼손목에 두어야 DNA가 유지됩니다."
    },
    {
      "id": "UP-CR-B08",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B08 · 팔짱 끼고 무표정",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_무표정", "업로드", "크랙", "반실사", "여사친", "서아린", "무표정", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She stands facing the lens with her arms folded tight across her chest, her weight on one hip and her mouth closed in a flat line, and her eyes hold the camera without moving.

The frame is a waist-up square taken from a step back at her own height,

her folded arms and still face sitting in the middle with empty rain-blurred street above and below.

Behind her the alley wall is dark brick with a shuttered shop and a strip of wet pavement.

Flat grey daylight with a faint flat catchlight in her eyes,

a faint shadow under her jaw. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "기본 표정 카드. 감정을 지우고 눈꼬리만 남기는 것이 이 캐릭터의 기본값입니다. 팔짱은 손을 숨기므로 손가락 사고도 함께 줄어듭니다."
    },
    {
      "id": "UP-CR-B09",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B09 · 눈을 가늘게 뜨고 째려봄",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_째려봄", "업로드", "크랙", "반실사", "여사친", "서아린", "째려봄", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Her eyes narrow to a hard line and her chin dips a little, one brow pulling down, while her shoulders stay square to the lens.

The camera looks slightly up at her from just below eye level in a narrow office corridor,

cropping her from the hair to the collarbone and leaving a blank strip of corridor wall on either side. A row of closed doors recedes behind her shoulder under a low ceiling.

Cool fluorescent light from above lays a thin shadow under her brows and along her jaw. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "독설 직전 0.5초를 잡는 컷입니다. 눈을 가늘게 뜨는 지시는 눈썹과 함께 움직여야 얼굴이 무너지지 않으니 brow를 한 문장에 묶어 두세요."
    },
    {
      "id": "UP-CR-B10",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B10 · 말문이 막힌 어이없음",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_어이없음", "업로드", "크랙", "반실사", "여사친", "서아린", "어이없음", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

One eyebrow climbs while the other stays low, her lips part a few millimetres,

and her head tilts slightly as if she has just heard something absurd.

The shot is a three-quarter portrait from across a cafe table, the lens at her chin height,

her face placed in the centre of the square with the cafe's blurred window behind her.

A ceramic cup and a folded newspaper sit out of focus in the foreground. Warm afternoon light through the window catches one cheek and leaves the other in soft shade. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "웃음 직전의 어이없음입니다. 한쪽 눈썹만 올리는 지시는 Krea 2에서 잘 먹으니 비대칭을 문장으로 분명히 적었습니다."
    },
    {
      "id": "UP-CR-B11",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B11 · 10년 만에 처음 보는 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_미소", "업로드", "크랙", "반실사", "여사친", "서아린", "미소", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Both corners of her mouth lift at once and the line between her brows finally loosens, her eyes softening as she looks a little past the lens, one hand pushed into her coat pocket.

The camera sits a few steps away at shoulder height in a riverside park at dusk, a three-quarter view cropped at the waist with her face and raised cheek at the centre of the square. Bare trees and a low rail fence go soft behind her.

Low amber light from the west rims her hair and the tip of her nose, the shaded side cool. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "이 작품에서 가장 비싼 표정입니다. 입꼬리보다 눈매가 먼저 풀리게 쓰는 것이 핵심이며, 이 컷만은 역광을 따뜻한 쪽으로 잡았습니다."
    },
    {
      "id": "UP-CR-B12",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B12 · 하윤 앞에서만 쓰는 가짜 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_가짜미소", "업로드", "크랙", "반실사", "여사친", "서아린", "가짜미소", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_WEDDING}.

Her mouth curves into a courteous smile while her eyes stay flat and unchanged, the muscles around them still, and her chin lifts very slightly toward the lens. The view is a square waist-up portrait taken from across a wedding hall lobby,

an out-of-focus guest in a pale cardigan at the edge of the frame.

Her face sits in the middle with tall flower arrangements blurred behind her. Warm chandelier light from above and a cool fill from the windows keep the smile bright and the eyes cold. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "입은 웃는데 눈은 웃지 않는 표정입니다. eyes stay flat을 빼면 그냥 기쁜 얼굴이 되므로 이 한 구절을 지우지 마세요."
    },
    {
      "id": "UP-CR-B13",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B13 · 읽히고 싶지 않은 문장에 당황",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_당황", "업로드", "크랙", "반실사", "여사친", "서아린", "당황", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Her eyes go wide and her hand comes up halfway to her chest as if to stop a sentence, her gaze sliding off to the side of the frame while her lips part.

A square upper-body crop taken from the doorway of her flat, the lens slightly above her eye line and tilted down. A shoe rack and a mirror edge fill the blurred background behind her, with the door frame run down one side. Cool hallway light from behind the camera,

warm lamp light catching the side of her face. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "시선 회피와 반쯤 든 손이 함께 있어야 당황으로 읽힙니다. 손을 내리면 무표정과 구분이 사라집니다."
    },
    {
      "id": "UP-CR-B14",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B14 · 웃으면서 우는 법",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_눈물참음", "업로드", "크랙", "반실사", "여사친", "서아린", "눈물참음", "감정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Tears sit pooled along her lower lashes without falling, and she keeps a small smile in place as her eyes shine toward the lens, one hand gripping the opposite sleeve.

The frame is a tight square from just across a bus stop,

level with her face, her expression filling the centre with a lit shelter panel behind her.

Rain haze softens the street lights into pale circles behind her head. Cold white light from the shelter and a faint warm glow from a shop across the road. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "울지 않고 우는 컷입니다. 눈물은 흐르지 않은 채 속눈썹에 고이게 해야 표정이 살고, 입꼬리는 반드시 남겨야 합니다."
    },
    {
      "id": "UP-CR-B15",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B15 · 계약서를 베고 잔 밤",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_잠든", "업로드", "크랙", "반실사", "여사친", "서아린", "잠든", "책상"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She is asleep with her cheek resting on a folded A4 sheet at her desk, eyes closed and lips slightly apart, one hand still loosely holding a red pen and the other tucked under her sleeve.

The camera looks across the desk from a low seat, a square crop that keeps her face and the paper in the middle and leaves the desk edge below. A stack of manuscript pages, a cold cup of tea and a switched-on desk lamp crowd the desk around her.

Warm lamp light from the right, deep shadow on the left, the room dark behind her. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "잠든 얼굴은 눈을 감고도 DNA가 읽혀야 합니다. 탈색 옆머리가 책상 위로 떨어지게 두고, 손에 쥔 펜을 남겨 서사를 유지하세요."
    },
    {
      "id": "UP-CR-B16",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B16 · 우산을 안 챙긴 날의 젖은 실루엣",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린_젖은", "업로드", "크랙", "반실사", "여사친", "서아린", "비", "실루엣"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Rain has soaked her bob flat against her temples and darkened the shoulders of her hoodie and coat, the damp fabric hanging heavy but fully covering her, and she stands with one arm wrapped around herself and the other hanging at her side.

The view is a square three-quarter from a few metres back under a shop awning,

her figure filling the centre with the wet street falling away behind her.

A neon sign and a parked scooter blur into the background. Backlit by a bright shop window,

her outline drawn in a pale rim while her face falls into soft shade. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "젖은 옷은 실루엣으로만 보여 주는 컷입니다. 안쪽 옷이 비쳐 보이지 않도록 damp fabric hanging heavy but fully covering her를 유지하세요."
    },
    {
      "id": "UP-CR-B17",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B17 · 원고를 덮는 손 (사무실 무표정)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_무표정", "업로드", "크랙", "반실사", "여사친", "서아린", "사무실", "무표정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_OFFICE}.

She sits behind an editorial desk with one hand spread flat over a stack of manuscript pages as if closing an argument, her back straight and her face blank, eyes on the lens. The square frame is a waist-up view from the other side of the desk at her seated height, the ID card and her hand on the papers both inside the centre. Monitors, a mug and a drawer of red pens sit around her,

with the newsroom blurred beyond. Cool overhead office light leaves a soft shadow under her jaw and a white highlight on the ID card. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "소개할 때 쓰는 원고를 덮는 손이 이 컷의 주인공입니다. 사원증은 가슴 높이에 두어 직업이 한눈에 읽히게 했습니다."
    },
    {
      "id": "UP-CR-B18",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B18 · 민재가 지나간 뒤 짜증",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_짜증", "업로드", "크랙", "반실사", "여사친", "서아린", "사무실", "짜증"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_OFFICE}.

She has pushed her chair back and pressed the heel of one hand to her forehead, eyes shut and brows drawn together,

while loose manuscript pages lie scattered across the desk in front of her. A square three-quarter view taken from beside the desk at shoulder height, her bent head and hand at the centre. The office corridor shows through a glass partition behind her. Late afternoon light through the blinds draws thin bright lines across the papers and the wall. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "짜증은 이마에 손을 대는 동작으로만 표현했습니다. 흐트러진 원고를 함께 두면 상황이 읽히고, 표정을 세게 하지 않아도 됩니다."
    },
    {
      "id": "UP-CR-B19",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B19 · 퇴근 10분 전의 작은 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린사무실_미소", "업로드", "크랙", "반실사", "여사친", "서아린", "사무실", "미소"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_OFFICE} with her black trench coat over her arm. She stands at the end of the row of desks with her bag on one shoulder and her coat folded over her forearm, a small closed smile on her mouth and her eyes turned down to her phone.

The shot is square,

from a step away and a little below her shoulder,

one example in the centre with the row of monitors going soft behind. A wall clock and a stack of printed drafts fill the background. Warm evening light from the window side and a cool ceiling strip make two separate highlights on her hair. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "퇴근 직전의 풀린 얼굴입니다. 코트를 팔에 걸치게 해서 사무실 복장과 외투가 한 컷에 함께 보이게 했습니다."
    },
    {
      "id": "UP-CR-B20",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B20 · 네이비 원피스, 처음 입은 날",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_무표정", "업로드", "크랙", "반실사", "여사친", "서아린", "예식장", "무표정"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_WEDDING}.

She stands alone at the edge of a wedding hall with her hands folded in front of her skirt, chin level and face empty,

looking straight into the lens.

The square crop is a three-quarter length taken from a few steps back at her own height, her figure centred with a tall white floral arrangement softly out of focus beside her. Polished floor and dressed chairs fall away behind.

Warm ceremonial light from the chandeliers above,

a cool edge from the far windows on her left shoulder. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "예식장 기본 컷입니다. 네이비 원피스의 높은 목선을 그대로 두어야 다른 두 예식장 컷과 같은 사람으로 보입니다."
    },
    {
      "id": "UP-CR-B21",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B21 · 부케를 받은 척",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_당황", "업로드", "크랙", "반실사", "여사친", "서아린", "예식장", "당황"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_WEDDING}.

She holds a small bouquet of white roses and eucalyptus awkwardly at chest height with both hands too far apart, her eyes sliding off toward the left side of the frame while her lips press together.

A square waist-up frame from the aisle side, her hands and face in the middle,

the ceremony chairs and a ribboned arch blurred behind her. Warm chandelier light on the flowers,

soft shadow across the side of her face away from the lens. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "부케를 어색하게 드는 손 모양이 표정보다 먼저 말합니다. 두 손 사이를 넓게 벌리는 지시를 유지하세요."
    },
    {
      "id": "UP-CR-B22",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B22 · 신부보다 밝은 얼굴",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["서아린예식장_미소", "업로드", "크랙", "반실사", "여사친", "서아린", "예식장", "미소"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_WEDDING}.

A wide open smile breaks across her face and her eyes crinkle at the corners,

her head turned a quarter away while her glance slides back to the lens from the side. The square view is taken from across the reception table at her seated height, her face centred with a glass and a folded napkin in the blurred foreground.

A warm string of lights and a white cake table glow behind her.

Candle-warm light from the table and a cool window reflection mix on her skin. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "옆을 보면서 이쪽을 곁눈질하는 미소입니다. 고개를 4분의 1만 돌려야 눈이 사라지지 않고, 눈꼬리 주름을 함께 지시해야 진짜 웃음이 됩니다."
    },
    {
      "id": "UP-CR-B23",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B23 · 하윤의 웃음 (결혼 3주 전)",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_웃음", "업로드", "크랙", "반실사", "여사친", "하윤", "웃음"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a cream knit cardigan over a white blouse. She laughs openly at something off to the side with her shoulders raised,

one hand lifted near her collarbone. The square frame is a shoulder-up view from a cafe table at her seated height, her face and hand in the middle.

Blurred cups and a window with morning traffic behind her. Soft window daylight from the left, warm bounce on her cheek. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "하윤은 밝은 사람으로만 보여야 대비가 삽니다. 치아가 보이는 열린 웃음과 어깨가 올라간 자세를 함께 적으세요."
    },
    {
      "id": "UP-CR-B24",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B24 · 하윤의 추궁",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_추궁", "업로드", "크랙", "반실사", "여사친", "하윤", "추궁"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a cream knit cardigan over a white blouse.

Her arms are crossed high over her chest, her chin is level and her eyes fix on the lens without blinking.

Shot head-on from opposite her, the picture squares her crossed arms and set mouth in the middle of the frame at standing height. A bare apartment wall and a hallway door sit behind her. Even overhead light,

a narrow shadow beneath her chin, nothing flattering. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "따뜻한 사람이 추궁할 때의 무서움을 노린 컷입니다. 정면 응시와 팔짱, 그리고 부드러운 빛을 빼는 세 가지가 핵심입니다."
    },
    {
      "id": "UP-CR-B25",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B25 · 부케를 들고 우는 하윤",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["하윤_울음", "업로드", "크랙", "반실사", "여사친", "하윤", "울음", "예식장"],
      "body": `${SEMI_HEAD}${B_HAYUN}, wearing a white satin wedding gown with a high neckline.

Tears run down both cheeks and her mouth is pulled into a broken shape while she clutches a bouquet of white roses against her waist with both hands.

The square crop is a waist-up frame from a little below her eye line, her wet face centred, the ceremony arch and seated guests blurred behind.

Warm chandelier light, wet highlights on her lashes and cheeks. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "우는 얼굴은 눈물과입 모양을 따로 적어야 무너지지 않습니다. 부케를 허리 앞에 두면 손이 안정되고 흰 꽃이 얼굴을 받쳐 줍니다."
    },
    {
      "id": "UP-CR-B26",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B26 · 민재의 눈치 없는 웃음",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["민재_웃음", "업로드", "크랙", "반실사", "여사친", "민재", "웃음", "사무실"],
      "body": `${SEMI_HEAD}${B_MINJAE}.

He grins wide with his eyes squeezed nearly shut and leans an elbow on the top of a monitor, his other hand holding a lanyard.

The frame is square and taken from a desk away at his standing height,

his laughing face and raised elbow in the middle.

Rows of desks and pinned pages fall behind him. Flat daytime office light, a bright reflection on the monitor glass.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "민재는 타이밍이 틀린 밝음으로 존재감을 냅니다. 눈이 거의 감길 만큼 웃는 표정과 모니터에 기대는 자세를 함께 쓰면 캐릭터가 살아납니다."
    },
    {
      "id": "UP-CR-B27",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B27 · 목격자가 된 순간의 민재",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["민재_당황", "업로드", "크랙", "반실사", "여사친", "민재", "당황", "사무실"],
      "body": `${SEMI_HEAD}${B_MINJAE}.

He has stopped mid-step with one foot lifted and one hand raised palm-out, his mouth open and his eyes wide toward something beyond the right edge of the frame.

The shot is square from the corridor at his chest height, his halted body in the centre and a glass door frame crossing behind him.

A photocopier and a water cooler sit blurred in the background. Cool corridor light above, a warm office glow through the glass.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "발을 반쯤 든 자세를 명시해야 멈춘 순간이 됩니다. 시선은 화면 오른쪽 밖으로 빼서 목격 대상을 프레임 안에 넣지 않았습니다."
    },
    {
      "id": "UP-CR-B28",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B28 · 3년 만의 인사, 도윤의 미소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["도윤_미소", "업로드", "크랙", "반실사", "여사친", "도윤", "미소"],
      "body": `${SEMI_HEAD}${B_DOHYUN}.

He gives a small polite smile with his head slightly bowed and one hand resting on the back of a cafe chair. The square view is a waist-up frame from across the table at his standing height, his face and hand in the centre with the pastry counter softly out of focus behind. Warm interior light from pendant lamps,

a cool grey daylight from the front windows.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "정중하지만 온도가 낮은 미소입니다. 고개를 살짝 숙이게 해야 예의로 읽히고, 긴 코트가 인물의 격을 만들어 줍니다."
    },
    {
      "id": "UP-CR-B29",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B29 · 이사 제안의 진짜 이유, 도윤의 냉소",
      "category": "반실사",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["도윤_냉소", "업로드", "크랙", "반실사", "여사친", "도윤", "냉소"],
      "body": `${SEMI_HEAD}${B_DOHYUN}.

Only one corner of his mouth lifts while his eyes stay cold and steady on the lens, his chin slightly raised and one hand in his coat pocket.

The shot is a square three-quarter from a step to his left,

his mouth and eyes in the centre of the frame.

A bare glass office wall and a dark corridor sit behind him. Cool overhead light from one side, the other side of his face left in shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "한쪽 입꼬리만 올리는 냉소입니다. 눈은 차갑게 두고 입만 웃기는 대비를 한 문장 안에 넣어야 표정이 흐려지지 않습니다."
    },
    {
      "id": "UP-CR-B30",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B30 · 비 오는 골목, 편의점 불빛",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["골목_밤", "업로드", "크랙", "반실사", "여사친", "배경", "골목", "비"],
      "body": `${SEMI_HEAD}a narrow Seoul back alley at night in heavy rain,

seen from a standing eye-height position at one end,

the lens level and still.

The convenience-store front on the left throws a wide pane of white light across the wet asphalt, its sign blurred by the downpour,

and a shallow puddle in the foreground holds a second copy of that glow. Air-conditioner units, a stack of crates and a sagging awning line the walls.

The square crop keeps the storefront and the puddle in the middle,

with dark sky above and pavement below. Cold white store light against the blue of the night, one warm bulb deeper in the alley. The frame holds only the storefront, the puddle and the wet asphalt.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "인물 없이 골목만 있는 배경 컷입니다. 젖은 아스팔트의 반사를 한 문장으로 따로 적으면 밤 거리의 깊이가 생깁니다. 화면 비율만 16:9로 바꿔도 그대로 쓸 수 있습니다."
    },
    {
      "id": "UP-CR-B31",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B31 · 반높이 창 하나뿐인 반지하",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["방_반지하", "업로드", "크랙", "반실사", "여사친", "배경", "반지하", "방"],
      "body": `${SEMI_HEAD}the inside of a basement studio flat seen from the kitchen end, the lens at standing height and the room small enough to hold in one square frame.

A half-height window at the back lets in grey street light over the top of a low shelf, the ceiling sits close above,

and the vinyl floor carries the worn path between the mattress and the sink.

A folded blanket, a small desk with a lamp and a wall clock fill the rest.

A square crop centres the window and the desk.

Weak daylight from the window, one warm lamp on the desk, most of the room in soft shadow.

The rest of the frame is the bare room: the mattress, the sink and the ceiling close above.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "반지하의 답답함은 천장 높이와 반높이 창으로 만듭니다. 낮은 천장과 창틀을 한 프레임에 넣어야 공간이 읽힙니다."
    },
    {
      "id": "UP-CR-B32",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B32 · 마감 30분 전의 편집부",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["사무실_편집부", "업로드", "크랙", "반실사", "여사친", "배경", "사무실", "야간"],
      "body": `${SEMI_HEAD}a webtoon editorial office at night, seen from the doorway down the length of the room, the lens level with the monitors.

Every desk is lit by its own screen, cups and page proofs crowd the surfaces, one desk lamp burns at the far end and the ceiling strip is switched off. Chairs are pushed back at odd angles, a whiteboard of deadlines hangs on the wall and a printer blinks green in the corner.

The square frame keeps the brightest monitor and the aisle in the centre. Cold blue screen light against one warm desk lamp, deep shadow between the desks. The aisle between the desks stays clear from the doorway to the far lamp.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "야간 편집부는 모니터 빛만으로 그립니다. 천장등을 끄고 화면 빛과 한 개의 스탠드만 남기면 마감 직전의 피로가 그대로 전달됩니다."
    },
    {
      "id": "UP-CR-B33",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B33 · 하윤의 결혼식 홀",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["예식장_홀", "업로드", "크랙", "반실사", "여사친", "배경", "예식장", "홀"],
      "body": `${SEMI_HEAD}an empty wedding hall seen from the back of the aisle, the lens at standing height in the centre.

Two long rows of dressed chairs lead toward an arch of white roses and eucalyptus,

a red carpet runs between them and tall windows on the right hold the afternoon. Chandeliers hang low and warm,

and the far doors stand open onto a lit lobby.

The square crop keeps the arch and the carpet in the middle, with the ceiling above and the aisle below.

Warm chandelier light over the seats, cooler daylight from the windows on one side. The rows of chairs, the red carpet and the rose arch fill the frame.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "빈 예식장은 의식 전의 고요를 만듭니다. 흰 꽃과 따뜻한 샹들리에만 남기고 하객을 넣지 않으면 곧 열릴 사건이 더 크게 느져집니다."
    },
    {
      "id": "UP-CR-B34",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B34 · 주인 없는 원룸",
      "category": "반실사",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["방_원룸", "업로드", "크랙", "반실사", "여사친", "배경", "원룸", "빈방"],
      "body": `${SEMI_HEAD}a one-room flat seen from just inside the front door,

the lens at chest height and tilted slightly down. Two pairs of shoes sit side by side on the entrance mat, one a woman's sneakers and one a man's,

and beyond them the room is tidy and empty of people with a made bed, a low table and a lamp switched on.

A jacket hangs over the back of a chair and a phone charger trails across the floor. The square frame holds the shoes and the open room in the centre.

Warm lamp light from the far corner,

cool light from the hallway behind the camera. The entrance mat, the two pairs of shoes and the tidy room fill the frame.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "현관 신발 두 벌만으로 관계를 말하는 컷입니다. 방 안을 비우고 신발을 중앙에 두면 누가 있는지가 아니라 누가 있었는지가 보입니다."
    },
    {
      "id": "UP-CR-B35",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B35 · 6조 위에 번진 잉크",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_계약서", "업로드", "크랙", "반실사", "여사친", "소품", "계약서"],
      "body": `${SEMI_HEAD}a tight overhead view of two A4 pages lying slightly out of alignment on a dark wooden desk, the lens directly above the paper. Seven numbered clauses are printed in plain type, the sixth is blurred where water has soaked the ink into a grey halo,

and a hand's shadow falls across the lower third without the hand itself entering the frame.

A red pen lies parallel to the page edge and a glass of water stands at the top of the frame.

The square crop keeps the smeared clause in the exact centre. Warm desk-lamp light from the left, the right side of the paper in shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "계약서 소품은 한글 대신 타이포 합성을 전제로 만든 컷입니다. 여섯 번째 줄의 번진 잉크만 선명하면 내용을 몰라도 서사가 전달됩니다."
    },
    {
      "id": "UP-CR-B36",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 B36 · 10년 된 가죽 팔찌",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_팔찌", "업로드", "크랙", "반실사", "여사친", "소품", "팔찌", "손목"],
      "body": `${SEMI_HEAD}an extreme close view of a woman's left wrist resting on a dark desk,

the lens a hand's width above it.

A thin old leather bracelet sits around the wrist with a hand-stitched repair visible along one edge, the leather cracked and darkened with wear, and a faint red ink stain shows on the ring finger just beside it. The grey cuff of a hoodie is pushed back above the bracelet.

The square frame holds the bracelet and the ink stain in the centre,

the desk grain running behind.

Warm lamp light from above and a touch of cool daylight on the leather.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${SEMI_TAIL}`,
      "description": "이 작품의 유일한 과거 소품입니다. 꿰맨 자국과 손목의 빨간 잉크를 함께 잡아야 10년과 현재가 한 컷에 겹칩니다."
    },
    {
      "id": "UP-CR-C01",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C01 · 영주가 처음 연 장부",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_장부", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "장부", "회계실"],
      "body": `${ROFAN_HEAD}a close view down onto a steward's desk in a cold stone room, the lens just above the table edge.

An open leather ledger lies flat with columns of figures in brown ink and one line at the bottom still blank,

hardened candle wax has pooled along the spine,

and a quill rests across an ink bottle with its nib dark. A small window at the top of the frame is frosted with ice on the inside,

daylight coming through it thin and pale.

The square crop holds the blank line and the ink bottle in the centre.

Grey morning light from the window, one candle stub still warm on the left. The frame holds only the ledger, the ink bottle and the frosted window.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 1컷. 마지막 줄이 비어 있는 장부가 이 작품의 반복 장치입니다. 촛농이 굳은 자국과 서리 낀 창을 함께 두면 추운 회계실이 한 번에 전달됩니다."
    },
    {
      "id": "UP-CR-C02",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C02 · 장부 두 권을 안은 미라",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_미라", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "미라"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

She stands in a stone doorway holding two thick ledgers against her chest with both arms crossed over them,

her spectacles catching a hard line of light,

her chin level and her mouth set. Cool dawn light comes from behind her so her shoulders and the ledger edges glow while her face stays in soft shade.

The picture holds her from the top of the head to the elbow at close range,

the two ledgers and her shaded face centred while the corridor sinks into darkness behind. A faint ink smudge shows on the middle finger of the hand that grips the top ledger.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2컷. 미라는 숫자부터 말하는 사람이라 장부를 방패처럼 안게 했습니다. 역광으로 얼굴을 반쯤 가리면 첫 등장의 인상이 강해집니다."
    },
    {
      "id": "UP-CR-C03",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C03 · 새벽 안개 속 무너진 북쪽 성벽",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_성벽", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "성벽"],
      "body": `${ROFAN_HEAD}a wide view of the north wall of a border castle at dawn, the lens at the foot of the wall looking up along its length. Thirty paces of the parapet have fallen in,

broken merlons lean into the gap and fresh timber scaffolding is propped against the stone,

a single knight standing small on the remaining walkway with his cloak hanging still.

Mist covers the ground behind the wall and the sky above is flat and colourless.

The square crop keeps the breach and the lone figure in the centre, empty mist above and rubble below.

Cold blue dawn light,

one pale gold edge along the top of the intact wall.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3컷. 30보의 붕괴를 한 장에 담으려면 성벽을 비스듬히 눕혀 길이를 보여 주고, 기사를 작게 두어 규모를 대비시킵니다."
    },
    {
      "id": "UP-CR-C04",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C04 · 강둑처럼 깔린 30보의 돌",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_붕괴", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "붕괴", "비"],
      "body": `${ROFAN_HEAD}a night view from the top of a broken castle wall looking down at its own collapse,

the lens level and close to the edge. Blocks of stone lie in a long fan across the ground below like a riverbank of rubble,

rain shining on every face of them, and torchlight climbs from the foot of the pile where a few small figures move.

The gap in the wall frames the scene, its torn edge dark in the foreground. The square crop keeps the fallen stones and the torches in the middle. Cold blue night rain lit by orange torchlight from below,

one pale reflection on the wet stone.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-1컷. 무너진 돌을 강둑에 비유한 문장을 그대로 살렸습니다. 횃불을 아래쪽에 두면 밤이 어두워도 규모가 읽힙니다."
    },
    {
      "id": "UP-CR-C05",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C05 · 성문 앞 마흔 명의 횃불",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_난민", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "난민", "성문"],
      "body": `${ROFAN_HEAD}a view from the inside of a closed castle gate along the top of the wall,

the lens looking down over the parapet at the crowd outside. Forty torches burn in the rain below, wet cloaks huddle in a loose line,

an adult hand holds a child's hand at the front and a cart with a torn cover stands at the back.

The gate's iron bands cross the foreground,

the wall's stone lip runs along the bottom of the frame.

The square crop keeps the torches and the child in the centre. Rainy night with warm torchlight from below and cold blue night light above the crowd.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-2컷. 성벽 안쪽에서 내려다보는 시점이 핵심입니다. 성문 철제 띠를 전경에 두면 문이 닫혀 있다는 사실이 시점만으로 전달됩니다."
    },
    {
      "id": "UP-CR-C06",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C06 · 열린 곡창의 자물쇠",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_열쇠", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "곡창", "열쇠"],
      "body": `${ROFAN_HEAD}a close view of a granary lock at night, the lens level with the hasp.

A heavy iron key stands already turned in the open lock, the shackle hanging free, and an ink-stained hand rests on the wood above it with rain running over the knuckles. Drops bead on the iron and fall from the key's bow,

a lantern hangs out of focus at the top of the frame and throws a warm circle on the wet planks. The square crop holds the open lock and the hand in the centre.

Warm lantern light against the cold blue of the rain.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 2-3컷. 자물쇠가 이미 열려 있다는 반전은 열쇠가 돌아간 상태를 보여 주는 것으로 끝냅니다. 젖은 나무와 철의 반사를 따로 적으세요."
    },
    {
      "id": "UP-CR-C07",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C07 · 반쯤 서 있는 성벽이 보이는 응접실",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_응접실", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "응접실"],
      "body": `${ROFAN_HEAD}an empty reception room in a border castle,

seen from the doorway at standing height. A tall window at the back shows the north wall half rebuilt beyond it,

new timber bracing pale against old stone.

A cold cup of tea sits on a low table beside a folded map, and a dark green riding cloak is thrown over the back of a chair as if someone has just left.

Dust hangs in the afternoon light. The square crop keeps the window and the chair in the centre. Low warm afternoon sun through the window, long shadows across the stone floor. The frame holds only the window,

the cold cup and the empty chair.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3-1컷. 성벽이 반쯤 서 있는 모습을 창으로 보여 주면 방 안의 식은 차와 대비됩니다. 걸친 망토 하나로 방금 전의 사람을 암시합니다."
    },
    {
      "id": "UP-CR-C08",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C08 · 서류를 든 이자벨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지만화_이자벨", "업로드", "크랙", "로판웹툰체", "몰락영지", "프롤로그", "이자벨"],
      "body": `${ROFAN_HEAD}${C_ISABEL}.

She stands just inside a reception room with a folded document in one hand and a rolled map in the other,

her shoulders square and her face cool and unreadable. The square frame is a waist-up view from a step away at her height, her hands and face in the middle, the tall window and a stone wall behind her.

Late afternoon light comes through the window at an angle and puts a hard edge along one side of her jaw and the folded paper. A signet ring shows on her right hand.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "프롤로그 3-2컷. 이자벨은 감정이 아니라 조항으로 말하는 사람입니다. 접힌 서류와 만 지도를 양손에 나눠 들려 거래의 사람임을 보여 줍니다."
    },
    {
      "id": "UP-CR-C09",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C09 · 사슬갑 차림의 율리안",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_무표정", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "무표정"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He stands at ease with his arms straight at his sides and his feet apart, grey eyes level on the viewer and his mouth closed.

The shot is square and taken from a step away at his chest height,

his mended right shoulder pad and scarred face both in the frame,

the dark stone of a guardroom behind him. A rack of spears and a narrow arrow slit sit out of focus at the edges.

Torchlight from the left draws a hard line down the chainmail and leaves the right side of his face in shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "기본 표정 카드. 수선한 오른쪽 어깨 패드를 프레임에 넣어야 이 인물의 과거가 보입니다. 횃불은 왼쪽에 두어 흉터가 읽히게 하세요."
    },
    {
      "id": "UP-CR-C10",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C10 · 성벽 위의 경계",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_경계", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "경계", "야간"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He stands on the castle wall at night with one hand resting on the grip of his sword and his body turned half away, his head kept toward the lens while his eyes watch the dark beyond the merlons.

The camera is square and pulled back to the waist, so the wall walk and the torch bracket beside him sit in the frame with him at its centre. Rain has darkened his cloak and beads on the chainmail. Cold blue night beyond the wall,

warm torchlight close on his left side.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "경계하는 사람은 몸과 시선을 따로 둡니다. 손을 검 자루에 올리고 고개만 이쪽으로 두어야 밤 성벽의 긴장이 생깁니다."
    },
    {
      "id": "UP-CR-C11",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C11 · 제가 부족해서 (미안)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_미안", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "미안"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

His head is bowed about a third of the way down, his eyes coming up to the lens from under his brow,

and one hand is pressed flat over the mend on his right shoulder as if holding himself in place.

The square crop is a chest-up view taken from slightly below so the bowed head reads clearly,

the grey stone of the account room behind him softened by a low fire. Warm firelight from one side,

a cool shaft of daylight across the scar on his cheek.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "사과하는 사람의 시선은 아래에서 위로 옵니다. 고개를 숙이되 눈은 유저에게 두게 하고, 어깨 패치에 손을 얹어 자책을 몸짓으로 만들었습니다."
    },
    {
      "id": "UP-CR-C12",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C12 · 명령만 주십시오 (결의)",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_결의", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "결의"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He kneels on one knee with his right hand pressed flat over his heart and his head lifted to the viewer,

his cloak spread across the stone behind him.

The square frame is a full view taken from a few steps away at standing height, his kneeling figure in the centre and the repaired north wall rising behind him under a pale sky. Banners hang slack from the wall and loose stones lie along its foot.

Flat grey morning light with a thin gold edge on the wall's top.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "서약 장면입니다. 한쪽 무릎과 오른손 가슴, 두 요소가 동시에 보여야 맹세로 읽힙니다. 성벽을 배경에 두어 맹세의 대상이 영지임을 밝힙니다."
    },
    {
      "id": "UP-CR-C13",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C13 · 처음 웃은 날",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_미소", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "미소"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

A very small smile pulls at one corner of his mouth and the diagonal scar on his left cheek bends with it,

while his grey eyes stay steady and a little warmer than usual. The square crop is a close waist-up view from straight on at his height, his scarred face in the middle with the blurred edge of a courtyard and a stack of new timber behind him.

Soft late-day light through a gateway from the left, his right side in gentle shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "웃음이 흉터를 따라 굽는 것이 이 컷의 전부입니다. 입꼬리는 작게, 눈은 조금만 풀리게 해야 과묵한 인물이 무너지지 않습니다."
    },
    {
      "id": "UP-CR-C14",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C14 · 붕대를 감은 왼팔",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["율리안_부상", "업로드", "크랙", "로판웹툰체", "몰락영지", "율리안", "부상"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He sits on a plain chair with his chainmail pulled down to his waist,

a bandage wrapped from his left shoulder to his forearm with a dark stain soaking through the linen, and his right hand resting on his knee. Squared on his injured side,

the picture holds his bandaged arm and lowered chainmail in the middle,

a candle and a closed ledger on the table beside him. Warm low light from the table and cold daylight from behind, dust in the air.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "부상 컷은 상처보다 붕대의 상태로 보여 줍니다. 갑옷을 벗어 어깨를 드러내는 대신 허리까지 내린 사슬갑으로 처리해 수위를 지켰습니다."
    },
    {
      "id": "UP-CR-C15",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C15 · 장부를 끼고 선 미라",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_무표정", "업로드", "크랙", "로판웹툰체", "몰락영지", "미라", "무표정"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

She stands with a ledger tucked under one arm and the other hand resting on its cover, her round spectacles centred and her mouth in a straight line.

The shot is a square waist-up view from directly in front at her height, her face and the ledger in the middle,

a shelf of bound accounts and a narrow window behind her. Cool day light from the window, one warm candle at the edge of the frame. A line of ink on her right middle finger shows against the pale cover.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "미라의 기본값은 장부를 끼고 서 있는 자세입니다. 안경은 반드시 둥근 금속테로, 각진 테가 나오면 폐기해야 합니다."
    },
    {
      "id": "UP-CR-C16",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C16 · 안경 너머의 의심",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_의심", "업로드", "크랙", "로판웹툰체", "몰락영지", "미라", "의심"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

She looks up over the top of her spectacles with her head tilted a little down,

one finger held on a line of an open ledger on the table in front of her. The camera is square and close,

a chest-up view from the other side of the table at her seated height, her eyes and the pointing finger both in the frame. Rows of figures run under her hand and a cold cup sits at the edge.

Low warm low light from the right, cold daylight from the window on the left picking out the lenses.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "의심은 눈과 손가락 두 곳에서 나옵니다. 안경 너머로 보는 구도는 고개를 조금 숙여야 렌즈에 눈이 가리지 않습니다."
    },
    {
      "id": "UP-CR-C17",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C17 · 장부를 덮고 한숨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_한숨", "업로드", "크랙", "로판웹툰체", "몰락영지", "미라", "한숨"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

She has closed the ledger with both hands flat on its cover and her eyes shut, her shoulders dropping, a single candle burning low beside her elbow.

Seen slantwise past a stack of cut paper,

the frame holds her closed book and tired face while the shuttered window sits in darkness beyond. Warm low light from the near side, everything beyond it falling into brown shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "한숨은 눈을 감고 어깨를 내리는 것으로 충분합니다. 장부 두 손을 덮게 해서 일이 끝난 순간임을 보여 주세요."
    },
    {
      "id": "UP-CR-C18",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C18 · 영주님은 하십니다 (냉소)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_냉소", "업로드", "크랙", "로판웹툰체", "몰락영지", "미라", "냉소"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

One corner of her mouth lifts while the rest of her face stays flat,

and she pushes her spectacles up the bridge of her nose with one finger,

the ledger held against her hip in the other hand.

The picture takes her from the side,

one shoulder nearer the lens, with her face and the finger on her spectacles held in the centre and the shelves blurred behind.

Cool daylight from the right, a dim warm lamp behind the shelves.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "냉소는 입꼬리 한쪽과 안경을 고치는 손으로 나눠 표현합니다. 두 동작을 함께 쓰면 표정이 과장되지 않습니다."
    },
    {
      "id": "UP-CR-C19",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C19 · 계산이 틀린 날의 당황",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["미라_당황", "업로드", "크랙", "로판웹툰체", "몰락영지", "미라", "당황"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

Her hand has stopped above an open ledger with the quill still in it, her eyes gone wide behind the round lenses and her mouth slightly open, one blank line waiting under the nib. The square frame is a close view from across the desk at her seated height, her still hand and startled face both in the middle,

a stack of cut paper and an ink pot around them. Warm low light from the left, a cool blue edge from the window on the right.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "계산이 틀렸다는 사실은 멈춘 손과 빈 줄로 보여 줍니다. 얼굴만 놀라게 하면 장면이 약해집니다."
    },
    {
      "id": "UP-CR-C20",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C20 · 파견 첫날의 소피아",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_무표정", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "무표정"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

She stands in the middle of a bare courtyard with her hands loose at her sides and her chin up, her violet eyes fixed on the viewer, her face held perfectly still. The square frame is a knee-up view from a few steps away at her height,

her small figure in the centre and the castle gate rising behind her. A travelling satchel sits at her feet and the silver part in her bob catches the light.

Flat grey daylight, cold and even, with one faint blue shimmer at her fingertips.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "파견 첫날은 감정을 지운 얼굴로 시작합니다. 오른쪽 가르마와 왼쪽 귀의 별 귀걸이를 반드시 프레임 안에 두어야 다른 마법사와 구분됩니다."
    },
    {
      "id": "UP-CR-C21",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C21 · 3년 뒤 망한다고 (비웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_비웃음", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "비웃음"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

Her arms are folded and her chin is lifted toward the viewer, one eyebrow arched and her mouth curled on one side, while a thin blue afterglow curls around the fingers of her upper hand. Shot a little under her chin so the lifted head reads, the crossed arms and curled mouth fill the middle,

the cracked inner wall behind. Cold daylight from one side,

a faint blue bounce from her own hand onto her chin.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "비웃음은 턱을 드는 것만으로 절반이 완성됩니다. 손끝의 푸른 잔광을 손등 쪽에 두면 마법사라는 정보가 표정과 함께 전달됩니다."
    },
    {
      "id": "UP-CR-C22",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C22 · 안 질리네요 (호기심)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_호기심", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "호기심"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

She leans forward over a table with both elbows planted and her chin nearly on her hands, eyes bright and wide,

the blue glow at her fingertips brightening with her interest.

The square frame is a chest-up view from across the table at her seated height, her tilted face in the middle,

candle and scattered papers blurred in the foreground. Warm low light from below her chin, a cool blue reflection on the table edge.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "호기심은 몸이 앞으로 나가는 것으로 먼저 보여 줍니다. 팔꿈치를 탁자에 붙이고 턱을 손 가까이 두면 눈이 반짝이는 인상이 살아납니다."
    },
    {
      "id": "UP-CR-C23",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C23 · 안전한 선택 (지루함)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_지루함", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "지루함"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

She sits sideways in a chair with one cheek propped on her palm, her eyes half closed and her mouth slack as if a yawn is on its way, the fingertips of her other hand drumming on the armrest without any glow. The square crop is a waist-up view from across the room at her seated height, her slumped posture in the middle,

the account room's stacked ledgers behind. Dull afternoon light from a high window, long shadows on the floor.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "지루함은 손끝의 잔광을 꺼 버리는 것으로 표현했습니다. 볼에 손을 대고 몸을 비스듬히 두면 표정을 세게 하지 않아도 권태가 보입니다."
    },
    {
      "id": "UP-CR-C24",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C24 · 전쟁 전날의 진지한 얼굴",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_진지", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "진지"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

Her face has lost its smirk and her eyes are steady and dark, her back straight and both hands folded on the table in front of her, the blue glow gone from her fingers. The square frame is a chest-up view from directly in front at her seated height, her still face centred,

a map and two candles on the table below her. Low light from one side, the rest of the war room in shadow.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "이 컷에서는 잔광이 꺼져 있어야 합니다. 존댓말로 돌아간 얼굴, 즉 장난을 내려놓은 표정과 곧은 등을 함께 지시하세요."
    },
    {
      "id": "UP-CR-C25",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C25 · 연장하겠습니다 (미소)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소피아_미소", "업로드", "크랙", "로판웹툰체", "몰락영지", "소피아", "미소"],
      "body": `${ROFAN_HEAD}${C_SOFIA}.

She signs a single sheet on the desk with a quill,

her head tilted down toward the paper while her eyes come up to the viewer with a small satisfied smile. Leaning in over the desk edge, the view keeps the signed sheet and her face together in the middle,

with a tower seal and a candle beside them. Warm low light on the paper, cool daylight on the side of her face.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "연장 서명 장면입니다. 손과 얼굴이 동시에 보이게 구도를 잡아야 서명하는 사람이라는 사실이 전달됩니다. 봉랍과 탑의 인장을 곁들였습니다."
    },
    {
      "id": "UP-CR-C26",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C26 · 제가 파는 건 때입니다 (베른의 웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_웃음", "업로드", "크랙", "로판웹툰체", "몰락영지", "베른", "웃음"],
      "body": `${ROFAN_HEAD}${C_BERN}.

He laughs with his mouth wide open and his gap teeth showing,

one hand lifting a small brass scale by its ring while the other rests on a sack of grain.

The frame holds him from the waist up beyond a grain sack,

his laughing face and the hanging scale at its centre,

shutters closed behind. Warm morning light through the stall's awning, dust in the air.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "베른은 웃음이 먼저 나오는 계산기입니다. 벌어진 앞니와 저울을 한 프레임에 두면 인물 소개가 한 번에 끝납니다."
    },
    {
      "id": "UP-CR-C27",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C27 · 저울을 드는 손 (계산)",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_계산", "업로드", "크랙", "로판웹툰체", "몰락영지", "베른", "계산"],
      "body": `${ROFAN_HEAD}a close view of a merchant's hand holding a small brass scale level, the lens at chest height across a grain sack.

Three brass rings sit on the fingers, the scale's chains are drawn tight and its pans hang perfectly even,

and the blurred bulk of a grain sack fills the right of the frame.

In the background his face is out of focus with his eyes narrowed in calculation.

Warm awning light from above, gold highlights on the brass.

The square crop keeps the hand and the balance point in the centre.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "계산하는 사람은 눈이 아니라 손으로 보여 줍니다. 수평이 맞은 저울과 반지 세 개를 함께 잡으면 장사꾼의 성격이 한 컷에 담깁니다."
    },
    {
      "id": "UP-CR-C28",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C28 · 외상은 안 됩니다 (곤란)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["베른_곤란", "업로드", "크랙", "로판웹툰체", "몰락영지", "베른", "곤란"],
      "body": `${ROFAN_HEAD}${C_BERN}.

His smile has gone tight and he spreads one empty palm toward the viewer while the other lowers the brass scale onto the counter,

his shoulders lifted in apology. The square crop is a chest-up view from across the stall at his height, the raised palm and his closed smile in the middle.

Sacks and a ledger-weighted board sit at the edges of the frame. Flat daylight under the awning, a shadow line across his chest.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "거절하는 장사꾼의 손바닥은 비어 있어야 합니다. 저울을 내려놓는 동작을 함께 적으면 거래가 끝나는 순간이 됩니다."
    },
    {
      "id": "UP-CR-C29",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C29 · 조항을 읽는 이자벨",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_무표정", "업로드", "크랙", "로판웹툰체", "몰락영지", "이자벨", "무표정"],
      "body": `${ROFAN_HEAD}${C_ISABEL}.

She reads a folded document held open in both hands,

her eyes moving down the page and her face giving nothing away, her signet ring bright against the paper.

Watching her from the far end of the reception room,

the document and her face stay in the middle with the tall window and stone sill behind.

Cool afternoon daylight from the window, a warm fire at the edge of the frame.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "조항을 읽는 얼굴에는 감정이 없어야 합니다. 문서를 양손에 펼치게 해 손가락이 자연스럽게 보이도록 했습니다."
    },
    {
      "id": "UP-CR-C30",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C30 · 그 성벽은 제 이름으로 (비웃음)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_비웃음", "업로드", "크랙", "로판웹툰체", "몰락영지", "이자벨", "비웃음"],
      "body": `${ROFAN_HEAD}${C_ISABEL}.

Her face stays forward and still while her eyes slide to the side of the frame toward the half-built wall, one eyebrow lifting a fraction and her lips pressing into a thin line. The square crop is a chest-up view from a step to her right,

her turned eyes and closed mouth in the middle,

the window with the wall beyond it at the edge of frame. Cold daylight from that side, warm shadow on the other.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "시선만 성벽 쪽으로 돌리는 비웃음입니다. 고개를 돌리지 않아야 영주 앞에서 예의를 지키는 사람으로 보입니다."
    },
    {
      "id": "UP-CR-C31",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C31 · 다음엔, 명의 없이 (호의)",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "1:1 (1024×1024)",
      "tags": ["이자벨_호의", "업로드", "크랙", "로판웹툰체", "몰락영지", "이자벨", "호의"],
      "body": `${ROFAN_HEAD}${C_ISABEL}.

She holds out a single sealed letter with one hand, her shoulders lowered and her mouth eased into something close to comfort for the first time,

her signet ring turned inward. Framed close from across the hearth, the letter and her eased face occupy the middle while the fireplace glows softly behind her shoulder.

Warm firelight from behind, a soft cool daylight on her hands.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "호의는 표정보다 어깨에서 먼저 나옵니다. 편지 한 장만 내밀게 하고, 반지가 안쪽으로 돌아간 손을 적으면 경계가 풀린 순간이 됩니다."
    },
    {
      "id": "UP-CR-C32",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C32 · 북쪽 30보가 무너진 성벽",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_성벽", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "성벽"],
      "body": `${ROFAN_HEAD}the north wall of a border castle seen from the courtyard, the lens at standing height and slightly below the wall's top. A thirty-pace stretch has collapsed into a low tumble of stone,

new timber props lean against the standing sections and rope lashings cross the gap,

the broken merlons casting short shadows on the walkway.

A wooden bucket and a mason's mallet sit at the foot of the wall. The square crop holds the breach and the timber in the centre,

empty sky above and the courtyard ground below. Cold morning light from the right,

grey stone with one pale gold highlight along the top edge.

The frame holds only the breach, the timber props and the courtyard stone.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "성벽 배경은 임시 목재와 밧줄로 보수 중임을 보여 줍니다. 무너진 부분을 정면에 두고 하늘을 비워 두면 1:1 크롭에서도 형태가 유지됩니다."
    },
    {
      "id": "UP-CR-C33",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C33 · 촛농이 굳은 회계실",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_회계실", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "회계실"],
      "body": `${ROFAN_HEAD}the inside of a castle account room,

seen from beside the door at standing height. A long oak table holds open ledgers, a chipped ink pot, three candles with wax frozen down their sides and a wooden counting board, while one chair lies tipped on its side and another is pushed back.

Shelves of bound accounts line the walls and a narrow window lets in grey light. The square crop keeps the table's centre and the tipped chair in the frame. Cold daylight from the window, warm low light on the paper, dust drifting between them.

The frame holds only the table, the tipped chair and the shelved accounts.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "회계실은 촛농과 넘어진 의자로 오래된 피로를 보여 줍니다. 장부·촛대·의자 세 가지를 한 프레임에 두었습니다."
    },
    {
      "id": "UP-CR-C34",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C34 · 문을 닫은 보리안 시장",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_시장", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "시장"],
      "body": `${ROFAN_HEAD}a small market street in a border town,

seen down its length at standing height. Most shutters are closed and barred, a few stalls stand half folded with empty crates beneath them, and two bundled figures walk away in the middle distance without turning. Mud and straw cover the cobbles, a handcart sits abandoned against a wall and torn notices flap on a post.

The square crop keeps the shuttered row and the two figures in the centre. Flat overcast morning,

cold and colourless with one warm lantern glow in a doorway.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "쇠퇴한 시장은 닫힌 셔터의 반복으로 만듭니다. 사람은 멀리 두 명만 두어 배경이 비지 않으면서도 주인공이 되지 않게 했습니다."
    },
    {
      "id": "UP-CR-C35",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C35 · 파종 전의 검은 흙",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_들판", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "들판"],
      "body": `${ROFAN_HEAD}an empty field outside a border town, seen from its edge at standing height. Fresh furrows run in long dark lines toward a low horizon,

clods of black earth turned up along them, and a wooden plough rests at the end of the row with its handles down.

A stone boundary wall and a bare tree mark the far edge, the sky wide and low above.

The square crop holds three furrows and the plough in the middle, with sky above and turned soil below.

Grey overcast light with a thin break of pale sun on the far field. The frame holds only the furrows, the plough and the wide pale sky.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "파종 전 들판은 이랑의 원근으로 깊이를 만듭니다. 쟁기와 돌담을 끝에 두면 척박한 땅의 규모가 한 컷에 담깁니다."
    },
    {
      "id": "UP-CR-C36",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C36 · 자물쇠가 열린 곡창",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_곡창", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "곡창"],
      "body": `${ROFAN_HEAD}the inside of a granary at night,

seen from the open door at standing height. The double doors stand wide with a lantern hung on one hinge,

throwing a moving circle of light across the plank floor, and empty sacks lie flattened in a row along the wall where grain should be stacked.

A few spilled kernels catch the light near the threshold and the loft ladder rises into darkness.

The square crop keeps the open door and the empty sacks in the centre. Warm lantern light close to the camera, cold blue night beyond the door. The frame holds only the open door, the lantern and the flattened sacks.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "빈 곡창은 바닥에 눕힌 자루로 보여 줍니다. 등불을 문 경첩에 걸어 빛의 방향을 만들면 어둠 속에서도 공간이 읽힙니다."
    },
    {
      "id": "UP-CR-C37",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C37 · 지하 창고의 장부 궤짝",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_창고", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "창고"],
      "body": `${ROFAN_HEAD}a stone cellar under a castle,

seen from the bottom of the stairs at standing height. A heavy iron-bound chest sits against the far wall with its lid closed and a small brass lock hanging open, dust thick on its top, while broken barrels and a coil of rope fill the corners. Cobwebs cross the low vault and a single candle in a holder stands on the floor beside the chest. The square crop holds the chest and the candle in the middle,

arch stones above and flagstones below. Warm low light close to the floor, cold damp shadow beyond it. The frame holds only the chest, the candle and the broken barrels.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "지하 창고는 궤짝의 자물쇠와 먼지로 봉인된 과거를 보여 줍니다. 촛불을 바닥에 두어 천장의 낮은 아치가 드러나게 했습니다."
    },
    {
      "id": "UP-CR-C38",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C38 · 연기와 깃발의 원경 전장",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_전장", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "전장"],
      "body": `${ROFAN_HEAD}a distant view of a battlefield from a ridge, the lens at standing height on the crest. Columns of smoke rise from a broken wall in the middle distance,

torn banners lean in the wind and small ranks of figures move across the field without any detail,

a burned cart and a fallen horse at the edge of the frame. The sky is heavy and low with the sun smothered behind it. The square crop keeps the smoke and the banners in the centre, sky above and scorched grass below.

Dull red light through smoke, cold blue shadows on the ridge.

Tasteful non-explicit framing, every garment stays fully in place and opaque. No gore. ${ROFAN_TAIL}`,
      "description": "전장은 원경으로만 씁니다. 연기·깃발·작은 행렬 세 가지로 규모를 만들고, 피나 시신은 넣지 않아 전연령 수위를 지켰습니다."
    },
    {
      "id": "UP-CR-C39",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C39 · 언덕 위의 낡은 영주관",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "1:1 (1024×1024)",
      "tags": ["영지_영주관", "업로드", "크랙", "로판웹툰체", "몰락영지", "배경", "영주관"],
      "body": `${ROFAN_HEAD}the seat of a border lordship on a low hill, seen from the road below at standing height. The old keep stands in grey stone with one repaired corner, its banners faded, and the account room's window glows faintly on the second floor while the rest of the building stays dark.

A switchback path climbs between bare trees and a low wall runs along the hill's shoulder. The square crop holds the keep and the lit window in the centre,

sky above and the road below. Cold dusk blue with one warm window glimmer and a thin band of dying gold on the horizon. The frame holds only the keep, the lit window and the bare trees.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "영주관 소개 컷입니다. 불이 켜진 회계실 창을 유일한 따뜻한 점으로 두면 이 영지에서 무슨 일이 벌어지는지가 암시됩니다."
    },
    {
      "id": "UP-CR-C40",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C40 · 마지막 줄이 빈 장부",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_장부", "업로드", "크랙", "로판웹툰체", "몰락영지", "소품", "장부"],
      "body": `${ROFAN_HEAD}a low view skimming along a dark oak table in a dim room, the lens almost level with the page. Three closed ledgers are stacked under one open volume,

its left page dense with ruled figures and its right page finishing on a single empty line.

A quill stands upright in a chipped pot beyond the book with one dried drop of ink on the wood,

and rain runs down a small window in the background.

The square frame keeps the empty line and the standing quill in the middle.

Warm firelight from the near side and cold rain light from the window meet across the paper. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "빈 마지막 줄은 이 작품의 상징입니다. 아래에서 위로 비추는 촛불 대신 위에서 내려오는 빛으로 잉크병의 검은 반사를 살렸습니다."
    },
    {
      "id": "UP-CR-C41",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C41 · 성벽 30보의 도면",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_도면", "업로드", "크랙", "로판웹툰체", "몰락영지", "소품", "도면"],
      "body": `${ROFAN_HEAD}a close view of a parchment plan unrolled on a table, the lens a hand's width above it. A long wall runs across the sheet in fine ink lines with a thirty-pace stretch marked in red and cross-hatched as damaged, a brass ruler and a pair of dividers lie across one corner,

and candle wax has stained the lower edge. The square crop keeps the red-marked breach and the dividers in the centre. Warm low light from the side, the parchment's grain and fold lines casting thin shadows.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
      "description": "도면은 붉은 표시가 읽혀야 합니다. 30보 구간을 빗금으로 표시하고 자와 컴퍼스를 겹쳐 두면 보수 계획이 한눈에 들어옵니다."
    },
    {
      "id": "UP-CR-C42",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 C42 · 아스펜의 밀랍 인장",
      "category": "로판웹툰체",
      "shot": "closeup",
      "ratio": "1:1 (1024×1024)",
      "tags": ["소품_인장", "업로드", "크랙", "로판웹툰체", "몰락영지", "소품", "인장"],
      "body": `${ROFAN_HEAD}an extreme close view of a wax seal on a folded letter,

the lens directly above it.

Dark red wax holds a clear impression of a crest, a ring with the same crest lying beside it in the frame, and the letter's edge shows a line of ink and a folded crease.

A candle stub burns beyond the seal with its light raking across the wax.

The square crop holds the seal and the ring in the exact centre.

Warm low light from the upper left, a cold blue window reflection on the seal's raised edge.

Tasteful non-explicit framing, every garment stays fully in place and opaque. ${ROFAN_TAIL}`,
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
      "tags": ["서아린엔딩_먼저차인사람", "업로드", "크랙", "반실사", "여사친", "엔딩", "SSR", "빈방", "계약서"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She stands alone in the middle of a room that has just been emptied, both forearms folded tight across two torn A4 pages held flat against her chest, her chin lifted, tears standing at her lower lids without falling, and both corners of her mouth pulled up at once.

The camera waits at her eye height three steps back,

and the upright frame takes in her hair, her shoulders and her knees, with air above her head and bare floorboards below, nothing important near an edge.

Pale rectangles mark where frames hung on the wall,

one floor lamp burns in the corner and a rolled mattress leans by the door.

Cool blue evening shade fills the room while the lamp lays a single warm patch across her shoulder. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 인물을 화면 가운데 띠에 두고 위아래 여백을 넓게 남겨 어느 쪽도 잘리지 않게 했습니다. 찢은 종이를 가슴에 안은 팔이 얼굴을 가리지 않는지, 눈물이 실제로 떨어지지 않는지 확인하세요."
    },
    {
      "id": "UP-CR-BE02",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE02 · 다시, 골목에서",
      "category": "반실사",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_다시골목", "업로드", "크랙", "반실사", "여사친", "엔딩", "SR", "골목", "비", "우산"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She stands in a narrow Seoul alley at night with a black umbrella held open in her right hand,

the canopy tipped toward the near side of the frame so her left shoulder stays dry and rain runs off the far rim.

The camera is set at chest height across the lane,

and the vertical crop runs from her hair down to her wet boots,

with dark sky above and clear pavement below.

The shoulder of a second person in a dark coat enters at the lower left as a soft out-of-focus shape with only the coat shoulder visible.

A convenience-store front throws a wide white rectangle over the asphalt, its sign blurred by the downpour, and a puddle takes a second copy of that glow. Cold white store light against the blue night. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 우산살과 신발이 위아래 여백 안에 들어오도록 전신을 조금 줄여 잡는 편이 안전합니다. 화면 아래 왼쪽 어깨는 흐린 실루엣으로만 두어 두 사람 구도가 인물 오류로 번지지 않게 했습니다."
    },
    {
      "id": "UP-CR-BE03",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE03 · 8조",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_8조", "업로드", "크랙", "반실사", "여사친", "엔딩", "R", "이면지", "동그라미"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She sits at a small desk under a half-height window and leans over the back of a folded contract, writing one line with a red pen while her left hand holds the paper flat, the old repaired leather bracelet showing at her wrist.

The lens looks down over her shoulder from just above her hair,

and the portrait frame holds the page, her hands and the fall of her bangs inside generous margins,

with the desk surface at the bottom edge and the wall above her back left empty. At the end of the written line she has drawn a small circle in the same red ink.

Grey street light comes down through the half-height window,

a mug and a stack of paper sit at the side,

and the rest of the room stays in soft shadow. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 손과 종이가 아래쪽 2/3 안에 오도록 내려 잡아 위쪽에 제목을 얹을 여백을 남겼습니다. 빨간 펜 선과 작은 동그라미가 같은 색으로 읽히는지, 팔찌가 왼손목에 있는지 확인하세요."
    },
    {
      "id": "UP-CR-BE04",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE04 · 계약 연장",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_계약연장", "업로드", "크랙", "반실사", "여사친", "엔딩", "R", "복도", "문손잡이"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

She has stopped in a narrow apartment corridor with her right hand on the door handle,

the door already half open onto warm light,

and her head turned back over her shoulder toward the lens.

The camera stands in the corridor behind her at shoulder height,

and the portrait crop runs from her hair to her calves,

with the door frame inside the picture and clear space above her head. A shoe rack,

a wall switch and a hanging coat fill the near wall, and the open door lays a wedge of warm lamplight across the floor and up her cheek.

The corridor behind her falls into cool shadow. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 문틀과 복도 벽이 가장자리를 감싸 안전 여백 역할을 합니다. 뒤돌아보는 각도에서 눈동자가 카메라를 향하는지, 손이 손잡이를 실제로 잡고 있는지 확인하세요."
    },
    {
      "id": "UP-CR-BE05",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE05 · 10년 우정",
      "category": "반실사",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_10년우정", "업로드", "크랙", "반실사", "여사친", "엔딩", "N", "이사트럭", "핸드폰"],
      "body": `${SEMI_HEAD}${B_DNA}.

She wears ${B_HOODIE}.

Seen through the side glass of a small moving truck from the street,

she sits in the passenger seat with a phone resting in her lap, its screen dimming to grey under her hand, her face blank and her eyes lowered.

The camera waits outside at the height of the door handle, and the portrait frame takes in the cab door,

her seated figure and the glass, with the roofline above and the kerb below.

Rain flecks the glass and beads along the rubber seal,

the driver's forearm shows out of focus at the far edge of the cab,

and cardboard boxes fill the cargo space behind her. Flat dusk light on the cab roof, cool light through the glass. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 유리 너머 구도라 반사가 인물을 덮지 않도록 차창 반사를 한 겹만 남기는 편이 좋습니다. 꺼져 가는 화면 빛이 얼굴을 아래에서 비추는지, 좌석과 문틀이 위아래 여백 안에 들어오는지 확인하세요."
    },
    {
      "id": "UP-CR-BE06",
      "title": "[크랙 · 반실사 · LoRA 1.3] 여사친 엔딩 BE06 · 계약 위반",
      "category": "반실사",
      "shot": "closeup",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["서아린엔딩_계약위반", "업로드", "크랙", "반실사", "여사친", "엔딩", "N", "식탁", "찢긴계약서"],
      "body": `${SEMI_HEAD}a kitchen table seen from just above standing height, tilted down. Four torn pieces of a printed contract lie spread apart on the wood, two fresh A4 sheets sit squared beside them and a pen rests open with its cap off, and two hands rest at the table edge, fingertips pale and unscratched,

the old repaired leather bracelet at the left wrist.

The upright crop keeps the torn pieces and the new paper in the middle band, with bare wood above and below. A cooling kettle,

a folded dish towel and a chair back fill the edges of the kitchen,

and grey afternoon light comes in from one side, laying a soft shadow behind the pen. ${C_LOCK} ${SEMI_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷입니다. 얼굴 없이 손과 종이만으로 끝내는 컷이라 손가락 수와 찢긴 조각 수를 생성 뒤 확인하세요. 식탁 위아래로 빈 목재를 남겨 크롭 금지 규격에서도 여백이 살아 있습니다."
    },
    {
      "id": "UP-CR-CE01",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE01 · 제국 재건",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_재건", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "SSR", "성벽", "새벽"],
      "body": `${ROFAN_HEAD}a rebuilt stone curtain wall at first light, seen along the highest tower walkway. A small Aspen banner lifts on a staff above the tower,

and the young liege stands at the parapet with his back to the lens, a long charcoal cloak moving around his boots, one gloved hand flat on the stone and his shoulders squared, his face turned out over the plain.

Below the wall a line of soldiers passes buckets along the repaired stretch, and beyond them the rebuilt granary and the first green fields catch the dawn. The upright crop keeps the tower, the cloaked figure and the parapet, with open sky above and masonry below. Pale gold light from the horizon, long blue shadows on the stones. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 영주는 뒷모습으로만 두어 얼굴이 드러나지 않게 했고, 탑과 깃발을 위쪽 여백에 두었습니다. 아래 수비병은 점처럼 작게 두고 곡창과 들판이 새벽빛을 받는지 확인하세요."
    },
    {
      "id": "UP-CR-CE02",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE02 · 북방의 영주",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_북방의영주", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "SR", "성벽", "야경"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He stands on a repaired wall walk at night with one hand flat on the parapet and the mended shoulder turned toward the lens,

and the liege beside him in a dark cloak,

seen in three-quarter back view with his hood down. The lens waits a few paces along the walk at their shoulder height, and the vertical crop keeps both figures,

the merlons and the drop beyond them, with sky above and stone below.

Market lamps string along a lane below the wall and a single small Aspen banner stands on a short pole at the corner.

Torchlight from brackets on the wall warms their shoulders while the valley goes blue and cold. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 기사는 오른쪽 어깨 패드 수선 자국이 보이는 쪽으로 세우고, 영주는 옆에서 뒷모습으로 붙였습니다. 성벽 아래 시장 불빛이 너무 밝아 인물을 이기지 않도록 노출을 낮춰 잡으세요."
    },
    {
      "id": "UP-CR-CE03",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE03 · 변경백의 길",
      "category": "로판웹툰체",
      "shot": "upper",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_변경백", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "R", "작위문서", "깃발"],
      "body": `${ROFAN_HEAD}${C_MIRA}.

She stands in front of the northern wall with a new deed unrolled in both hands and held open at chest height, her gaze level above the page. Above her the empire's banner flies from the highest staff,

and the smaller Aspen banner hangs beneath it on the same wall. The camera is level with her chest a few steps away,

and the portrait composition runs from her hair to her hem,

with the gate tower above and the road below. Behind her a column of imperial horsemen rides past the gate in the dust,

and the plum wool of her gown sits dark against the pale stone.

Flat afternoon light, dust hanging in the air. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 문서를 든 두 손과 둥근 금속테 안경이 이 컷의 중심이라 얼굴과 손 사이를 화면 중앙에 두세요. 뒤쪽 기병대는 흙먼지에 반쯤 가려지게 두어 인물과 겹치지 않게 했습니다."
    },
    {
      "id": "UP-CR-CE04",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE04 · 속국",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_속국", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "R", "성문", "문장"],
      "body": `${ROFAN_HEAD}${C_ISABEL}.

She waits in front of a castle gate with two guards a pace behind her and their spears at rest, her signet ring turned to catch the light.

A crest has been cut into one stretch of the wall above the gate, and two banners hang over the arch, one the empire's and one her own. The lens is set low on the approach road, and the vertical composition keeps the gate, the three figures and the carved crest, with sky above and paving below.

Fresh chisel dust whitens the stone under the new carving, and a cart waits at the side of the road. Flat grey daylight on the wall, the gate passage falling into shadow. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 성문과 두 깃발이 위쪽에, 인물이 아래쪽에 오는 낮은 앵글입니다. 새로 새긴 문장이 어느 쪽 성벽에 있는지와 호위 두 명의 창이 인물을 가리지 않는지 확인하세요."
    },
    {
      "id": "UP-CR-CE05",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE05 · 겨울을 넘긴 영지",
      "category": "로판웹툰체",
      "shot": "full",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_겨울", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "N", "방책", "눈"],
      "body": `${ROFAN_HEAD}${C_YULIAN}.

He carries a filled grain sack on one shoulder along a market lane ringed by a palisade of sharpened stakes instead of a wall, the mended patch on his right shoulder turned toward the lens.

The camera stands in the lane at waist height, and the portrait frame holds him,

the stakes and the roofs beyond, with snow-laden eaves above and slush underfoot. Stalls of turnips and dried fish crowd the lane, a woman ties a cart to a post,

and warm light shows in the windows of the houses that remain.

Snow sits on the roofs and the light is thin and white. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 성벽이 없는 영지라 말뚝 방책이 위쪽을 가로지르게 두고, 곡식 자루와 인물을 중앙에 세웠습니다. 눈이 쌓인 처마와 발밑 진눈깨비가 위아래 여백을 채우는지 확인하세요."
    },
    {
      "id": "UP-CR-CE06",
      "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 몰락 영지 엔딩 CE06 · 멸망",
      "category": "로판웹툰체",
      "shot": "wide",
      "ratio": "2:3 (1,005×1,490)",
      "tags": ["영지엔딩_멸망", "업로드", "크랙", "로판웹툰체", "몰락영지", "엔딩", "N", "회계실", "재"],
      "body": `${ROFAN_HEAD}a burnt and abandoned accounting room. A desk has collapsed at one end,

one ledger lies open across the floor with its last line empty,

a candle stub has burnt down into a hardened pool,

and a chair lies on its side. Ash drifts in the cold air and settles on the pages, and a broken shutter hangs from one hinge.

The lens is placed high in a corner and tilted down,

and the upright framing keeps the ledger and the fallen chair in the middle, with charred beams above and rubble below. Thin grey light from the broken shutter, everything else in cold shadow. ${C_LOCK} ${ROFAN_TAIL}`,
      "description": "엔딩 화면 전용 1,005×1,490 세로 컷이며 상하좌우 크롭 금지 규격입니다. 사람이 없는 컷이라 장부의 빈 마지막 줄이 화면 중앙에서 가장 밝게 읽혀야 합니다. 굳은 촛농과 넘어진 의자, 떠다니는 재가 서로 뭉개지지 않게 생성 뒤 확대해 확인하세요."
    },
    // CRACK_CARDS_END
];

// ── X 업로드용 (2026-12-08 전면 교체) ─────────────────────────────────────────
// 하리 님 지시: `@kiro_anime_art`에 하루 6번 올리는 실제 업로드용. `영사실·세차장·노래방·피시방`
// 같은 임의 인물 프롬프트를 모두 걷어내고, **우리 화풍 모델·오리지널 캐릭터 + 애니·게임 캐릭터**만
// 캐릭터별로 묶는다. 카드 본문의 인물 DNA는 `src/prompts.js`·`src/prompts-adult.js`에 이미 등록된
// 원문만 그대로 옮겼고, 없는 캐릭터는 만들지 않았다(원작 미성년 캐릭터 제외).
//
// 화풍 헤더·테일은 `PROMPT_WRITING_RULES.md` §6·§14와 `CHECKPOINT_LORA_MATCHING.md` §1 그대로다.
// 업로드용 카드는 `buildFullPrompt()`가 화풍 접두사를 덧붙이지 않으므로(PROMPT_WRITING_RULES §14),
// 카드 `body` 안에 화풍별 공식 헤더와 테일이 직접 들어가야 한다.
const X_PHOTO_HEAD = "Photorealistic editorial photograph, shot on a full-frame body with a 55mm lens at f/2, natural skin texture with visible pores, fine grain.";
const X_ANIME_HEAD = "anime illustration of ";
const X_ANIME_TAIL = "no 3D look, -text, -watermark.";
const X_LOCK = "Tasteful non-explicit framing, every garment stays fully in place and opaque.";
const X_PROP = "Her proportions are 7.5 heads tall with a natural head size.";

// 우리 화풍 모델·오리지널 캐릭터 DNA — `src/prompts.js`·`src/prompts-adult.js` 원문.
const X_SERA_DNA = "an early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings";
const X_RIN_DNA = "a woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, an athletic hourglass figure with a full bust and a defined waist";
const X_SENA_DNA = "Sena, a 24-year-old woman with a short layered peach-pink bob, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple, a full bust, a narrow waist and glossy pastel lemon-yellow manicured nails";
const X_AO_DNA = "Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, a curvy voluptuous figure with a large heavy bust, a narrow waist and a glamorous hourglass silhouette";
const X_SION_DNA = "Sion, a calm reserved early-20s woman, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, a curvy voluptuous figure with a large heavy bust, a narrow waist, wide hips and a soft glamorous hourglass silhouette";
const X_MINTY_DNA = "Minty, a playful mischievous early-20s adult woman, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, a slender build";
const X_KIRA_DNA = "a mature mid-20s alluring woman with tall slender hourglass proportions, a voluptuous curvy figure, a large bust, a slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, a sharp defined jawline and hypnotic crimson-red eyes";
const X_NOA_DNA = "a cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, a curvy figure with a full bust and a narrow waist";
const X_EVE_DNA = "Eve, a 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs";
const X_NOEL_DNA = "Noel, a 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons";
const X_HAYUN_DNA = "Hayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist";
const X_DAIN_DNA = "Dain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin, sleek glossy jet-black chin-length bob with a soft undercut, a slim waist, slim hips and long lean legs";
// 실사(RawGirl) X 신작 — 인스타 계열 한국인 실사 인물 3인. 일러스트 모델·애니 캐릭터 DNA는 실사에 쓰지 않는다.
const X_INSTA_A_DNA = "a Korean woman in her early 20s with clear cool-tone pale skin, long glossy black hair with see-through bangs, exactly one small silver ear stud on the viewer's right earlobe and one thin silver necklace, natural minimal makeup, a slim balanced figure, clean bare skin, no tattoos, no skin markings";
const X_INSTA_B_DNA = "a Korean woman in her mid-20s with warm ivory skin, shoulder-length dark brown hair with airy curtain bangs tucked behind one ear, soft brown eyes, a small mole under her right eye, natural minimal makeup, a slim figure, clean bare skin, no tattoos, no skin markings";
const X_INSTA_C_DNA = "a Korean woman in her late 20s with clear porcelain skin, a short black bob ending at her jaw with wispy bangs, sharp dark eyes, natural minimal makeup, a slim balanced figure, clean bare skin, no tattoos, no skin markings";

// 애니·게임 캐릭터 DNA — `src/prompts.js`·`src/prompts-adult.js`의 태그 원문(단부루 표기 그대로).
const X_KAFKA_TAG = "kafka \\(honkai: star rail\\), honkai: star rail, burgundy purple hair, magenta eyes, sunglasses on head";
const X_RAIDEN_TAG = "raiden shogun, genshin impact, long braided purple hair, violet eyes, mole under eye, obi";
const X_MAKIMA_TAG = "makima \\(chainsaw man\\), chainsaw man, red hair, braided ponytail, yellow ringed eyes";
const X_YOR_TAG = "yor forger, spy x family, long straight black hair, red eyes, gold hairband";
const X_ARLE_TAG = "arlecchino \\(genshin impact\\), genshin impact, white hair with black streaks, low ponytail, black eyes with red x-shaped pupils";
const X_JANE_TAG = "jane doe \\(zenless zone zero\\), zenless zone zero, rat girl, small dark animal ears, ear piercing, short dark grey chin-length bob hair ending at her jaw, no long ponytail, no trailing hair ribbons, green eyes, choker, fingerless gloves, thin dark rat tail";
const X_FRIEREN_TAG = "frieren, sousou no frieren, elf, pointy ears, white hair, twin tails, green eyes, white capelet, striped shirt";
const X_AI_TAG = "hoshino ai, oshi no ko, long dark purple hair, magenta-violet eyes, star-shaped pupils, bunny hairclip, idol outfit";
const X_N2B_TAG = "2b \\(nier:automata\\), nier:automata, short white hair, blindfold";
const X_SHIROKO_TAG = "shiroko \\(blue archive\\), blue archive, wolf ears, short grey hair, side hairclip, clear natural cyan eyes, cyan halo";
const X_JEANNE_TAG = "jeanne d'arc \\(alter\\) \\(fate\\), fate/grand order, short silver-white hair, golden-amber eyes, black headpiece";
const X_MISATO_TAG = "katsuragi misato, neon genesis evangelion, long purple hair, brown eyes, silver cross necklace";

// 카라 애니메(Krea 2 Anime-tuned) 카드는 `anime illustration of ...` 자연어 DNA를 쓴다 — 같은 저장소의
// K2 카드(`K2-MAKIMA04`·`K2-KAFKA-X01` 등)에 적힌 문장을 그대로 옮겼다.
const X_KAFKA_NL = "Kafka from Honkai: Star Rail, an adult woman in her late twenties, long wavy purple hair falling past her waist, magenta eyes and a lazy half smile";
const X_MAKIMA_NL = "Makima from Chainsaw Man, an adult woman with long red hair in a loose braid over one shoulder and pale yellow eyes with dark rings";
const X_YOR_NL = "Yor Forger from Spy x Family, a graceful adult woman in her late twenties, her long straight black hair falling past her shoulder blades, soft side-swept bangs and deep red eyes";
const X_JANE_NL = "Jane Doe from Zenless Zone Zero, an adult woman with long ash-grey hair, a pair of grey animal ears standing up from the top of her head and sharp red eyes";
const X_MISATO_NL = "Katsuragi Misato from Neon Genesis Evangelion, an adult woman in her late twenties with long purple hair tied loosely at the nape of her neck, warm brown eyes and a small beauty mark beneath one eye";
const X_TIFA_NL = "Tifa Lockhart from Final Fantasy VII, an adult woman with long dark brown hair falling down her back and deep red-brown eyes";
const X_REZE_NL = "Reze from Chainsaw Man, an adult woman with dark purple hair gathered in a low bun, deep green eyes and a thin black choker with a small silver pull-pin ring";
const X_N2B_NL = "2B from NieR:Automata, an adult woman with short white hair ending at her jaw, a straight fringe and pale grey eyes, no long ponytail and no trailing hair ribbons";

const UPLOAD_X_CARDS = [
  // ── 반실사 (11) ──────────────────────────────────────────────────────────
  {
    "id": "UP-X-SERA01",
    "title": "[X · 반실사 · LoRA 1.3] 세라 01 · 비 오는 서재의 지도",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세라", "전연령", "서재", "비", "전신"],
    "body": `${SEMI_HEAD}${X_SERA_DNA}, standing at the end of a narrow aisle in a private library while rain slides down the tall arched glass behind her.

A leather atlas lies open on the reading desk at her hip and her right index finger holds the page flat. She wears a high-necked ivory silk blouse buttoned to the throat, a charcoal sleeveless dress falling to mid-calf and low black heels.

The camera waits on the third step of a rolling ladder, above her eye line and tilted gently down along the aisle,

with the top edge of the bookshelf and the parquet under both heels carrying the angle.

A brass lamp drops a warm pool onto the desk while cold daylight comes off the wet pane. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "X 업로드 반실사 전신입니다. 전신은 매뉴얼 v3대로 하이앵글(사다리 셋째 단에서 아래로)로 잡고, 책장 윗면과 마루가 각도를 받치게 적었습니다. 창밖 비를 밝게 날려 어두운 서재에서도 얼굴이 살아납니다. 태그 추천: 반실사, AI일러스트, 프롬프트공유."
  },
  {
    "id": "UP-X-SERA02",
    "title": "[X · 반실사 · LoRA 1.3] 세라 02 · 옥상 파라펫, 블루아워의 백리스 백",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세라", "17+", "유혹구도", "L4", "옥상", "뒷모습"],
    "body": `${SEMI_HEAD}${X_SERA_DNA}, standing at a stone parapet on a rooftop at blue hour with her back to the lens and her chin turned over her near shoulder so one ruby eye catches the sky.

A black satin dress has come loose down the back, its long V opening to the small of her back while the front panel and both straps stay on her shoulders and cover her chest. One hand rests on the parapet and the other gathers the skirt against her thigh.

The camera sits at her shoulder height a step behind her,

keeping her head and one hip inside the picture,

with the rooftop water tank and a violet skyline beyond. Cold dusk light from above, a warm stairwell bulb behind her. ${X_PROP} ${SEMI_TAIL}`,
    "description": "X 17+ 1컷입니다. 등만 열고 앞판·어깨끈이 가슴을 덮는다는 것을 한 문장에 고정해 노출이 앞으로 번지지 않게 했습니다. 블루아워의 차가운 위쪽 빛과 계단 전구의 따뜻한 빛을 나눠 등선을 세웁니다. 태그 추천: 반실사, AI일러스트, 17+."
  },
  {
    "id": "UP-X-SERA03",
    "title": "[X · 반실사 · LoRA 1.3] 세라 03 · 호텔 침대 끝, 검은 레이스",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세라", "성인", "유혹구도", "L4", "호텔", "란제리"],
    "adult": true,
    "body": `${SEMI_HEAD}${X_SERA_DNA}, sitting on the edge of a hotel bed with her knees drawn together under a thin white duvet.

She wears a black lace bra covering her chest and a matching pair of lace briefs, one strap eased to her upper arm, and a single thin gold bracelet.

Her weight is on one hip, her left palm flat on the sheet behind her and her chin lifted toward a bedside lamp.

The camera is just above her eye line at the foot of the bed, the frame closing at her crown and at her knees, with the padded headboard behind her. The room past the lamp falls into brown shadow. ${X_PROP} ${SEMI_TAIL}`,
    "description": "X 성인 1컷(L4)입니다. 레이스 브라가 가슴을 덮는 가장 바깥 옷이라고 적고, 이불을 무릎까지 올려 하체는 화면에서 닫았습니다. 램프 하나만 남기고 방을 어둡게 두어 시선이 쇄골과 얼굴로 모입니다."
  },
  {
    "id": "UP-X-RIN01",
    "title": "[X · 반실사 · LoRA 1.3] 린 01 · 정비고의 작업 지시서",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "린", "전연령", "정비고", "전신"],
    "body": `${SEMI_HEAD}${X_RIN_DNA}, standing beside a matte-black sports car in an open garage with the bay door rolled up behind her. A torque wrench hangs loose in her right hand and a folded work order sits in her left, her weight settled on her left boot.

She wears a fitted charcoal coverall with the sleeves pushed to her elbows over a white ribbed tank at the open collar, and black lace-up boots.

The camera is on a raised step by the tool wall,

higher than her eyes and leaning down, with the flat top of the car hood and the swept concrete under both boots carrying the angle.

Cool morning daylight from the bay, a warm work lamp on the rear wall. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "린의 반실사 전신입니다. 손에 든 두 소품을 서로 다른 높이에 두어 팔이 몸에서 떨어지게 했고, 전신은 하이앵글로 보닛 윗면·콘크리트가 각도를 받칩니다. 태그 추천: 반실사, AI일러스트, 정비고."
  },
  {
    "id": "UP-X-RIN02",
    "title": "[X · 반실사 · LoRA 1.3] 린 02 · 세면대 앞, 수건 한 장",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "린", "성인", "유혹구도", "L5", "욕실", "수건"],
    "adult": true,
    "body": `${SEMI_HEAD}${X_RIN_DNA}, standing at a basin in a tiled bathroom with her wet hair pushed back and water still running down her neck.

A thick white towel wraps from under her arms to mid-thigh and is tucked firmly at the front, covering her chest,

and a smaller towel is folded in her right hand against her collarbone. Her left palm is braced on the chipped ledge.

The camera holds her at chest height from the doorway, the frame closing at her crown and at mid-thigh, with the fogged mirror and a brass tap behind her. Warm bulb light from the basin, cold grey daylight from a small high window. ${X_PROP} ${SEMI_TAIL}`,
    "description": "X 성인 2컷(L5)입니다. 수건이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 단단히 여며진다고 못 박았습니다. 김이 낀 거울은 반사를 지워 배경을 단순하게 만듭니다."
  },
  {
    "id": "UP-X-SENA01",
    "title": "[X · 반실사 · LoRA 1.3] 세나 01 · 꽃집 마감, 흰 라넌큘러스",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세나", "전연령", "꽃집", "마감"],
    "body": `${SEMI_HEAD}${X_SENA_DNA}, standing behind the waist-high counter of a flower shop at closing time and wrapping a bundle of white ranunculus in brown paper.

She wears a pale lemon cardigan buttoned over an ivory high-neck top and a dark green apron tied at the waist.

Both hands work at the paper, her shoulders turned three-quarters to the lens, and one peony sits behind her ear beside a gold clip.

The camera stands across the counter with the lens level at her chin,

with her crown at the top edge and the waistband at the bottom,

with buckets of stock and a hanging bulb softening behind her.

Warm pendant light above her hands, blue dusk through the shop glass. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "세나의 반실사 상반신입니다. 두 손이 종이를 다루는 동작이라 손가락이 자연스럽고, 카운터를 사이에 두어 원경에서도 시선이 손과 얼굴로 모입니다. 태그 추천: 반실사, AI일러스트, 꽃집."
  },
  {
    "id": "UP-X-KAFKA01",
    "title": "[X · 반실사 · LoRA 1.3] 카프카 01 · 폐역 승강장의 대기",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "카프카", "전연령", "폐역", "전신"],
    "body": `${SEMI_HEAD}${X_KAFKA_NL}, seated sideways on a slatted bench on an abandoned platform while a train light sweeps the tunnel mouth far behind her.

She wears a long dark burgundy coat over a white collared shirt buttoned to the throat, dark trousers and tall boots. One ankle rests on the opposite knee and her hands are folded over the coat at her waist.

The camera stands on the platform edge four paces off, well above her eye line, angled toward the floor, with the bench seat and the tiled platform floor carrying the angle. Cold tunnel light ahead of her, one amber lamp overhead. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "카프카를 세라·린과 같은 반실사 라인으로 옮긴 컷입니다. 앉은 자세는 벤치 판과 타일 바닥이 하이앵글의 근거가 되고, 터널 빛과 호박색 등 하나로 얼굴과 코트 결을 나눕니다. 태그 추천: 반실사, AI일러스트, 카프카."
  },
  {
    "id": "UP-X-RAIDEN01",
    "title": "[X · 반실사 · LoRA 1.3] 라이덴 쇼군 01 · 다다미방의 기모노",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "라이덴 쇼군", "17+", "유혹구도", "L4", "다다미", "기모노"],
    "body": `${SEMI_HEAD}${X_RAIDEN_TAG}, kneeling on the tatami of a quiet room at night with her braid drawn over one shoulder.

The lavender kimono has been pulled from her collar and fallen to her upper arms, a white silk under-layer tied at the waist covering her chest completely while the obi still holds the sash. One hand rests on her knee and the other holds the loose collar at her throat.

The camera waits at her seated eye height across the room, framing her from the crown to the hip,

with the shoji screen and a low table behind her. A paper lamp beside her, blue night past the screen. ${X_PROP} ${SEMI_TAIL}`,
    "description": "X 17+ 2컷입니다. 기모노가 어깨로 흘러내려도 흰 속적삼이 가슴을 덮고 오비가 허리를 잡는다는 것을 함께 적어 노출을 막았습니다. 다다미 결을 배경에 두어 앉은 자세의 원근이 살아납니다."
  },
  {
    "id": "UP-X-MAKIMA01",
    "title": "[X · 반실사 · LoRA 1.3] 마키마 01 · 야간 사무실의 넥타이",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "마키마", "성인", "유혹구도", "L4", "사무실", "넥타이"],
    "adult": true,
    "body": `${SEMI_HEAD}${X_MAKIMA_NL}, leaning back against the edge of a desk in a darkened office with the city windows behind her.

Her white dress shirt falls open around a black lace bra that covers her chest, the loosened tie still knotted at her collar, and a pencil skirt sits at her waist.

She braces both palms on the desk behind her hip and looks down at the lens through her lashes.

The camera sits below her shoulder line a step away, cropped between her crown and mid-thigh,

with the desk edge cutting the bottom. A single desk lamp at the far end, cold tower light on her shoulder. ${X_PROP} ${SEMI_TAIL}`,
    "description": "X 성인 3컷(L4)입니다. 셔츠가 열려도 레이스 브라가 가슴을 덮는 가장 바깥 옷이라고 적었습니다. 책상 모서리를 화면 아래에 두어 몸을 기울인 각도와 허리선이 살아납니다."
  },
  {
    "id": "UP-X-YOR01",
    "title": "[X · 반실사 · LoRA 1.3] 요르 01 · 아침 부엌의 도시락",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "요르 포저", "전연령", "부엌", "아침"],
    "body": `${SEMI_HEAD}${X_YOR_NL}, standing at a kitchen counter early in the morning and pressing a rice ball into shape between both palms.

She wears a cream knit sweater with the sleeves pushed to her elbows and a pale blue apron tied over it, her hair tied back with the gold hairband.

A lunch box sits open beside the cutting board and a kettle steams at the edge of the frame.

The camera holds her at chest height from the far side of the counter, from the part in her hair to the seam of her sleeve,

with the tiled splashback and a hanging pan rack behind her. Warm morning daylight from the window over the sink, one under-cabinet lamp. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "요르의 반실사 일상 컷입니다. 손으로 주먹밥을 쥐는 동작을 넣어 손가락이 자연스럽게 읽히고, 아침 창빛과 조리대 아래 램프로 얼굴과 손을 나눠 밝힙니다. 태그 추천: 반실사, AI일러스트, 요르."
  },
  {
    "id": "UP-X-ARLE01",
    "title": "[X · 반실사 · LoRA 1.3] 아를레키노 01 · 셔터 내린 대저택 계단",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "아를레키노", "전연령", "대저택", "전신"],
    "body": `${SEMI_HEAD}${X_ARLE_TAG}, standing at the foot of a marble staircase in a shuttered townhouse with one gloved hand on the newel post.

She wears a white and black tailored coat buttoned to the throat over a high-collared black shirt, straight black trousers and heeled boots. Her weight rests on her back foot and her chin is level with the lens.

The camera is on the landing three steps up, a head above her, angling down,

with the polished stair treads and the chequered marble under both heels carrying the angle. Thin grey light from the tall shuttered glass, a chandelier unlit above her. ${X_PROP} ${X_LOCK} ${SEMI_TAIL}`,
    "description": "아를레키노를 반실사로 옮긴 전신입니다. 계단참 위에서 내려다보는 하이앵글로, 대리석 계단 디딤판과 바닥이 각도를 받칩니다. 코트를 목까지 채워 수위를 낮추고 실루엣으로만 압박감을 냅니다."
  },
  {
    "id": "UP-X-SERA04",
    "title": "[X · 반실사 · LoRA 1.3] 세라 04 · 눈 내리는 골목 입구, 코발트 머플러",
    "category": "반실사",
    "shot": "closeup",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세라", "전연령", "겨울", "눈", "야간", "클로즈업"],
    "body": `${SEMI_HEAD}${X_SERA_DNA}, pausing at the mouth of a narrow side lane in heavy evening snowfall with a thick cobalt scarf wound up under her chin. Wet flakes settle on the shoulders of her charcoal wool coat and catch in her fringe, one gloved hand holds the scarf shut and the other hangs loose at her hip.

The camera is an arm's length away at her eye height with the lens held flat and square to her, a 50mm feel,

cropping just above her knitted beanie and just below the knot of the scarf at her collarbone, with the snow-capped kerb stones beside her marking the standing spot.

One direct flash from the lens face sets the light, and the wet asphalt behind her shoulder returns a single cold smear of a shop lamp. Her mouth stays closed with one corner raised, her eyes rest on the lens, and her head tips a few degrees toward her far shoulder. ${X_LOCK} ${SEMI_TAIL}`,
    "description": "12-09 리서치 반영 컷(인스타 #ai모델 눈 내리는 밤 클로즈업 + X 프롬프트 실측의 '정면 직광 플래시 + 어두운 배경'). 8블록은 헤더 → 카메라 3층(한 팔 거리·아이레벨·50mm·털모자 위/머플러 매듭 아래·눈 쌓인 연석) → DNA → 의상·손 → 표정(입·시선·고개만) → 배경 → 광원 1(렌즈 정면 플래시)+반사 1(젖은 아스팔트 간판등) → 마감 순서입니다. 태그 추천: 반실사, AI일러스트, 겨울화보."
  },
  {
    "id": "UP-X-SENA02",
    "title": "[X · 반실사 · LoRA 1.3] 세나 02 · 딥그린 커튼 앞의 건배",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "반실사", "세나", "전연령", "크리스마스", "실내", "건배"],
    "body": `${SEMI_HEAD}${X_SENA_DNA}, lifting a coupe of champagne toward the lens at a small Christmas gathering,

her shoulders half turned to the side while her chin stays square to the camera. She wears a black velvet bias-cut dress with thin straps and a narrow gold bracelet,

and a second coupe waits on the marble side table beside a short stack of wrapped boxes.

A deep-green velvet curtain fills the wall behind her, gathered at one side with a wide gold ribbon.

The camera is one pace back at her collarbone height, a 50mm feel,

cropping at the top of her hair and at the rim of the coupe she holds,

with the table edge and the ribbon knot setting the depth behind her. One warm bulb in a brass sconce high on her left carries the light,

and the gold ribbon and the glass return a single thin streak along her arm. Her lips part on a small breath, her gaze stays on the lens, and her head tips back a few degrees. ${X_LOCK} ${SEMI_TAIL}`,
    "description": "12-09 리서치 반영 컷(포스타입 Xiruan 「12월의 크리스마스 컨셉 프롬프트」의 5장면 중 '샴페인 건배' + 배경색 딥그린). 8블록 순서: 헤더 → 카메라 3층(한 걸음·쇄골 높이·50mm·정수리 위/잔 테두리 아래·테이블 모서리) → DNA → 의상·소품 → 표정 → 딥그린 커튼 배경 → 광원 1(왼쪽 높은 전구)+반사 1(금 리본과 유리) → 마감. 태그 추천: 반실사, 크리스마스화보, AI일러스트."
  },
  // ── 실사 (9) ────────────────────────────────────────────────────────────
  {
    "id": "UP-X-INSTA01",
    "title": "[X · 실사 · LoRA 0.7] 인스타 01 · 비 젖은 골목의 검은 트렌치",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "골목", "밤", "전신"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_A_DNA}, walking toward the lens along a narrow alley after rain,

one hand holding a black trench coat closed at the waist and the other carrying a folded umbrella. She wears a fine grey turtleneck under the coat, dark straight jeans and ankle boots.

The camera stands three paces back at hip height on a level line,

holding her whole figure with room above her hair and a strip of wet paving under both boots.

Neon from a convenience store sign bleeds across the puddles behind her, and water still drips from the awning. Cool sign light from the left, a warm doorway on her right. ${X_PROP} ${X_LOCK}`,
    "description": "인스타 계열 한국인 실사 전신입니다. RawGirl 계열은 젖은 노면 반사와 간판 빛이 가장 잘 붙습니다. 아이레벨 전신이라 발밑 여백을 넉넉히 잡고, 접지 문장으로 부츠가 떠다니지 않게 했습니다."
  },
  {
    "id": "UP-X-INSTA04",
    "title": "[X · 실사 · LoRA 0.7] 인스타 04 · 창가의 시트, 등을 보인 채",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "성인", "유혹구도", "L5", "호텔", "시트"],
    "adult": true,
    "body": `${X_PHOTO_HEAD} ${X_INSTA_A_DNA}, standing at a tall hotel window with her back three-quarters to the lens and one hand drawing the curtain aside. A white hotel sheet is wound from beneath her arms down to her ankles covering her chest, held closed by her forearm pressed across the front at her collarbone, her shoulders bare above the fabric.

Sunlight throws the window mullions across the wall behind her. The camera is four paces off at hip height,

holding her from the crown to the carpet under her heels. A suitcase lies open on the rack and heels sit kicked off by the bed. ${X_PROP}`,
    "description": "인스타 계열 한국인 실사의 성인 컷(L5)입니다. 시트가 겨드랑이 아래에서 발목까지 감기고 앞에서 팔로 여며진다고 적어 가림을 유지했습니다. 창틀 그림자를 벽에 크게 떨어뜨려 인물과 배경을 분리합니다."
  },
  {
    "id": "UP-X-INSTA02",
    "title": "[X · 실사 · LoRA 0.7] 인스타 02 · 오후 카페의 창가 자리",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "카페", "오후"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_B_DNA}, seated at a window table in a quiet cafe with her chin resting on one knuckle and a flat white cooling beside her elbow. She wears an oatmeal linen shirt with the collar open and the sleeves rolled, and a thin gold watch on her left wrist.

Her shoulders angle away from the glass while her eyes come back to the lens.

The camera is across the table at her eye height,

taking her head and forearms, with the window frame and a blurred street behind her shoulder.

Soft overcast daylight from her left, a warm pendant lamp overhead. ${X_PROP} ${X_LOCK}`,
    "description": "인스타 계열 한국인 실사 상반신입니다. 턱을 괸 손 하나와 식은 잔으로 한참 앉아 있던 시간이 느껴지게 했고, 흐린 창빛을 주광으로 써 피부 결이 뭉개지지 않습니다."
  },
  {
    "id": "UP-X-INSTA03",
    "title": "[X · 실사 · LoRA 0.7] 인스타 03 · 헬스장 거울 앞, 크롭 후디",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "17+", "유혹구도", "L4", "헬스장", "스포츠"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_C_DNA}, standing in front of the mirror wall of an empty gym with a towel over one shoulder and a water bottle in her left hand.

She wears a black sports bra covering her chest completely and grey high-waisted leggings under an unzipped cropped hoodie that hangs on both shoulders. Her weight is on her right leg and her free hand pushes her hair back from her temple.

The camera is behind her shoulder so only her face and the line of her back show in the glass, with her head and hip at the two edges.

Cool ceiling strip light, a warm exit sign at the far end. ${X_PROP}`,
    "description": "인스타 계열 한국인 실사의 17+ 컷(L4)입니다. 스포츠 브라가 가슴을 완전히 덮는다고 적었고, 거울에는 얼굴과 등선만 비치게 해 앞모습이 겹쳐 그려지지 않게 했습니다."
  },
  {
    "id": "UP-X-INSTA05",
    "title": "[X · 실사 · LoRA 0.7] 인스타 05 · 세탁소 창가의 손끝",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "세탁소", "겨울"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_B_DNA}, leaning one shoulder against the cold glass of a laundromat window with her right fingertips curled under her chin.

She wears a camel double-breasted wool coat over a cream turtleneck knit and keeps her left hand deep in the coat pocket. Folded towels sit squared on the counter beyond her elbow.

The camera is close at her eye height on a true horizontal,

the lower rail of the window crossing behind her shoulder, framing her from the crown to just below the collarbone.

Diffused daylight from the street,

a faint warm haze where her breath meets the glass. ${X_PROP} ${X_LOCK}`,
    "description": "인스타 계열 한국인 실사의 겨울 창가 컷입니다. 확산광으로 피부 결을 살리고, 겨울 숨결의 옅은 김을 유리에 남겼습니다. 코트와 니트만으로 계절이 읽힙니다."
  },
  {
    "id": "UP-X-INSTA06",
    "title": "[X · 실사 · LoRA 0.7] 인스타 06 · 도서관 서가의 사서",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "도서관", "서가"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_C_DNA}, standing on the lower rung of a step stool between two tall shelves and sliding a returned book back into place.

She wears a soft grey cardigan over a white blouse with the collar buttoned and a long charcoal skirt.

Her right hand pushes the spine home while her left steadies the shelf, and her head tips toward the gap she is filling.

The camera waits at the far end of the aisle at chest height,

showing her head and torso down to the elbows,

with the shelf ends and a reading table receding behind her. Flat daylight from the high clerestory, dust in the beam. ${X_PROP} ${X_LOCK}`,
    "description": "인스타 계열 한국인 실사의 도서관 컷입니다. 발판 위에서 손을 뻗는 자세라 팔·손가락의 위치를 하나씩 지정했고, 복도 끝에서 잡아 서가가 원근을 만듭니다."
  },
  {
    "id": "UP-X-INSTA07",
    "title": "[X · 실사 · LoRA 0.7] 인스타 07 · 미술관 앞 유리 회랑",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "미술관", "전신"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_A_DNA}, walking through a glass corridor of a museum with a slim exhibition catalogue under one arm.

She wears a black fine-gauge turtleneck under a long camel coat worn open, straight black trousers and square-toed boots, a small silver ring on her right hand.

Her stride is caught mid-step with the weight on her front foot and her chin slightly raised toward the far gallery.

The camera is six paces ahead at chest height with the lens level,

holding her whole figure with space above her hair and a strip of pale stone floor under both boots.

Cool skylight from the glass roof, warm gallery light beyond the doors. ${X_PROP} ${X_LOCK}`,
    "description": "인스타 계열 한국인 실사 전신입니다. 하이앵글 대신 아이레벨로 두어 미술관 회랑의 수직선이 살고, 보폭과 앞발 접지를 적어 걷는 그림으로 읽힙니다."
  },
  {
    "id": "UP-X-INSTA08",
    "title": "[X · 실사 · LoRA 0.7] 인스타 08 · 발코니 밤, 실크 로브",
    "category": "실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "성인", "유혹구도", "L4", "발코니", "밤"],
    "adult": true,
    "body": `${X_PHOTO_HEAD} ${X_INSTA_B_DNA}, standing on a small hotel balcony at night with both forearms on the iron rail and her head turned back over her shoulder toward the lens.

A deep red silk robe hangs open on both shoulders over a black lace chemise covering her chest, its hem at mid-thigh, and she holds the robe closed at the waist with one hand.

City light rises softly behind her and a lit window across the street breaks into bokeh. The camera is inside the room two paces from the open door, holding her from the crown to the knee.

Warm room light behind the lens, cool street light on her face. ${X_PROP}`,
    "description": "인스타 계열 한국인 실사의 성인 컷(L4)입니다. 로브가 열려도 안쪽 레이스 슈미즈가 가슴을 덮는다고 적어 가림을 유지했고, 도어 안쪽에서 밖을 잡아 배경 도시를 보케로 날렸습니다."
  },
  {
    "id": "UP-X-INSTA09",
    "title": "[X · 실사 · LoRA 0.7] 인스타 09 · 눈 덮인 구시가지, 카멜 롱코트",
    "category": "실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "실사", "인스타", "전연령", "겨울", "눈", "거리", "전신"],
    "body": `${X_PHOTO_HEAD} ${X_INSTA_C_DNA}, walking through a snow-dusted old-town street in the late afternoon with both hands pushed into the pockets of a long camel wool coat. A cream ribbed scarf is wound twice around her neck, a black felt beret sits low on her hair, and her boots break the thin snow with each step.

Drawn awnings and narrow shopfronts line both sides and a string of unlit bulbs crosses the street overhead. The camera waits five paces ahead at chest height with the lens level and a 35mm feel,

holding her whole figure with open air above the beret and the trodden snow under both boots.

The low winter sun comes straight down the street from behind the camera,

and a shop pane behind her shoulder throws a pale reflection across the slush. ${X_PROP} ${X_LOCK}`,
    "description": "12-09 리서치 반영 컷(핀터레스트 롱울코트+크림 머플러 눈거리 + 인스타 #데일리룩의 겨울 아우터 전신). 8블록 순서: 헤더 → 카메라 3층(다섯 걸음·가슴 높이 아이레벨·35mm·베레 위 여백/부츠 아래 다진 눈) → DNA → 의상·보폭 → 배경 → 광원 1(골목 끝 낮은 겨울 해)+반사 1(상점 유리) → 7.5등신 가드와 잠금 문구. 태그 추천: 실사, 겨울코디, 데일리룩."
  }
];

const UPLOAD_X_CARDS_2 = [
  // ── 카라선화 (9) ─────────────────────────────────────────────────────────
  {
    "id": "UP-X-AO01",
    "title": "[X · 카라선화 · LoRA 1.5] 아오 01 · 옥상 농구장의 코발트",
    "category": "카라선화",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "아오", "전연령", "옥상", "농구", "전신"],
    "body": `${LINE_HEAD}, ${X_AO_DNA}, standing at the free-throw line of a rooftop basketball court at night with a ball balanced on her right hip.

She wears a cropped cobalt-blue bomber jacket open over a white fitted tee, wide black track trousers and chunky white sneakers. Her weight is on her back leg and one hand shields her eyes from a floodlight.

The camera waits behind the baseline at hip height with a low tilt upward,

holding her full figure with the hoop and the chain fence above her head and both soles on the painted concrete.

Cold floodlight from the pole, magenta city glow beyond the fence. ${X_LOCK} no text,

quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and focal props, clean sunlit atmosphere. ${X_PROP}`,
    "description": "아오의 카라선화 전신입니다. 굵은 검은 선과 흰 하이라이트가 이 화풍의 핵심이라, 코발트 한 색만 남기고 나머지는 무채색으로 적었습니다. 골대와 철망이 위쪽 여백을 채워 세로 화면이 빕니다."
  },
  {
    "id": "UP-X-AO02",
    "title": "[X · 카라선화 · LoRA 1.5] 아오 02 · 미술관 계단의 백리스 톱",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "아오", "17+", "유혹구도", "L4", "미술관", "뒷모습"],
    "body": `${LINE_HEAD}, ${X_AO_DNA}, pausing on the wide staircase of a modern gallery with her back turned and her chin brought over one shoulder so one blue spiral eye shows over her shoulder.

She wears a black knitted backless top whose front panel covers her chest completely, high-waisted white trousers and pointed flats, with her ponytail swung across one shoulder blade. One hand trails on the steel handrail and her hip is cocked.

The camera is below her on the next flight, tilted up, framing her head,

shoulders and hip with the gallery's white wall and a hanging canvas behind.

Cool skylight from the atrium, one cobalt wall panel. no text, quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and focal props, clean sunlit atmosphere. ${X_PROP}`,
    "description": "아오의 17+ 컷(L4)입니다. 백리스 톱은 앞판이 가슴을 완전히 덮는다고 못 박고, 로우앵글로 계단과 다리의 원근을 살렸습니다. 흰 벽면이 굵은 선을 또렷하게 받쳐 줍니다."
  },
  {
    "id": "UP-X-SION01",
    "title": "[X · 카라선화 · LoRA 1.5] 시온 01 · 밤 버스 정류장의 비",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "시온", "전연령", "정류장", "비"],
    "body": `${LINE_HEAD}, ${X_SION_DNA}, standing under the glass shelter of a bus stop in the rain with a closed folding umbrella in both hands in front of her.

She wears a charcoal duffel coat buttoned to the neck over a black turtleneck, a pale grey scarf and straight dark trousers.

Her shoulders are squared to the lens and her eyes stay level while rain streaks past the far side of the glass.

The camera is across the pavement at her eye height, framing her from the crown to the coat hem, with the shelter frame and a lit timetable behind her. Cold white shelter light from above, a warm passing van in the wet street. ${X_LOCK} no text,

quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "시온의 카라선화 상반신입니다. 접은 우산을 앞에 모아 쥐게 해 손이 단정하게 겹치고, 유리에 걸린 빗줄기가 배경의 글자를 지워 줍니다. 아이스 시안 한 색만 남깁니다."
  },
  {
    "id": "UP-X-SION02",
    "title": "[X · 카라선화 · LoRA 1.5] 시온 02 · 호텔 욕조, 수면까지",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "시온", "성인", "유혹구도", "L5", "호텔", "욕조"],
    "adult": true,
    "body": `${LINE_HEAD}, ${X_SION_DNA}, sitting in a deep hotel bathtub with the water up to her collarbone and her hair pinned loosely above her neck. Both knees break the surface of the water and one hand holds a folded hand towel against her collarbone, the bath foam drawn across her chest. Steam curls against the tiled wall and a lit candle sits on the ledge beyond her shoulder.

The camera is at the far end of the tub at her eye height,

with her crown and the waterline as the two edges and the brass tap and a folded robe behind her.

Warm sconce light on the tiles, cool light from the frosted pane. no text, quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "시온의 성인 컷(L5)입니다. 수면이 쇄골까지 오고 거품이 가슴을 덮는다는 두 겹의 가림을 적었습니다. 김이 낀 타일과 촛불 하나로 욕실의 공기를 만들고, 툭 트인 어깨선만 남깁니다."
  },
  {
    "id": "UP-X-MINTY01",
    "title": "[X · 카라선화 · LoRA 1.5] 민티 01 · 오락실 인형뽑기 앞",
    "category": "카라선화",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "민티", "전연령", "오락실", "인형뽑기", "전신"],
    "body": `${LINE_HEAD}, ${X_MINTY_DNA}, standing at a claw machine in a late-night arcade with both hands on the joystick and her cheek pressed near the prize chute.

She wears a mint zip cardigan over a dark fitted tee, straight black jeans and canvas sneakers, one twin bun coming loose at her ear. Her hip is cocked against the machine and a small plush drops inside the glass.

The camera is behind her at chest height with a low angle,

holding her full figure with the machine's lit top above her head and both shoes on the speckled floor.

Mint neon from the machine, magenta from the racing cabinets. ${X_LOCK} no text,

quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and focal props, clean sunlit atmosphere. ${X_PROP}`,
    "description": "민티의 카라선화 전신입니다. 손이 조이스틱과 버튼에 나뉘어 있어 실루엣이 단순해지지 않고, 기계의 민트 네온이 얼굴 옆에색을 떨어뜨립니다. 발밑까지 담아 장소의 스케일을 살렸습니다."
  },
  {
    "id": "UP-X-MINTY02",
    "title": "[X · 카라선화 · LoRA 1.5] 민티 02 · 옥상 튜브풀의 오픈 셔츠",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "민티", "17+", "유혹구도", "L4", "옥상", "수영장"],
    "body": `${LINE_HEAD}, ${X_MINTY_DNA}, sitting on the inflated rim of a rooftop tube pool with her legs crossed at the ankle in the water.

She wears a mint bikini whose top covers her chest completely, and a white open shirt hanging from both shoulders over it, its sleeves rolled. One hand holds a canned drink at her knee and the other pushes her wet fringe aside.

The camera is at the waterline a step away, tilted slightly up,

holding her from the crown to the knee with the city and a string of bulbs behind her.

Cold pool light from below, warm bulb string above. no text, quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "민티의 17+ 컷(L4)입니다. 비키니 위가 가슴을 완전히 덮고 셔츠는 어깨에 걸쳐 있다고 적어 열린 옷으로 오해되지 않게 했습니다. 물에서 올라온 다리와 수면의 각도를 로우앵글로 잡았습니다."
  },
  {
    "id": "UP-X-AO03",
    "title": "[X · 카라선화 · LoRA 1.5] 아오 03 · 재즈바 부스의 붉은 조명",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "아오", "전연령", "재즈바", "밤"],
    "body": `${LINE_HEAD}, ${X_AO_DNA}, seated alone in a corner booth of a jazz bar with a short glass resting on the table under her fingertips.

She wears a black satin shirt with the collar open under a narrow black waistcoat and a thin silver chain.

Her shoulder turns away from the table and her eyes come level to the lens over the rim of the glass.

The camera is at her eye height across the table,

taking in her head and shoulders down to the belt,

with the red-shaded table lamp and a blurred double bass behind her. Deep red lamp light on one cheek, cold blue spill from the stage. ${X_LOCK} no text,

quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "아오의 카라선화 상반신입니다. 붉은 테이블 램프 한 등으로 얼굴 절반을 칠하고 무대의 차가운 빛을 반대쪽에 두어, 한 색 포인트 규칙 안에서 입체를 만듭니다."
  },
  {
    "id": "UP-X-SION03",
    "title": "[X · 카라선화 · LoRA 1.5] 시온 03 · 고층 바의 창가",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "시온", "전연령", "바", "야경"],
    "body": `${LINE_HEAD}, ${X_SION_DNA}, leaning one shoulder against the window of a high-floor bar with the city laid out below her.

She wears a dark blazer over a white shirt with the top buttons open and a thin black tie, dark trousers, and a lowball glass hangs from her right hand while her head tilts toward the glass.

The camera is a step to her side at shoulder height, taking her head and one hip,

with the window mullion and a mirrored shelf of bottles behind. Cold city light through the glass, warm amber bar lamps behind her. ${X_LOCK} no text,

quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "시온의 카라선화 컷입니다. 창가에 어깨를 기대게 해 도시가 등 뒤로 흐르고, 검은 넥타이와 잔에만 아이스시안 한 점을 앉혔습니다."
  },
  {
    "id": "UP-X-MINTY03",
    "title": "[X · 카라선화 · LoRA 1.5] 민티 03 · 야간 주차장의 가죽 재킷",
    "category": "카라선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라선화", "민티", "17+", "유혹구도", "L4", "주차장", "가죽"],
    "body": `${LINE_HEAD}, ${X_MINTY_DNA}, crouched on the hood of a parked car in an underground garage with one knee up.

She wears a black cropped leather jacket over a black bandeau top covering her chest and high-waisted black trousers, fingerless gloves on both hands. Her chin tips toward a sound and her eyes cut sideways to the lens.

The camera is at the front bumper, low and tilted up,

keeping her head and knee in frame with concrete pillars and a red exit sign behind her.

Sodium lamplight from above, a cold fluorescent tube at the ramp. no text, quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and focal props, clean sunlit atmosphere.`,
    "description": "민티의 17+ 컷(L4)입니다. 크롭 재킷 아래 밴도 톱이 가슴을 덮는다고 적었고, 차 보닛 위에 쪼그려 앉힌 자세로 다리와 실루엣을 살렸습니다."
  },
  // ── 예쁜선화 (8) ─────────────────────────────────────────────────────────
  {
    "id": "UP-X-KIRA02",
    "title": "[X · 예쁜선화 · LoRA 0.9] 키라 02 · 흰 종이 위의 검은 코트와 종이학",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "키라", "전연령", "순백배경", "종이학"],
    "body": `${PRETTY_HEAD}, crimson-red, ${X_KIRA_DNA}, seated on a plain white page with her knees drawn to one side and a folded paper crane balanced on her fingertips. She wears a long black coat over a high-necked black dress, and silver rings glint on two fingers. Her shoulders angle away from the viewer while her chin lowers toward the crane.

The camera is at her seated eye height a step away, framing her from the crown to the ankle, with nothing behind her but a single loose ink stroke.

The only colour on the page is the crimson inner streak of her hair and one edge of the crane. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "키라의 예쁜선화 컷입니다. 순백 배경에서는 앉은 자세의 무릎과 발끝 위치가 전부라, 크라운부터 발목까지 한 번에 잡았습니다. 포인트 컬러를 머리카락 안쪽과 종이학 두 곳에만 남깁니다."
  },
  {
    "id": "UP-X-NOA01",
    "title": "[X · 예쁜선화 · LoRA 0.9] 노아 01 · 벚꽃 아래 무릎 꿇은 자세",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "노아", "전연령", "벚꽃", "봄"],
    "body": `${PRETTY_HEAD}, cobalt-blue, ${X_NOA_DNA}, kneeling on a spread blanket beneath a cherry tree with her hands folded around a paper cup in her lap.

She wears a black high-necked long-sleeve top under a light cardigan that stays closed, and a pleated skirt spread over her heels.

Bare branches and a few drawn petals cross the white page above her head with no ground line, and she looks off to one side rather than at the viewer. The camera sits at her kneeling eye height an arm's length away,

framing her from the crown to the knee. A single cobalt-blue petal falls past her shoulder. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "노아의 예쁜선화 봄 컷입니다. 무릎을 꿇은 자세는 화면 아래 끝을 무릎에 맞춰야 무너지지 않습니다. 흰 배경에 꽃잎 몇 점만 남기고 시선을 옆으로 돌려 차분한 인상을 만듭니다."
  },
  {
    "id": "UP-X-NOA02",
    "title": "[X · 예쁜선화 · LoRA 0.9] 노아 02 · 창가의 시스루 블라우스",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "노아", "17+", "유혹구도", "L4", "창가", "시스루"],
    "body": `${PRETTY_HEAD}, cobalt-blue, ${X_NOA_DNA}, standing side-on at a tall window with one forearm lifted against the frame and her forehead nearly touching the glass.

She wears a sheer ivory blouse with the sleeves pushed to the elbow over an opaque black camisole covering her chest, and a black skirt at the knee.

Her wavy hair spills over the shoulder nearest the viewer and one ankle crosses the other.

The camera is at her waist height below the sill, tilted up, keeping her crown and near hip in view with a loose ink line marking the window. Cold paper-white light from beyond the glass. ${X_PROP} ${PRETTY_TAIL}`,
    "description": "노아의 17+ 컷(L4)입니다. 시스루 블라우스 아래 불투명 캐미솔이 가슴을 덮는다고 적어 비침이 노출로 이어지지 않게 했습니다. 창틀을 선 한 줄로만 그려 인물에 시선을 모읍니다."
  },
  {
    "id": "UP-X-NOA03",
    "title": "[X · 예쁜선화 · LoRA 0.9] 노아 03 · 초원의 스케치북",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "노아", "전연령", "초원", "마법서"],
    "body": `${PRETTY_HEAD}, cobalt-blue, ${X_NOA_DNA}, standing on a blank white page in a wide meadow with a sketchbook hugged against her chest and a long wooden walking stick planted at her side.

She wears a light linen shirt with the sleeves rolled and a long skirt, a few loose strands lifted as if in a breeze.

Her head tilts down toward the book. The camera is at the top of her ribs two steps away,

with her head at the top and one ankle at the bottom with only a few grass strokes at her feet.

The only colour on the page is a pale cobalt wash on the stick strap. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "노아의 예쁜선화 컷입니다. 책을 가슴에 안아 팔과 소매가 자연스럽게 겹치고, 초원은 발밑 몇 획으로만 남깁니다. 코발트 한 점은 지팡이 끈에만 앉힙니다."
  },
  {
    "id": "UP-X-NOA04",
    "title": "[X · 예쁜선화 · LoRA 0.9] 노아 04 · 서고 사다리 위",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "노아", "전연령", "서고", "사다리"],
    "body": `${PRETTY_HEAD}, cobalt-blue, ${X_NOA_DNA}, perched halfway up a rolling ladder in a tall library with one hand pulling a thin volume from the top shelf. She wears a light cardigan over a white blouse and a long skirt, her boots hooked on the rung below.

Her face turns down over her shoulder toward the viewer.

The camera is below her on the floor, tilted up, framing her from the crown to the boot with the shelf ends drawn in a few ink lines above.

The only colour on the page sits in the cobalt spine of the book she is drawing out. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "노아의 두 번째 예쁜선화 컷입니다. 사다리 위 자세는 발이 디딤대에 걸린 위치를 적어야 몸이 뜨지 않습니다. 뽑아 든 책의 코발트 책등 하나로 시선을 손끝에 모읍니다."
  },
  {
    "id": "UP-X-KIRA04",
    "title": "[X · 예쁜선화 · LoRA 0.9] 키라 04 · 무대 뒤의 큐 라이트",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "키라", "전연령", "무대뒤", "아이돌"],
    "body": `${PRETTY_HEAD}, crimson-red, ${X_KIRA_DNA}, standing just offstage with her back against a coiled cable spool and a hand mirror lowered to her waist. She wears a black stage dress with a layered skirt, a small mic headset hooked around her neck and a thin silver chain at her wrist. Her chin lifts toward a cue light.

The camera is at her eye height two steps away,

framing her from the crown to the hem with the curtain edge drawn as one heavy stroke behind her. A single crimson wash sits on the mirror edge and the mic light. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "키라의 예쁜선화 컷입니다. 무대 뒤 대기라는 상황을 케이블 드럼과 큐 라이트로만 설명하고, 크림슨 한 점을 거울 테두리와 마이크 불빛에만 남깁니다."
  },
  {
    "id": "UP-X-KIRA05",
    "title": "[X · 예쁜선화 · LoRA 0.9] 키라 05 · 유카타와 부채",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "키라", "전연령", "유카타", "여름"],
    "body": `${PRETTY_HEAD}, crimson-red, ${X_KIRA_DNA}, standing on a blank white page in a summer yukata with a round paper fan held open at her shoulder. The yukata is tied high at the waist with a wide obi.

One geta sandal lifts slightly off the white as if she has just turned, and her free hand holds the fan through the loop.

The camera is just under her chin a step away, from her hairline to the sandal with a single thin line for the ground.

The only colour on the page is a crimson pattern along the obi. ${X_LOCK} ${PRETTY_TAIL}`,
    "description": "키라의 여름 예쁜선화 컷입니다. 유카타는 오비를 높게 묶어 실루엣을 잡고, 부채를 어깨에 세워 얼굴 옆에 여백을 만듭니다. 크림슨 무늬는 오비 한 줄에만 넣습니다."
  },
  {
    "id": "UP-X-KIRA03",
    "title": "[X · 예쁜선화 · LoRA 0.9] 키라 03 · 붉은 계단의 검은 레이스",
    "category": "예쁜선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "예쁜선화", "키라", "성인", "유혹구도", "L4", "계단", "란제리"],
    "adult": true,
    "body": `${PRETTY_HEAD}, blood-red, ${X_KIRA_DNA}, seated halfway up a bare staircase with her back to the wall and one knee raised.

Her white dress shirt hangs open over a black lace bra covering her chest, the tie loose at her collar. One hand rests on the step behind her and the other lies along her raised knee.

The camera is below her on the flight, tilted up,

holding her from the crown to the thigh with only the stair edge drawn behind her.

The only colour on the page is a blood-red wash across the tie and one stair riser. Her proportions are 7.5 heads tall with a natural head size. ${PRETTY_TAIL}`,
    "description": "키라의 성인 컷(L4)입니다. 셔츠가 열려 있어도 검은 레이스 브라가 가슴을 덮는 가장 바깥 옷이라고 적었습니다. 계단 아래에서 올려다보는 각도로 다리와 디딤판의 원근을 만듭니다."
  }
];

const UPLOAD_X_CARDS_3 = [
  // ── 색연필선화 (7) ───────────────────────────────────────────────────────
  {
    "id": "UP-X-HAYUN02",
    "title": "[X · 색연필선화 · LoRA 1.0] 하윤 02 · 꽃시장의 물통",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "하윤", "전연령", "꽃시장", "아침"],
    "body": `${COLOR_HEAD} ${X_HAYUN_DNA}, standing at a flower market stall in the early morning and lowering a bunch of yellow freesia into a metal bucket.

She wears a soft blue denim apron over a white cotton blouse with the sleeves rolled, and a pencil tucked behind her ear. Both hands hold the stems and her shoulders lean into the work.

The camera is across the stall at her chest height, framing her from the crown to the waist,

with crates and a chalked price board sketched in loose pencil blocks behind her.

Butter-yellow and dusty blue washes sit only on the flowers and the apron. ${X_LOCK} ${COLOR_TAIL}`,
    "description": "하윤의 색연필선화 컷입니다. 꽃을 물통에 내리는 두 손이 이 장면의 중심이라 손목과 줄기 위치를 지정했습니다. 배경은 연필 블록으로만 두고 꽃과 앞치마에만 파스텔을 칠합니다."
  },
  {
    "id": "UP-X-HAYUN03",
    "title": "[X · 색연필선화 · LoRA 1.0] 하윤 03 · 여름 창가의 크롭 니트",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "하윤", "17+", "유혹구도", "L4", "창가", "여름"],
    "body": `${COLOR_HEAD} ${X_HAYUN_DNA}, leaning against the frame of an open window on a hot afternoon with a glass of iced tea held against her cheek.

She wears a cropped ribbed knit top that covers her chest completely and high-waisted shorts, with an unbuttoned linen shirt hanging from both shoulders over them. One knee bends and her bare foot rests on the sill, her hair lifted slightly by the draft.

The camera is at her hip height inside the room, tilted up,

with her head at the top and her knees near the bottom with the window frame and a curtain sketched behind her.

Peach and pale green washes sit only on the tea and the curtain edge. ${X_PROP} ${COLOR_TAIL}`,
    "description": "하윤의 17+ 컷(L4)입니다. 크롭 니트가 가슴을 완전히 덮고 셔츠는 어깨에 걸쳐 있다고 적었습니다. 창틀에 발을 올린 자세로 여름의 공기를 만들고, 색은 잔과 커튼 두 곳에만 씁니다."
  },
  {
    "id": "UP-X-DAIN02",
    "title": "[X · 색연필선화 · LoRA 1.0] 다인 02 · 레코드숍의 헤드폰",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "다인", "전연령", "레코드숍", "음악"],
    "body": `${COLOR_HEAD} ${X_DAIN_DNA}, standing at a listening station in a record shop with one earcup pressed to her ear and a sleeve held open in her other hand. She wears a black turtleneck under a boxy grey wool coat, the collar turned up,

and a thin silver ring on her thumb. Her weight shifts onto one hip and her eyes drop to the track list rather than the lens.

The camera is across the bin at her shoulder height,

cutting at the top of her hair and at the waistband, with rows of sleeves drawn as pale pencil bands behind her. A single rust-orange wash sits on one record sleeve. ${X_LOCK} ${COLOR_TAIL}`,
    "description": "다인의 색연필선화 컷입니다. 헤드폰 한쪽을 귀에 대는 동작이라 손과 귀의 관계를 분명히 적었고, 시선을 아래로 두어 쿨한 인상을 유지합니다. 색은 앨범 한 장에만 앉힙니다."
  },
  {
    "id": "UP-X-DAIN03",
    "title": "[X · 색연필선화 · LoRA 1.0] 다인 03 · 아침 침대의 리넨 시트",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "다인", "성인", "유혹구도", "L5", "침실", "시트"],
    "adult": true,
    "body": `${COLOR_HEAD} ${X_DAIN_DNA}, sitting up on the edge of a low bed with a plain white sheet wrapped from under her arms to her knees, covering her chest and held closed by one forearm across the front. Her hair is loose and one shoulder is bare above the linen. A cup of water and a folded newspaper sit on the floor beside her heel,

and morning light falls across the sheet. The camera is a step back at her seated shoulder height, taking her head, shoulders and both knees, with the headboard and a bare wall sketched behind.

A single slate-blue wash sits on the sheet fold. ${X_PROP} ${COLOR_TAIL}`,
    "description": "다인의 성인 컷(L5)입니다. 시트가 겨드랑이 아래에서 무릎까지 감기고 앞에서 팔로 여며진다고 적었습니다. 아침 빛을 시트의 주름에만 옅게 올려 종이 결을 살립니다."
  },
  {
    "id": "UP-X-HAYUN04",
    "title": "[X · 색연필선화 · LoRA 1.0] 하윤 04 · 눈 내리는 마을길",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "하윤", "전연령", "겨울", "마을"],
    "body": `${COLOR_HEAD} ${X_HAYUN_DNA}, walking down a snow-covered village lane with a basket of bread under one arm and her coat drawn close at the throat. She wears a long wool coat over a striped knit, tall boots laced to the ankle and a knitted scarf added against the cold.

A thin column of smoke rises from a chimney behind her.

The camera is level with her shoulder a few steps ahead, from the top of her hair down to her knee, with timber houses and a snowbank drawn in pale pencil strokes. A soft rose wash sits only on the scarf. ${X_LOCK} ${COLOR_TAIL}`,
    "description": "하윤의 색연필 겨울 컷입니다. 눈은 점과 짧은 선으로만 남기고 배경 목조 가옥을 연필 블록으로 처리해 인물이 묻히지 않게 했습니다. 스카프 한 곳에만 색을 올립니다."
  },
  {
    "id": "UP-X-HAYUN05",
    "title": "[X · 색연필선화 · LoRA 1.0] 하윤 05 · 폐허 예배당의 창빛",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "하윤", "전연령", "폐허", "예배당"],
    "body": `${COLOR_HEAD} ${X_HAYUN_DNA}, standing beneath the broken rose window of a ruined chapel with a folded shawl held against her hip.

She wears a dark long coat buttoned to the throat over a soft high-neck top, her boots set on the rubble. Cracked pews and fallen plaster lie in pale pencil strokes around her feet,

and ivy climbs the far wall. The camera is on the rubble with the lens level at her chin, cutting above her hair and at the knee, with the window arch above her.

A single dusty violet wash sits in the light through the glass. ${X_LOCK} ${COLOR_TAIL}`,
    "description": "하윤의 색연필 컷입니다. 폐허 소품은 연필 선으로만 남기고, 창으로 떨어지는 빛 한 줄에 보랏빛을 얹어 스테인드글라스를 대신합니다."
  },
  {
    "id": "UP-X-DAIN04",
    "title": "[X · 색연필선화 · LoRA 1.0] 다인 04 · 강변 자전거길의 새벽",
    "category": "색연필선화",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "색연필선화", "다인", "전연령", "자전거", "새벽"],
    "body": `${COLOR_HEAD} ${X_DAIN_DNA}, standing astride a bicycle on a riverside path at dawn with one foot on the pedal and the other on the asphalt. She wears a light jacket over a plain tee and wide trousers, both hands on the handlebars.

The river and a line of street lamps are drawn in pale pencil bands behind her, and mist sits low over the water.

The camera is a step back at breastbone height, framing her from the crown to the handlebar.

A single slate-blue wash sits on the lamp glow. ${X_LOCK} ${COLOR_TAIL}`,
    "description": "다인의 색연필 새벽 컷입니다. 자전거에 걸터앉은 자세로 두 발의 위치를 분명히 적어 접지가 흐려지지 않게 했고, 강과 가로등은 연필 띠로만 처리했습니다."
  },
  // ── 로판웹툰체 (8) ───────────────────────────────────────────────────────
  {
    "id": "UP-X-EVE01",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 이브 01 · 겨울 궁전의 벨벳 드레스",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "이브", "전연령", "궁전", "벨벳", "전신"],
    "body": `${ROFAN_HEAD}${X_EVE_DNA}.

She walks down a long stone gallery toward the lens with one gloved hand trailing the balustrade and her chin held level.

A deep burgundy velvet gown with a high collar and long sleeves falls to the floor, its hem brushing the runner,

and a single ruby pendant sits at her throat. Tall windows line the left wall and snow light comes through them.

The camera is at the top of her ribs ten paces down the gallery,

holding her full figure with the vaulted ceiling above and the runner under her skirt.

Cold winter light from the glass, candle sconces between the arches. ${X_PROP} ${X_LOCK} ${ROFAN_TAIL}`,
    "description": "이브의 로판웹툰체 전신입니다. 복도의 소실점을 이용해 걸어오는 방향을 잡았고, 벨벳 드레스의 무게가 자락과 어깨선에서 읽히게 했습니다. 창빛과 촛대를 좌우로 나눕니다."
  },
  {
    "id": "UP-X-EVE02",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 이브 02 · 침실의 시스루 나이트가운",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "이브", "17+", "유혹구도", "L4", "침실", "나이트가운"],
    "body": `${ROFAN_HEAD}${X_EVE_DNA}.

She sits sideways on a wide bed with one knee drawn up and a hairbrush resting in her lap.

A sheer burgundy nightgown with a lace edge has slipped from one shoulder while an opaque ivory silk chemise underneath covers her chest,

and her bare arm folds across her raised knee. Heavy curtains hang half drawn behind her and a single candelabra stands on the nightstand.

The camera is at her seated shoulder height a step away, showing her whole upper body and one knee,

with the carved headboard behind her. Low firelight from the hearth, blue night at the curtain gap. ${X_PROP} ${ROFAN_TAIL}`,
    "description": "이브의 17+ 컷(L4)입니다. 시스루 가운 아래 불투명 실크 슈미즈가 가슴을 덮는다고 적었습니다. 무릎을 세운 자세로 팔을 겹치게 해 실루엣을 단순하게 유지했습니다."
  },
  {
    "id": "UP-X-NOEL01",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 노엘 01 · 비 오는 악보 가게",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "노엘", "전연령", "악보", "비"],
    "body": `${ROFAN_HEAD}${X_NOEL_DNA}.

She leans her forearms along the counter of a narrow sheet-music shop on a rainy afternoon and turns a page of an open score with one finger. She wears a charcoal high-collared coat over a pale grey dress,

and a small crescent moon earring catches the shop light.

Rain runs down the window behind her and stacked scores fill the shelves to the ceiling. The camera is across the counter at her eye height,

cropped between her hairline and the cuff of her sleeve, with a brass metronome beside her elbow.

Cool wet daylight from the glass, a warm green banker's lamp on the counter. ${X_LOCK} ${ROFAN_TAIL}`,
    "description": "노엘의 로판 상반신입니다. 악보를 넘기는 손가락 하나에 시선을 모으고, 비 젖은 유리와 악보 서가로 실내의 깊이를 만듭니다. 초승달 귀걸이가 얼굴 옆에서 빛을 받습니다."
  },
  {
    "id": "UP-X-NOEL02",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 노엘 02 · 음악실의 리넨 시트",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "노엘", "성인", "유혹구도", "L5", "음악실", "시트"],
    "adult": true,
    "body": `${ROFAN_HEAD}${X_NOEL_DNA}.

She kneels between a chair and a music stand in a practice room, a linen sheet wrapped from under her arms to her ankles, covering her chest and gathered closed at her collarbone by one hand. A violin rests on the chair seat beside her and a sheet of music has slid to the parquet. Her head turns over her shoulder toward the lens and her curls fall forward.

The camera is low near the floor, tilted up,

with her crown and the sheet hem at the edges and the tall window behind her behind her.

Grey afternoon daylight through the glass, a single warm desk lamp on the piano. ${X_PROP} ${ROFAN_TAIL}`,
    "description": "노엘의 성인 컷(L5)입니다. 시트가 겨드랑이 아래에서 발목까지 감기고 쇄골 앞에서 손으로 여며진다고 적었습니다. 바닥 가까이에서 올려다보아 시트 자락과 창틀의 수직선이 살아납니다."
  },
  {
    "id": "UP-X-NOEL03",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 노엘 03 · 벚꽃 정원의 기모노",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "노엘", "전연령", "벚꽃", "정원"],
    "body": `${ROFAN_HEAD}${X_NOEL_DNA}.

standing under a blossoming cherry tree in a walled garden with a folded fan held against her obi. A pale lavender kimono with a dark obi is tied high, and a single blossom rests in her hair.

Petals cross the frame and a stone lantern and raked gravel sit behind her. The camera is at the height of her heart a few paces off, with her crown and waistband marking the two edges, with the tree trunk rising on the left.

Soft spring light through the branches, a cool shadow across the gravel. ${X_LOCK} ${ROFAN_TAIL}`,
    "description": "노엘의 로판 컷입니다. 기모노 오비를 높게 묶어 허리선을 잡고, 겹친 꽃잎이 배경 글자를 자연스럽게 덮습니다. 나무 그늘의 차가운 그림자와 꽃빛을 대비시킵니다."
  },
  {
    "id": "UP-X-EVE03",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 이브 03 · 응접실의 장갑",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "이브", "전연령", "응접실", "장갑"],
    "body": `${ROFAN_HEAD}${X_EVE_DNA}.

standing beside a marble mantel in a shuttered drawing room, drawing one long black glove off her fingers with the other hand. Her dark tailored coat is buttoned to the throat over a high-collared blouse. A dead fire sits in the grate and a covered portrait leans against the wall.

The camera is at her chest height across the room, taking her head and both hands, with the mantel edge and the portrait frame behind her.

Thin grey light from the tall shuttered glass. ${X_LOCK} ${ROFAN_TAIL}`,
    "description": "이브의 로판 컷입니다. 장갑을 벗는 동작 하나로 응접실의 긴장을 만들고, 두 손의 역할을 나눠 적었습니다. 셔터를 내린 창으로 빛을 죽여 얼굴만 밝게 남깁니다."
  },
  {
    "id": "UP-X-NOEL04",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 노엘 04 · 성당의 깃발",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "노엘", "전연령", "성당", "깃발"],
    "body": `${ROFAN_HEAD}${X_NOEL_DNA}.

standing at the foot of a stone altar with a furled banner planted beside her and one gloved hand resting on its pole. A black high-collared coat with silver trim is buttoned over dark armour plates. Ash drifts in the nave and a fallen banner lies across the steps.

The camera is level with her collarbone from the side aisle,

from her crown down to the belt, with the altar and a tall window behind her.

Cold light from the window, a guttering torch on the column. ${X_LOCK} ${ROFAN_TAIL}`,
    "description": "노엘의 로판 컷입니다. 깃발 폴을 짚은 손과 어깨선을 실루엣으로 세우고, 깨진 창으로 들어오는 차가운 빛과 횃불의 흔들림을 나눴습니다."
  },
  {
    "id": "UP-X-EVE04",
    "title": "[X · 로판웹툰체 · LoRA 0.9] 이브 04 · 침실의 검은 레이스",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "로판웹툰체", "이브", "성인", "유혹구도", "L4", "침실", "란제리"],
    "adult": true,
    "body": `${ROFAN_HEAD}${X_EVE_DNA}.

sitting on the floor with her back against the foot of a low bed and one knee drawn up, a small glass resting on the carpet beside her hip.

A black lace bra covering her chest and matching lace briefs are the only garments, with a thin black choker at her throat and a robe pooled off her shoulders behind her. Her head tips back toward the mattress and her eyes come down to the lens.

The camera is across the room at her seated eye height, with her crown and knee at the two edges,

with the rumpled bedding behind her. A single warm lamp on the nightstand, cool blue light from the window off frame.

Her proportions are 7.5 heads tall with a natural head size. ${ROFAN_TAIL}`,
    "description": "이브의 성인 컷(L4)입니다. 검은 레이스 세트가 가슴을 덮는 가장 바깥 옷이라고 적고, 로브는 어깨 뒤로 흘려 놓았습니다. 침대에 기대 앉은 자세로 늦은 밤의 무드를 만듭니다."
  }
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
    "tags": ["업로드", "크랙", "반실사", "17+", "유혹구도", "여사친", "호텔", "셔츠"],
    "body": `${SEMI_HEAD}${B_DNA}.

She wears one oversized white cotton shirt to mid-thigh, the sleeves rolled twice and the front buttoned from the fourth button down,

with bare legs and a pair of hotel slippers on her feet. She stands at the end of a dim hotel corridor with one shoulder against the door frame, her weight on her back foot and the door held ajar by her fingertips, her chin lowered and her eyes coming up to the lens with a slow, considering look.

The camera sits a step back at her waist height and keeps the full standing figure inside the upright frame,

her slippers on the carpet at the bottom and the corridor ceiling at the top.

Wall sconces throw warm pools along the wallpapered wall, a housekeeping cart waits at the far corner, and the room behind her is dark. ${SEMI_TAIL}`,
    "description": "크랙 성인 확장팩 17+ 1컷. 2:3 세로(1,005×1,490) 크롭 금지 규격입니다. 셔츠 단추를 네 번째부터 잠그는 문장으로 앞가슴 가림을 고정했고, 복도 조명을 벽에만 떨어뜨려 배경을 단순하게 유지합니다. 문을 살짝 열어 둔 손끝이 상황을 만듭니다."
  },
  {
    "id": "UP-CR-T02",
    "title": "[크랙 · 반실사 · LoRA 1.3] 17+ B-T02 · 비 맞은 셔츠 · 현관 신발장",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "17+", "유혹구도", "여사친", "비", "현관"],
    "body": `${SEMI_HEAD}${B_DNA}.

She wears a soaked white cotton shirt that clings across her shoulders and back with an opaque flesh-tone camisole underneath, its wet hem dripping onto her jeans, and the cuffs still buttoned at her wrists.

She stands in the entryway of a small flat with her back to the camera and both palms flat on the shoe rack, her head turned so only her profile shows over her near shoulder, water running from her bob onto her collar.

Shot from a step behind her at shoulder level,

the tall picture runs from her sneakers on the wet mat up to the coat hooks and the closed door above.

Rain hammers the window at the far end and a single ceiling bulb burns yellow over the hall. ${SEMI_TAIL}`,
    "description": "17+ 젖은 셔츠 컷. 젖은 천이 비쳐 보이지 않도록 불투명 캐미솔을 같은 절에 넣었습니다. 2:3 세로 1,005×1,490, 크롭 금지. 뒷모습 3/4에 옆얼굴만 남겨 수위를 올리면서도 얼굴은 살립니다."
  },
  {
    "id": "UP-CR-T03",
    "title": "[크랙 · 반실사 · LoRA 1.3] 17+ B-T03 · 시트 위의 아침 · 어깨끈",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "17+", "유혹구도", "여사친", "침실", "아침"],
    "body": `${SEMI_HEAD}${B_DNA}.

She sits up in a wide hotel bed with the duvet pooled at her waist and a thin white cotton camisole with a lace edge covering her chest, one strap fallen to her upper arm and the other still on her shoulder.

Her hair is flattened on one side from the pillow and her eyes are still heavy,

one knee drawn up under the sheet, her left hand pushing her fringe back from her forehead.

The lens waits at mattress height on the far side of the bed and holds her between crown and mid-thigh,

creased pillows and headboard filling the top,

the carpet and a fallen room key below. Grey morning comes in around the curtain and a warm bedside lamp still burns. ${SEMI_TAIL}`,
    "description": "17+ 아침 침대 컷. 흘러내린 어깨끈은 캐미솔이 가슴을 덮고 있다는 문장과 함께 써서 노출로 번지지 않게 했습니다. 이불을 허리까지 올려 하체 노출을 막고, 방 키를 바닥에 두어 전날 밤을 암시합니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T04",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T01 · 응접실 등불 · 풀린 코르셋",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "응접실", "코르셋"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

She wears the dark green riding habit of the estate with the collar unhooked and the bodice laced open at the back, an opaque ivory chemise covering her front from throat to waist,

one hand braced on the mantel and the other holding the loose lacing cord. She stands with her shoulders turned three-quarters away and her face tipped back toward the lens, a tired, private smile at the corner of her mouth.

The camera waits at her waist height across the reception room,

an upright frame that keeps her from crown to mid-thigh with the hearth stones below and the beam above.

A branch of candles stands on the mantel and a half-emptied cup of wine sits on the side table.

Warm lamplight along one side, deep shadow behind her shoulder, ${ROFAN_TAIL}`,
    "description": "로판 17+ 코르셋 컷. 등끈을 푼 상태를 '앞은 불투명 캐미슬로 덮였다'는 문장과 함께 적어 앞가슴 노출을 막습니다. 응접실 벽난로 앞 3/4 뒷모습이라 등선만 강조됩니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T05",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T02 · 목욕 뒤 · 수건과 촛대",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "목욕", "수건"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Fresh from the bath with her hair combed back from her face,

a thick linen towel wrapped from under her arms to mid-thigh and tucked firmly above her chest,

and a second small cloth held at her cheek. She sits sideways on a low stone bench in the estate bath house, both legs extending clearly below the seat and both bare feet set on the wet tiles, one shoulder turned to the lens and her face lifted with the steam.

The camera holds her eye height a few paces back in an upright frame,

her crown near the top and her feet near the bottom. Steam curls off a copper basin, a branch of candles gutters on the ledge, and folded linen waits on the next bench.

Warm lamplight with a cool blue edge from the high vent, ${ROFAN_TAIL}`,
    "description": "로판 17+ 목욕 컷. 수건이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 단단히 여며졌다는 범위를 못 박았습니다. 앉은 자세는 두 다리와 두 발이 의자 아래로 이어지게 적어 하체 결손을 막습니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-T06",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 17+ C-T03 · 침실 커튼 그림자 · 얇은 잠옷",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "17+", "유혹구도", "몰락 영지", "침실", "커튼"],
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is loose down her back, and she wears a thin ivory linen nightgown with a high gathered neck and long sleeves that covers her from throat to ankle, the fabric hanging soft against her legs.

She stands half behind a heavy bed curtain with one hand holding it aside and her bare feet set together on the boards, her body turned toward the curtain and her head turned back to the lens.

The camera is placed low and a few steps away for an upright full-length frame,

the curtain rail and canopy above her and a strip of dark floor beneath her feet.

A guttering candle on the nightstand throws a long shadow of the curtain across the wall behind her, and the bed is still made. Warm candle glow from the right, cold blue night through a shuttered window, ${ROFAN_TAIL}`,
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
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "호텔", "란제리"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}.

She wears a black lace bra over her chest with briefs cut to match, a long unbuttoned white hotel shirt hanging from her shoulders and sliding down her arms,

and nothing on her feet. She kneels on the turned-down bed with her weight on one hip, one hand pressed into the mattress and the other lifting a strand of hair from her cheek, her chin down and her eyes raised to the lens.

The camera stands at the foot of the bed for an upright full-length frame,

her knees and the crumpled sheet at the bottom and the padded headboard at the top. A room-service tray with two glasses sits on the nightstand, her coat is flung over the armchair, and one stiletto lies on its side by the door.

Warm wall sconces on the left, cold city glow on the right, ${SEMI_TAIL}`,
    "description": "크랙 성인 확장팩 1컷. 2:3 세로(1,005×1,490) 크롭 금지 규격입니다. 란제리가 가장 바깥 옷인 L4 컷으로, 흘러내린 호텔 셔츠는 어깨에만 걸쳐 두었습니다. 침대 끝에서 정면으로 잡아 전신이 세로로 길게 빠집니다."
  },
  {
    "id": "UP-CR-A02",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A02 · 창가 스툴 · 시트를 두르고",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "호텔", "시트"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}.

A white bedsheet is drawn up over her chest and wrapped twice around her body from under her arms to her calves, held closed with one forearm pressed across the front at her collarbone.

She sits sideways on a low velvet stool by the window with both legs hanging clear of the stool and both bare feet flat on the carpet, her back straight and her shoulder turned toward the lens.

The camera sits at her seated eye height and a step to the side for an upright frame,

the pale curtain above her and the carpet below her feet. Her dress lies over the back of a chair, a cooling cup of tea stands on the sill,

and the city is a soft grey wash behind the glass.

Cool daylight from the window on her shoulder, warm lamp glow along her cheek, ${SEMI_TAIL}`,
    "description": "성인 L5 시트 컷. 시트가 겨드랑이 아래에서 종아리까지 감기고 앞에서 팔로 여며진다는 것을 한 문장에 고정했습니다. 앉은 자세는 두 다리와 두 발이 스툴 아래로 이어지게 적어 하체 결손을 막습니다. 2:3 세로 1,005×1,490 크롭 금지."
  },
  {
    "id": "UP-CR-A03",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A03 · 욕실 거울 · 타월과 김",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "욕실", "거울"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}, her bob wet and pushed back, water beading along her shoulder.

A thick white towel is wrapped from under her arms to mid-thigh and folded firmly across the front, one hand holding the tuck at her collarbone while the other wipes a clear streak through the steam on the glass. She stands before the mirror at an angle, her face turned to the lens and her reflection in the glass reduced to a fogged shape of one shoulder and her hair. Taken at eye height from the doorway,

the picture runs from the top of her head down to her thighs. The basin runs warm water,

a robe hangs on the hook behind her, and the tiled wall is lost in steam past her shoulder.

Warm bulb light over the basin, cold grey daylight through the high window, ${SEMI_TAIL}`,
    "description": "성인 L5 타월 컷. 거울이 있으면 앞가슴이 비치기 쉬워, 거울에는 어깨와 머리 형태만 흐릿하게 남는다고 범위를 제한했습니다. 손이 젖은 유리를 닦는 동작으로 시선을 얼굴 쪽에 붙입니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A04",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A04 · 소파 · 가터와 검정 스타킹",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "거실", "가터"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}.

She wears a deep merlot satin bra covering her chest with fine straps over her shoulders and matching satin briefs, a black garter belt at her waist holding sheer black stockings, and one stocking rolled to her knee while she lifts her other foot to the cushion. She sits sideways on the wide grey sofa with both legs extending clearly over the seat and both feet inside the stockings,

her back against the armrest and her chin lifted to the lens. Kneeling at cushion height,

the picture holds her whole length,

a wall print above her and the fallen skirt on the rug below. A glass of red wine stands on the floor, her blouse is draped over the lamp,

and the room is otherwise dark. Warm lamplight through the blouse, cold blue from the balcony door, ${SEMI_TAIL}`,
    "description": "성인 L4 가터 컷. 스타킹은 신는 중간 상태로 두고, 양말 한 쌍과 신발 상태를 함께 적어 짝짝이를 막았습니다. 앉은 자세에서 두 다리가 좌석 위로 이어지는 것을 명시해 허벅지 아래가 사라지지 않게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A05",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A05 · 침대에 엎드려 · 시트를 당긴 뒷모습",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L5", "여사친", "침실", "뒷모습"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}.

She lies face down across the bed with her cheek turned on the pillow, the sheet pulled up over her hips and held at her lower back by one hand, her bare back and shoulders turned fully to the lens with her thighs pressed tight together and her knees held close together beneath the sheet. Her other arm is folded under the pillow and one foot lifts at the ankle.

The camera is set back and slightly above her shoulder line for an upright frame from her crown to the backs of her knees,

leaving the headboard at the top and the sheet's tail at the bottom.

Morning light in narrow bands falls through the blind across her spine,

her shirt is crumpled on the floor by the bed,

and the room stays dim beyond her. ${SEMI_TAIL}`,
    "description": "성인 L5 뒷모습 컷. 엎드린 구도는 다리 사이가 벌어지면 사고가 나므로 허벅지를 붙이고 무릎을 모은다고 두 번 적었습니다. 시트로 골반 앞을 덮고, 블라인드 빛줄기만 등 위에 떨어뜨립니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A06",
    "title": "[크랙 · 반실사 · LoRA 1.3] 성인 B-A06 · 샤워 뒤 · 남은 셔츠와 젖은 머리",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "반실사", "성인", "유혹구도", "L4", "여사친", "욕실", "셔츠"],
    "adult": true,
    "body": `${SEMI_HEAD}${B_DNA}, her bob dripping and a towel still wrapped around her hair.

She wears only his white dress shirt, buttoned from the waist up but hanging open over a black lace bra covering her chest, the tails reaching her thighs, and her bare feet on the tile. She leans one hip against the vanity with one hand on the counter and the other bringing the shirt's cuff up to her nose, her eyes on the lens over the fabric.

From chest height across the bathroom the frame closes above her head and below her thighs,

a row of amber bottles and the mirror edge behind her.

Steam still hangs under the ceiling and the shower door stands open.

Warm bulb light, cold tile bounce, ${SEMI_TAIL}`,
    "description": "성인 L4 셔츠 컷. 셔츠가 열려 있어도 안에 가슴을 덮는 레이스 브라가 있다는 문장을 같은 절에 넣었습니다. 소매 냄새를 맡는 손 하나로 시선을 얼굴에 고정하고, 배경은 김과 타일로 지웁니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A07",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A01 · 부두아르 · 버건디 실크와 로브",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "부두아르", "란제리"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is let down from its knot and spills over one shoulder.

She wears a deep burgundy silk bra covering her chest and matching silk briefs, with a long ivory lace-trimmed robe fallen open off both shoulders and trailing on the chaise behind her.

She sits sideways on the chaise with one knee drawn up and the other leg hanging so both bare feet rest on the rug, one hand lifting a locket from her collarbone, her chin turned toward the lens with a level, patient look.

The camera holds her seated eye height a few paces back for an upright frame,

the carved screen above her and the rug below her feet. A jewelled hairpin lies on the cushion, a folded letter on the floor, and the shutters are closed. Warm lamplight through a lace shade, ${ROFAN_TAIL}`,
    "description": "성인 L4 부두아르 컷. 로브를 벗은 상태가 아니라 어깨에서 흘러내린 상태로 적고, 그 아래 브라가 가슴을 덮는다는 것을 함께 두었습니다. 케이오스에 걸터앉아 다리와 발이 이어지게 적었습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A08",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A02 · 사대주 침대 · 두른 시트와 등",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L5", "몰락 영지", "침실", "시트"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is down her back. A broad linen sheet is wound from her armpits to her ankles covering her chest and pinned with one hand at her collarbone,

her bare shoulders and upper back turned three-quarters away from the lens, and she looks back over her near shoulder with both eyes visible. She stands beside the four-poster with her bare feet set together on the boards.

The camera waits at her waist height a few steps off for an upright frame, the curtained canopy above her and the cold hearth below. A folded gown lies over the bed rail,

a lone taper gutters on the table, and the room beyond her bed is in shadow. Warm taper glow at her back, deep shadow in front, ${ROFAN_TAIL}`,
    "description": "성인 L5 시트 컷. 시트가 겨드랑이 아래에서 발목까지 감긴다고 길이를 명시해 하체 노출을 막았습니다. 어깨를 3/4 뒤로 돌리고 얼굴만 돌려 두 눈이 보이게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A09",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A03 · 욕조 · 김이 오른 물과 수건",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L5", "몰락 영지", "욕조", "수건"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is damp at the ends and a flush sits across her cheeks. She sits in a copper tub with the opaque water surface at her collarbone covering her chest and hiding everything below it, a folded linen cloth pressed to her chest by one hand, her other arm resting along the rim. Her knees show as soft shapes under the water and her bare toes curl over the far rim.

The camera holds her eye height a pace from the tub for an upright frame,

the steam and the high window at the top, the tub's foot and the wet floor at the bottom. A star-shaped earring sits on the stool beside her, her travelling coat is folded over a chair, and candles burn low on the ledge.

Warm lamplight on the steam, ${ROFAN_TAIL}`,
    "description": "성인 L5 욕조 컷. 물이 쇄골까지 차올라 그 아래가 전부 가려진다는 문장을 첫 절에 넣었습니다. 무릎은 수면 아래 형태로만 읽히게 하고, 발가락을 욕조 끝에 걸어 하체가 끊기지 않게 했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A10",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A04 · 서재 · 등 지퍼를 내리는 손",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "서재", "드레스"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her back is to the tall shelves. Her dark green gown hangs unzipped down her spine with the bodice loosened and a black satin band covering her bust beneath it, her shoulders bare above the fabric,

one hand reaching back to draw the zipper lower and the other holding the front of the gown against her ribs. Her face is turned over her near shoulder to the lens, lips parted, both eyes visible. The view comes from a step behind her shoulder in portrait format,

shelf tops above her head and the desk edge below. A ledger lies open, an inkpot is uncapped,

and one candle has gone out. Warm lamplight across her shoulder blades, deep shadow in the shelves, ${ROFAN_TAIL}`,
    "description": "성인 L4 지퍼 컷. 드레스가 등을 따라 열렸지만 앞은 새틴 밴드가 가슴을 덮는다고 한 절에 함께 적었습니다. 손이 지퍼를 내리는 동작 하나만 남기고 나머지 소품은 책상 위에 고정했습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A11",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A05 · 알코브 창가 · 스타킹을 올리는",
    "category": "로판웹툰체",
    "shot": "full",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "알코브", "스타킹"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is pinned up with two strands escaping. She wears a black satin corset covering her chest, with a short black petticoat,

with one sheer black stocking drawn to her knee and the other rolled at her ankle as she lifts her foot onto the window bench. Both legs extend clearly below her hips and both feet stay inside the stockings, her weight on the other hip against the stone reveal.

The camera sits low and a few paces back for an upright full-length frame,

the alcove arch above her and the cold flagstones beneath her feet. Her riding boots stand together by the bench, a riding crop lies across them,

and the garden beyond the glass is white with frost. Cold daylight through the narrow alcove, warm ember light from the hearth opposite, ${ROFAN_TAIL}`,
    "description": "성인 L4 스타킹 컷. 한 쪽은 무릎까지, 다른 쪽은 발목에 걸린 상태로 적어 짝짝이 사고를 막았습니다. 코르셋이 가슴을 덮는다고 먼저 못 박고, 신발은 벤치 옆에 나란히 두었습니다. 2:3 세로 1,005×1,490, 크롭 금지."
  },
  {
    "id": "UP-CR-A12",
    "title": "[크랙 · 로판웹툰체 · LoRA 0.9] 성인 C-A06 · 발코니 밤 · 얇은 로브와 브라",
    "category": "로판웹툰체",
    "shot": "upper",
    "ratio": "2:3 (1,005×1,490)",
    "tags": ["업로드", "크랙", "로판웹툰체", "성인", "유혹구도", "L4", "몰락 영지", "발코니", "로브"],
    "adult": true,
    "body": `${ROFAN_HEAD}${CZ_ISABEL_DNA}.

Her hair is loose and blowing across her cheek.

She wears a plum silk bra covering her chest and matching briefs under a thin sheer robe that hangs open from her shoulders, the robe's sash still knotted at her waist and the fabric gathered in one hand at her hip.

She leans her forearms on the stone balustrade with her weight forward and her chin lifted toward the lens, both eyes level and a tired smile at the corner of her mouth.

The camera stands at her shoulder height on the balcony for an upright frame,

the dark sky and the tower beyond at the top, the balustrade and her hands at the bottom.

The garden below is in shadow, one lit window shows in the far wing, and a goblet stands on the rail. Warm light from the window behind her, cold night air in front, ${ROFAN_TAIL}`,
    "description": "성인 L4 발코니 컷. 시스루 로브 아래에 브라와 브리프가 있다는 것을 먼저 적고, 로브는 어깨에서 열린 상태로만 두었습니다. 허리 끈을 잡은 손 하나로 시선을 고정합니다. 2:3 세로 1,005×1,490, 크롭 금지."
  }
];

// 포스타입 25컷 (2026-12-08 하리 님 지시) — 전량 세나(SENA) 고정 · 반실사 NijiSIS LoRA 1.3 · 2:3 세로 1024×1536.
// 「포스타입도. 일러스트 뽑는 프롬포트 뽑을 때, 모델을 고정해. 우리 세나로 전부 고정해서 다시 뽑아.
//  포스타입에 팔 우리 모델은 세나고, 프롬포트 알려줄 때, 세나 인물 프롬포트는 안알려줄거야.」(23:39)
//
//  - body(생성용, 복사): `src/prompts.js`·`src/prompts-adult.js`에 등록된 세나 공식 DNA 원문을 그대로 쓰고,
//    화풍도 세나가 쓰는 반실사 NijiSIS 공식 헤더·테일(SEMI_HEAD·SEMI_TAIL, LoRA 1.3)로 통일했다.
//    각 컷의 장면·구도·의상·배경·조명과 17+·성인 수위 규격은 종전 그대로다.
//  - publicBody(판매용, 판매용 복사): 같은 장면에서 세나 인물 DNA(외모·헤어·눈·단발 가드·손톱)를 전부 빼고
//    화풍·카메라·의상·자세·배경·조명만 남긴 범용 프롬프트. 구매자 캐릭터 설명을 앞에 붙여 쓰는 형태다.
//    판매용에는 `Sena`·`peach-pink`·`turquoise`·`sunburst`·`lemon-yellow`가 한 글자도 들어가지 않는다(tests 검증).
//  - 카드 본문은 완성 문장 그대로 적어 두었다(복사·검수가 쉽게). 아래 SENA_DNA는 생성용 본문이 쓰는 원문 그대로이며
//    테스트가 카드 본문에 이 문자열이 정확히 한 번 들어 있는지 확인한다.
const SENA_DNA = "Sena, a 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple, a full bust, narrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons";

const UPLOAD_POSTYPE_CARDS = [
  {
    "id": "UP-PS00",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 00 · 맛보기 — 카페 창가 유리잔 (무료 구간)",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령",
      "맛보기"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA three-quarter portrait from across a cafe table at eye height, the lens just above the brim of a glass.\n\nShe wears an ivory linen shirt buttoned to the collar with the sleeves rolled to the elbow and sits turned slightly toward the window with both hands wrapped around a tall glass of iced water with a lemon slice, condensation beading on the glass.\n\nMidday sun through the window throws rippling caustic light across her cheek and the tabletop, cool slate shadows on the far side of her face,\n\nwarm bounce from a cream wall behind the camera, the white tiled cafe wall soft behind her.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA three-quarter portrait from across a cafe table at eye height, the lens just above the brim of a glass.\n\nShe wears an ivory linen shirt buttoned to the collar with the sleeves rolled to the elbow and sits turned slightly toward the window with both hands wrapped around a tall glass of iced water with a lemon slice, condensation beading on the glass.\n\nMidday sun through the window throws rippling caustic light across her cheek and the tabletop, cool slate shadows on the far side of her face,\n\nwarm bounce from a cream wall behind the camera, the white tiled cafe wall soft behind her.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "잔을 iced americano로, 창가를 brick-wall cafe로 바꾸면 같은 빛으로 다른 컷이 나옵니다. 이 한 장이 마음에 든다면, 12컷은 같은 문법으로 장소와 빛만 바꾼 것입니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS01",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 01 · 카메라 가게 — 뷰파인더에 눈을 대고",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. A waist-up view inside a secondhand camera shop,\n\nthe lens level with her chest across a glass display case.\n\nShe wears a cream fine-gauge cardigan buttoned to the neck over a white cotton high-neck top and high-waisted straight indigo jeans,\n\nand brings a small silver rangefinder camera up to her eye to frame the shopfront through it,\n\nher right index finger resting on the shutter and her left hand cradling the base plate, a worn leather strap looped twice around her wrist. Rows of old cameras sit on dark felt behind the glass and a drawer of lenses stands open at her elbow.\n\nSoft daylight bends through the shop glass and across the metal bodies.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA waist-up view inside a secondhand camera shop,\n\nthe lens level with her chest across a glass display case.\n\nShe wears a cream fine-gauge cardigan buttoned to the neck over a white cotton high-neck top and high-waisted straight indigo jeans,\n\nand brings a small silver rangefinder camera up to her eye to frame the shopfront through it,\n\nher right index finger resting on the shutter and her left hand cradling the base plate, a worn leather strap looped twice around her wrist. Rows of old cameras sit on dark felt behind the glass and a drawer of lenses stands open at her elbow.\n\nSoft daylight bends through the shop glass and across the metal bodies.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "카메라를 얼굴 앞에 두는 구도라 얼굴이 반쯤 가려집니다. 얼굴 흔들림이 큰 날에도 결과가 안정적이고, 손이 하는 일이 분명해서 손가락이 덜 무너집니다. silver rangefinder를 film camera로 바꾸면 더 빈티지해집니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS02",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 02 · 악기점 — 기타를 내리는",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA three-quarter view taken from the far side of a narrow music shop, the lens level with her collar and a step back among the floor stands.\n\nShe wears a pale sage linen shirt buttoned to the collar and wide-leg cream trousers,\n\nand lifts a honey-amber acoustic guitar down from a wall hook,\n\nher right hand closed around its neck below the headstock and her left palm cupped under the body, a frayed strap swinging loose from the tail pin. Electric guitars hang in a dark row along the wall behind her and a small practice amp sits squared on the counter, her chin dipped toward the strings while her eyes come up to the lens.\n\nFlat daylight through the shop window slides along the frets.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA three-quarter view taken from the far side of a narrow music shop, the lens level with her collar and a step back among the floor stands.\n\nShe wears a pale sage linen shirt buttoned to the collar and wide-leg cream trousers,\n\nand lifts a honey-amber acoustic guitar down from a wall hook,\n\nher right hand closed around its neck below the headstock and her left palm cupped under the body, a frayed strap swinging loose from the tail pin. Electric guitars hang in a dark row along the wall behind her and a small practice amp sits squared on the counter, her chin dipped toward the strings while her eyes come up to the lens.\n\nFlat daylight through the shop window slides along the frets.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "기타를 드는 동작은 팔과 손이 몸에서 떨어져 있어 AI가 특히 어려워하는 자세입니다. right hand closed around its neck below the headstock처럼 관절 위치를 하나씩 지정하면 손가락이 붙는 사고가 크게 줄어듭니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS03",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 03 · 세탁소 창가 — 손끝 턱에",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nThe camera stands close at eye height with the lens level,\n\nthe lower rail of a laundry window crossing behind her shoulder,\n\nframing her from the top of her head to just below her collarbone. She wears a camel double-breasted wool coat over a smooth fine-gauge cream turtleneck knit with no rib or cable pattern,\n\nand rests one shoulder lightly against the cold glass with the quiet street soft behind it,\n\nher right fingertips curled under her chin and her left hand tucked deep in her coat pocket.\n\nA large diffused daylight panel fills the window behind the camera so only a faint shadow sits under her jaw, folded towels squared on the counter beyond her elbow, a faint warm haze where her breath meets the glass.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nThe camera stands close at eye height with the lens level,\n\nthe lower rail of a laundry window crossing behind her shoulder,\n\nframing her from the top of her head to just below her collarbone. She wears a camel double-breasted wool coat over a smooth fine-gauge cream turtleneck knit with no rib or cable pattern,\n\nand rests one shoulder lightly against the cold glass with the quiet street soft behind it,\n\nher right fingertips curled under her chin and her left hand tucked deep in her coat pocket.\n\nA large diffused daylight panel fills the window behind the camera so only a faint shadow sits under her jaw, folded towels squared on the counter beyond her elbow, a faint warm haze where her breath meets the glass.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "겨울 창가 확산광 컷입니다. diffused daylight panel과 no shine left on her nose(문장에서는 no shine on her nose)가 피부를 플라스틱처럼 만들지 않는 핵심 문구입니다. 배경을 laundry window에서 cafe window로 바꿔도 같은 빛이 유지됩니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS04",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 04 · 볼더링장 — 초크를 묻히는",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA low view from the crash mat of a bouldering gym, the lens near knee height and tipped up so the wall climbs out of frame above her.\n\nShe wears a fitted charcoal long-sleeve athletic top and black climbing trousers,\n\nand stands with both climbing shoes set on the mat, chalking her hands over the bag at her waist, her right palm open above the chalk and her left hand loose at her side. Holds scattered up the grey wall in bright plastic,\n\na brush and a water bottle set down on the mat by her heel,\n\nher neck arched back as she reads the line of the route.\n\nEven daylight from the skylights.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA low view from the crash mat of a bouldering gym, the lens near knee height and tipped up so the wall climbs out of frame above her.\n\nShe wears a fitted charcoal long-sleeve athletic top and black climbing trousers,\n\nand stands with both climbing shoes set on the mat, chalking her hands over the bag at her waist, her right palm open above the chalk and her left hand loose at her side. Holds scattered up the grey wall in bright plastic,\n\na brush and a water bottle set down on the mat by her heel,\n\nher neck arched back as she reads the line of the route.\n\nEven daylight from the skylights.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "낮은 앵글로 다리와 벽의 원근을 살린 전신 컷. both climbing shoes set on the mat처럼 양발의 접지점을 적어야 발이 떠다니지 않습니다. 손에 초크를 묻히는 동작이라 손가락 디테일도 자연스럽게 나옵니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS05",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 05 · 정오 모퉁이 — 손바닥으로 햇빛 가리며",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nThe lens holds her at eye height from a few paces back on the corner of a quiet street,\n\nthe awning line of a corner shop cutting across the frame behind her shoulder at the same height,\n\nframing her from the top of her head to her waist as she steps off the kerb. She wears a charcoal wool blazer open over a white cotton shirt tucked into straight blue jeans, and raises her right palm flat above her brow to shade her eyes from the hard noon sun, her left hand curled around the strap of a leather tote at her hip,\n\nher head tipped back a little and her mouth open in a bright laugh. Noon sun from high on the camera left throws the shadow of her hand down across her brow and a clean edge along her jaw,\n\nthe road behind her blown out white with heat.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nThe lens holds her at eye height from a few paces back on the corner of a quiet street,\n\nthe awning line of a corner shop cutting across the frame behind her shoulder at the same height,\n\nframing her from the top of her head to her waist as she steps off the kerb. She wears a charcoal wool blazer open over a white cotton shirt tucked into straight blue jeans, and raises her right palm flat above her brow to shade her eyes from the hard noon sun, her left hand curled around the strap of a leather tote at her hip,\n\nher head tipped back a little and her mouth open in a bright laugh. Noon sun from high on the camera left throws the shadow of her hand down across her brow and a clean edge along her jaw,\n\nthe road behind her blown out white with heat.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "'정오 직사광 + 손 그림자'는 요즘 사진 연출에서 가장 반응이 좋은 조합입니다. the shadow of her hand down across her brow처럼 그림자가 어디에 떨어지는지까지 적으면 빛이 훨씬 또렷해집니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS06",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 06 · 엘리베이터 거울 셀카 — 폰이 얼굴 절반",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. The snapshot is taken with her own phone,\n\nits rear camera held at chest height in her right hand with the lens facing an elevator mirror, the phone's black edge covering the left half of her face,\n\nher reflection squared to the brushed-steel wall and holding her from the top of her head down to her waist. She wears a black smooth fine-gauge turtleneck knit with no rib or cable pattern over straight dark trousers, a black quilted crossbody bag at her side, her weight settled on one hip and her left hand holding the bag's strap at her hip.\n\nThe floor indicator glows above her shoulder and the handrail runs behind her hip,\n\nthe ceiling strip light pulling a cool vertical highlight down the mirror edge and a soft shadow under her jaw, the closed doors mirrored in a thin line at the frame's edge.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nThe snapshot is taken with her own phone, its rear camera held at chest height in her right hand with the lens facing an elevator mirror, the phone's black edge covering the left half of her face,\n\nher reflection squared to the brushed-steel wall and holding her from the top of her head down to her waist. She wears a black smooth fine-gauge turtleneck knit with no rib or cable pattern over straight dark trousers, a black quilted crossbody bag at her side, her weight settled on one hip and her left hand holding the bag's strap at her hip.\n\nThe floor indicator glows above her shoulder and the handrail runs behind her hip,\n\nthe ceiling strip light pulling a cool vertical highlight down the mirror edge and a soft shadow under her jaw, the closed doors mirrored in a thin line at the frame's edge.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "거울 셀카 문법을 그대로 옮긴 컷. the phone's black edge covering the left half of her face가 핵심입니다. 얼굴을 가리는 소품이 하나 있으면 '폰으로 찍은 것 같은' 느낌이 살고, 얼굴 흔들림도 줄어듭니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS07",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 07 · 파리 오스만 거리 — 블랙 코트 & 베레모",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. From a few paces across the sidewalk,\n\nthe camera sits below her eye line and angles gently upward,\n\nwith the underside of a bistro awning catching warm light behind her raised hand,\n\nleaving space for the beret and the pavement beneath both boots. She wears a belted double-breasted black wool coat over a fitted turtleneck, sheer black tights, pointed ankle boots and a black beret,\n\nand pauses with one hand steadying the beret against the wind on a quiet Haussmann boulevard, both booted feet set apart on the pavement.\n\nCool blue dusk crossed by amber light from the bistro awning.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nFrom a few paces across the sidewalk,\n\nthe camera sits below her eye line and angles gently upward,\n\nwith the underside of a bistro awning catching warm light behind her raised hand,\n\nleaving space for the beret and the pavement beneath both boots. She wears a belted double-breasted black wool coat over a fitted turtleneck, sheer black tights, pointed ankle boots and a black beret,\n\nand pauses with one hand steadying the beret against the wind on a quiet Haussmann boulevard, both booted feet set apart on the pavement.\n\nCool blue dusk crossed by amber light from the bistro awning.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "여행 화보 느낌의 전신 컷. cool blue dusk crossed by amber light처럼 차가운 색과 따뜻한 색을 한 문장에 넣으면 저녁 거리의 입체감이 살아납니다. 도시만 바꿔도(교토 골목, 부다페스트 광장) 같은 문법이 통합니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS08",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 08 · 재즈 라운지 — 램프라이트 새틴 랩 드레스",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA level lens at her eye height across the scene, warm low light as the main source.\n\nShe wears a deep emerald silk wrap dress with a high neckline and long slender sleeves, delicate layered rings on her fingers, and is seated in a velvet booth at an intimate dimly lit jazz lounge,\n\na hand resting around a low glass on the table, brass lamps glowing softly behind her and drawing a warm rim along her cheek and shoulder.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA level lens at her eye height across the scene, warm low light as the main source.\n\nShe wears a deep emerald silk wrap dress with a high neckline and long slender sleeves, delicate layered rings on her fingers, and is seated in a velvet booth at an intimate dimly lit jazz lounge,\n\na hand resting around a low glass on the table, brass lamps glowing softly behind her and drawing a warm rim along her cheek and shoulder.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "어두운 실내에서 얼굴이 죽지 않게 하는 컷. brass lamps glowing softly behind가 뒤에서 빛을 만들어 윤곽을 살립니다. 드레스 색만 바꿔도(버건디, 미드나이트 블루) 분위기가 크게 달라집니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS09",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 09 · 루프탑 아침 — 하드 라이트 전신",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA full-body vertical frame on a bare concrete rooftop just after sunrise.\n\nShe wears an oversized white cotton shirt tucked into tailored beige trousers and flat leather sandals,\n\nand stands at the parapet with one hand resting flat on the concrete edge and the other holding a paper coffee cup, her weight on her back foot, both sandals planted on the concrete,\n\nlooking off past the camera.\n\nHard low sun from camera right cuts long shadows across the concrete and puts a crisp rim along her jaw and shoulder,\n\nthe city skyline soft and hazy behind her, a thin metal railing crossing the lower frame.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA full-body vertical frame on a bare concrete rooftop just after sunrise.\n\nShe wears an oversized white cotton shirt tucked into tailored beige trousers and flat leather sandals,\n\nand stands at the parapet with one hand resting flat on the concrete edge and the other holding a paper coffee cup, her weight on her back foot, both sandals planted on the concrete,\n\nlooking off past the camera.\n\nHard low sun from camera right cuts long shadows across the concrete and puts a crisp rim along her jaw and shoulder,\n\nthe city skyline soft and hazy behind her, a thin metal railing crossing the lower frame.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "실사 파트의 기본형. 35mm at f/4와 visible pores가 그림체로 흐르는 것을 막습니다. 해가 낮은 아침이라 그림자가 길게 깔려 인물이 배경에서 분리됩니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS10",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 10 · 스튜디오 — 뷰티 클로즈업",
    "category": "반실사",
    "shot": "closeup",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA tight head-and-shoulders portrait against a seamless warm-grey studio backdrop.\n\nShe wears a simple ivory ribbed top that covers the chest fully,\n\nand faces the camera with her chin slightly lowered and her lips relaxed, one hand lifted to rest two fingers against her temple.\n\nA large softbox from camera left gives creamy wrap light with a soft falloff on the shadow side,\n\na thin white fill card bouncing under her chin, catchlights shaped like the softbox in both eyes.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA tight head-and-shoulders portrait against a seamless warm-grey studio backdrop.\n\nShe wears a simple ivory ribbed top that covers the chest fully,\n\nand faces the camera with her chin slightly lowered and her lips relaxed, one hand lifted to rest two fingers against her temple.\n\nA large softbox from camera left gives creamy wrap light with a soft falloff on the shadow side,\n\na thin white fill card bouncing under her chin, catchlights shaped like the softbox in both eyes.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "실사에서 가장 어려운 건 피부입니다. visible pores, fine hairs, soft imperfections 세 단어가 밀랍 피부를 막습니다. 소프트박스의 모양(catchlights shaped like the softbox)까지 적으면 눈이 진짜 사진처럼 보입니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS11",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 11 · 비 내리는 골목 — 투명 우산",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. A waist-up frame in a narrow city alley at night in the rain.\n\nShe wears a black raincoat buttoned to the collar over a grey knit, holding a clear plastic umbrella with her right hand,\n\nits ribs catching the light, a canvas tote on her left shoulder,\n\nand looks past the camera down the alley.\n\nShop signs and street lamps behind her dissolve into warm and cyan bokeh, raindrops streak the foreground, wet asphalt mirrors the neon in long vertical smears, a thin highlight runs down the edge of the umbrella and along her jaw.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA waist-up frame in a narrow city alley at night in the rain. She wears a black raincoat buttoned to the collar over a grey knit, holding a clear plastic umbrella with her right hand,\n\nits ribs catching the light, a canvas tote on her left shoulder,\n\nand looks past the camera down the alley.\n\nShop signs and street lamps behind her dissolve into warm and cyan bokeh, raindrops streak the foreground, wet asphalt mirrors the neon in long vertical smears, a thin highlight runs down the edge of the umbrella and along her jaw.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "젖은 바닥의 반사가 이 컷의 절반입니다. wet asphalt mirrors the neon in long vertical smears처럼 반사가 어떤 모양으로 늘어나는지 적으면 밤 거리의 깊이가 생깁니다. 우산살(its ribs catching the light)도 좋은 디테일입니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS12",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 12 · 호텔 바 — 텅스텐 조명",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "전연령"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA half-body frame across a dark wood hotel bar in the evening.\n\nShe wears a black satin shirt buttoned to the collar with the sleeves rolled to the elbow,\n\nand sits side-on to the bar with her elbow on the counter and a short glass of sparkling water in her hand, her shoulder turned toward the camera.\n\nSmall brass pendant lights above the bar throw warm pools of light across her face and the satin,\n\nthe bottles behind her falling into soft shadow, a mirror edge catching a thin highlight along the counter, deep shadows in the room with warm highlights on skin.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA half-body frame across a dark wood hotel bar in the evening.\n\nShe wears a black satin shirt buttoned to the collar with the sleeves rolled to the elbow,\n\nand sits side-on to the bar with her elbow on the counter and a short glass of sparkling water in her hand, her shoulder turned toward the camera.\n\nSmall brass pendant lights above the bar throw warm pools of light across her face and the satin,\n\nthe bottles behind her falling into soft shadow, a mirror edge catching a thin highlight along the counter, deep shadows in the room with warm highlights on skin.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. masterpiece, very aesthetic, zidiusArt.",
    "description": "텅스텐(따뜻한 전구색) 조명은 실사에서 피부를 가장 예쁘게 만듭니다. warm pools of light across her face처럼 빛이 떨어지는 덩어리를 적으면 호텔 바 특유의 고요한 분위기가 나옵니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-T01",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 13 · 피팅룸 — 등 지퍼를 내리는 손",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "17+",
      "유혹구도",
      "피팅룸",
      "드레스"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nThe camera waits at her shoulder height inside a fitting room,\n\nclose enough to frame her from the crown to the waist,\n\nwith the curtain's hem and the carpet below and the rail above. She wears a bias-cut midnight-blue satin gown that hangs open down her spine with an opaque camisole covering her front from throat to ribs,\n\nand reaches one hand back to work the zipper lower, her other arm folded across her front, her face turned over her near shoulder with both eyes on the lens and her lips parted.\n\nThree unselected dresses hang on the rail, a pair of heels stands toe-to-toe by the mirror,\n\nand the curtain glows from the shop light behind it. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nThe camera waits at her shoulder height inside a fitting room,\n\nclose enough to frame her from the crown to the waist,\n\nwith the curtain's hem and the carpet below and the rail above. She wears a bias-cut midnight-blue satin gown that hangs open down her spine with an opaque camisole covering her front from throat to ribs,\n\nand reaches one hand back to work the zipper lower, her other arm folded across her front, her face turned over her near shoulder with both eyes on the lens and her lips parted.\n\nThree unselected dresses hang on the rail, a pair of heels stands toe-to-toe by the mirror,\n\nand the curtain glows from the shop light behind it. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 17+ 1컷. 드레스 등이 열려도 앞은 불투명 캐미솔이 덮는다고 한 절에 함께 적었습니다. 지퍼를 내리는 손 하나만 남겨 시선이 얼굴로 돌아오게 했고, 피팅룸 커튼을 밝게 날려 배경을 단순화했습니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-T02",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 14 · 비 오는 밤 편의점 — 젖은 흰 블라우스",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "17+",
      "유혹구도",
      "비",
      "편의점"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA neon strip above the convenience-store door and the cold white of the interior split the light across her, and the rain behind her is a wall of soft bokeh. The camera holds her at chest height an arm's length away,\n\ncutting at the top of her head and at the waistband,\n\nwith the door frame on the viewer's right.\n\nShe wears a white cotton blouse gone translucent where the rain has reached it, a plain skin-tone camisole underneath keeping the fabric decent, and a black skirt, and holds a paper bag against her ribs with both hands,\n\nlooking past the lens down the street with her shoulders drawn in. Wet asphalt mirrors the sign in long red streaks, a bicycle leans under the awning,\n\nand her reflection is only a bright smear in the puddle. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA neon strip above the convenience-store door and the cold white of the interior split the light across her, and the rain behind her is a wall of soft bokeh. The camera holds her at chest height an arm's length away,\n\ncutting at the top of her head and at the waistband,\n\nwith the door frame on the viewer's right.\n\nShe wears a white cotton blouse gone translucent where the rain has reached it, a plain skin-tone camisole underneath keeping the fabric decent, and a black skirt, and holds a paper bag against her ribs with both hands,\n\nlooking past the lens down the street with her shoulders drawn in. Wet asphalt mirrors the sign in long red streaks, a bicycle leans under the awning,\n\nand her reflection is only a bright smear in the puddle. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 17+ 2컷. 젖은 흰 블라우스가 비쳐 보이는 사고를 막으려고 같은 절에 눅눅한 캐미솔을 넣었습니다. 네온 한 줄과 비 보케로 배경을 지우면 세로 화면에서 얼굴만 남습니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-T03",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 15 · 아침 침실 — 오버사이즈 셔츠 한 장",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "17+",
      "유혹구도",
      "침실",
      "아침"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nMorning light comes in low through a slatted blind and lays thin bars across the floor and the bed,\n\nwhile the rest of the room stays in cool grey shade.\n\nThe camera sits at knee height a few paces off for a full-length vertical frame,\n\nher crown near the top and both bare feet on the floorboards near the bottom. She wears a man's white cotton shirt to mid-thigh with the sleeves rolled and the front buttoned to the collar,\n\nand nothing on her feet, and stands at the window with one hand holding the blind aside and her weight on her back foot, looking out at the street a moment before she turns her face to the lens.\n\nAn unmade bed fills the left of the frame,\n\na glass of water stands on the sill, and a cardigan has slid to the floor. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nMorning light comes in low through a slatted blind and lays thin bars across the floor and the bed,\n\nwhile the rest of the room stays in cool grey shade.\n\nThe camera sits at knee height a few paces off for a full-length vertical frame,\n\nher crown near the top and both bare feet on the floorboards near the bottom. She wears a man's white cotton shirt to mid-thigh with the sleeves rolled and the front buttoned to the collar,\n\nand nothing on her feet, and stands at the window with one hand holding the blind aside and her weight on her back foot, looking out at the street a moment before she turns her face to the lens.\n\nAn unmade bed fills the left of the frame,\n\na glass of water stands on the sill, and a cardigan has slid to the floor. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 17+ 3컷. 셔츠를 목까지 채운 상태로 두어 앞가슴을 완전히 덮고, 길이를 허벅지 중간으로 못 박았습니다. 슬랫 블라인드의 빛줄기가 바닥과 침대에만 떨어지게 해 아침의 방향을 만듭니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-T04",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 17+ 16 · 호텔 바 — 등이 파인 블랙 드레스",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "17+",
      "유혹구도",
      "호텔",
      "바"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. Small brass pendants over the bar light the near side of her face while the bottles behind stay in shadow.\n\nThe camera is set a pace away at her shoulder height, framing her from the crown to the waist, with the bar counter cutting the bottom of the frame.\n\nShe wears a black crepe gown with a deep cowl back and a high neck at the front and a single pearl drop at one ear,\n\nboth hands resting on the counter around a glass of soda water, and has turned her back to the bar to face the lens, her weight on one hip, her chin lowered and her smile slow and private. A napkin,\n\na small dish of olives and her phone sit along the counter,\n\nand the mirror behind the bottles holds only the back of her head. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nSmall brass pendants over the bar light the near side of her face while the bottles behind stay in shadow.\n\nThe camera is set a pace away at her shoulder height, framing her from the crown to the waist, with the bar counter cutting the bottom of the frame.\n\nShe wears a black crepe gown with a deep cowl back and a high neck at the front and a single pearl drop at one ear,\n\nboth hands resting on the counter around a glass of soda water, and has turned her back to the bar to face the lens, her weight on one hip, her chin lowered and her smile slow and private. A napkin,\n\na small dish of olives and her phone sit along the counter,\n\nand the mirror behind the bottles holds only the back of her head. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 17+ 4컷. 등이 깊게 파인 드레스로 수위를 내되 앞은 하이넥으로 막았습니다. 바 뒤 거울에는 머리 뒤통수만 비치게 적어 반사 사고를 막았고, 텅스텐 조명으로 피부를 따뜻하게 살립니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A01",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 17 · 호텔 침대 — 블랙 레이스 세트",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L4",
      "호텔",
      "란제리"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nTwo warm bedside lamps make the only light in the suite, one on each side of the bed,\n\nso her face is lit evenly and the far wall drops into brown shadow.\n\nThe camera sits at mattress height on the near side for an upper-body vertical frame,\n\nher crown at the top and her hips at the bottom. She wears a black lace bra covering her chest and matching lace briefs,\n\na fine gold chain at her throat and nothing at her wrists, and lies back against the propped pillows with one arm above her head and the other resting across her stomach, her knees bent under the duvet, chin tipped down and her gaze coming up the lens. A lipstick-stained glass stands on the nightstand, her dress is folded over a chair,\n\nand the curtains are drawn against the night. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nTwo warm bedside lamps make the only light in the suite, one on each side of the bed,\n\nso her face is lit evenly and the far wall drops into brown shadow.\n\nThe camera sits at mattress height on the near side for an upper-body vertical frame,\n\nher crown at the top and her hips at the bottom. She wears a black lace bra covering her chest and matching lace briefs,\n\na fine gold chain at her throat and nothing at her wrists, and lies back against the propped pillows with one arm above her head and the other resting across her stomach, her knees bent under the duvet, chin tipped down and her gaze coming up the lens. A lipstick-stained glass stands on the nightstand, her dress is folded over a chair,\n\nand the curtains are drawn against the night. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 1컷. L4 — 란제리가 가장 바깥 옷입니다. 침대 양옆 스탠드를 광원으로 써서 얼굴이 고르게 살고 벽은 갈색으로 떨어지게 했습니다. 이불을 무릎까지 올려 하체는 가립니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A02",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 18 · 거품 욕조 — 젖은 팔과 김",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L5",
      "욕조",
      "김"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nSteam thickens the air and softens the tiled wall behind her into a pale grey field, with one warm bulb above the tub giving the only edge light. The camera holds her eye height a pace from the rim for an upper-body vertical frame,\n\nher crown near the top and the waterline near the bottom.\n\nShe rests in a deep tub of opaque milky water that sits at her collarbone and hides everything below it, her shoulders and upper arms above the surface, one arm draped along the rim and the other folding a corner of foam back toward herself, a folded towel resting behind her head against the rim.\n\nA candle stub, a bar of soap and a small glass of water wait on the ledge,\n\nand her clothes are folded on a stool out of focus. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nSteam thickens the air and softens the tiled wall behind her into a pale grey field, with one warm bulb above the tub giving the only edge light. The camera holds her eye height a pace from the rim for an upper-body vertical frame,\n\nher crown near the top and the waterline near the bottom.\n\nShe rests in a deep tub of opaque milky water that sits at her collarbone and hides everything below it, her shoulders and upper arms above the surface, one arm draped along the rim and the other folding a corner of foam back toward herself, a folded towel resting behind her head against the rim.\n\nA candle stub, a bar of soap and a small glass of water wait on the ledge,\n\nand her clothes are folded on a stool out of focus. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 2컷. L5 — 불투명한 우유빛 물이 쇄골까지 차올라 그 아래가 전부 가려진다고 첫 절에 못 박았습니다. 어깨와 팔만 남기고 김으로 배경을 지워 세로 화면을 단순하게 유지합니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A03",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 19 · 스튜디오 — 시트를 두르고 무릎 세워",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L5",
      "스튜디오",
      "시트"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nA single large softbox from the viewer's left wraps her in cream light while the seamless paper behind her falls to a warm grey, with a thin white fill under her chin.\n\nThe camera is placed at her seated eye height two paces back for a full-length vertical frame,\n\nher crown at the top and both bare feet near the bottom.\n\nShe sits on a low apple box with both knees pulled high in front of her so her thighs cover her bust, a white studio sheet wrapped around her back and hips and gathered in her fists at her knees, her shoulders bare and her head tilted against one knee with her gaze flat on the lens.\n\nA pair of heels stands beside the box, a fan lies open on the floor,\n\nand a light stand shows at the very edge of the frame. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA single large softbox from the viewer's left wraps her in cream light while the seamless paper behind her falls to a warm grey, with a thin white fill under her chin.\n\nThe camera is placed at her seated eye height two paces back for a full-length vertical frame,\n\nher crown at the top and both bare feet near the bottom.\n\nShe sits on a low apple box with both knees pulled high in front of her so her thighs cover her bust, a white studio sheet wrapped around her back and hips and gathered in her fists at her knees, her shoulders bare and her head tilted against one knee with her gaze flat on the lens.\n\nA pair of heels stands beside the box, a fan lies open on the floor,\n\nand a light stand shows at the very edge of the frame. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 3컷. L5 — 무릎을 높이 세워 허벅지가 가슴을 덮는다는 것까지 적었습니다(단순히 무릎을 세우는 것만으로는 가려지지 않습니다). 시트를 무릎에서 움켜쥐게 해 손의 역할을 하나로 고정했습니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A04",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 20 · 침실 창가 — 남자 셔츠와 아침",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L4",
      "침실",
      "셔츠"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nLow morning sun through a thin curtain lays a warm stripe across her collarbone while the rest of the bedroom stays in blue shade.\n\nThe camera sits at her chest height a pace away for an upper-body vertical frame,\n\nthe curtain edge on the viewer's right and her hip at the bottom. She stands at the window holding the curtain back with one hand,\n\nwearing an oversized pale blue cotton shirt unbuttoned down the front over a black lace bra covering her chest, the tails falling over her thighs, and nothing else, her bare shoulder showing where the collar has slipped and a fine chain resting on her collarbone.\n\nA rumpled bed shows behind her, a man's watch on the sill, and a coffee cup going cold on the dresser. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nLow morning sun through a thin curtain lays a warm stripe across her collarbone while the rest of the bedroom stays in blue shade.\n\nThe camera sits at her chest height a pace away for an upper-body vertical frame,\n\nthe curtain edge on the viewer's right and her hip at the bottom. She stands at the window holding the curtain back with one hand,\n\nwearing an oversized pale blue cotton shirt unbuttoned down the front over a black lace bra covering her chest, the tails falling over her thighs, and nothing else, her bare shoulder showing where the collar has slipped and a fine chain resting on her collarbone.\n\nA rumpled bed shows behind her, a man's watch on the sill, and a coffee cup going cold on the dresser. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 4컷. L4 — 열린 셔츠 안에 가슴을 덮는 레이스 브라를 같은 절에 적었습니다. 아침 저각광 한 줄과 파란 그늘의 대비로 피부결이 살아나고, 시계와 식은 커피로 전날 밤을 암시합니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A05",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 21 · 호텔 욕실 — 타월 하나와 젖은 등",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L5",
      "욕실",
      "타월"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. A warm bulb over the mirror lights her from the front and the frosted window behind her gives a cold rim along her shoulder.\n\nThe camera is set at her chest height two paces off for an upper-body vertical frame,\n\nher crown at the top and the towel's hem at the bottom.\n\nShe stands turned three-quarters away from the lens with her face brought back over her shoulder and both eyes visible, water droplets caught sharp on her neck and shoulders.\n\nA thick white bath towel is wrapped from under her arms to mid-thigh and tucked firmly at the front, one hand holding the tuck at her collarbone and the other braced on the marble vanity. A folded robe hangs behind her, her ring sits by the basin,\n\nand the mirror is fogged to a single bright smear. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nA warm bulb over the mirror lights her from the front and the frosted window behind her gives a cold rim along her shoulder.\n\nThe camera is set at her chest height two paces off for an upper-body vertical frame,\n\nher crown at the top and the towel's hem at the bottom.\n\nShe stands turned three-quarters away from the lens with her face brought back over her shoulder and both eyes visible, water droplets caught sharp on her neck and shoulders.\n\nA thick white bath towel is wrapped from under her arms to mid-thigh and tucked firmly at the front, one hand holding the tuck at her collarbone and the other braced on the marble vanity. A folded robe hangs behind her, her ring sits by the basin,\n\nand the mirror is fogged to a single bright smear. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 5컷. L5 — 타월이 겨드랑이 아래에서 허벅지 중간까지 오고 앞에서 단단히 여며진다고 적었습니다. 김 서린 거울은 밝은 얼룩 하나로만 남겨 등이 반사되지 않게 했습니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A06",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 22 · 소파 — 가터와 검정 스타킹",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L4",
      "거실",
      "가터"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nOne floor lamp behind the sofa throws a warm pool over the cushions and leaves the rest of the living room in soft charcoal shadow.\n\nThe camera kneels at cushion height two paces away for a full-length vertical frame,\n\nher crown at the top and both feet near the bottom. She sits sideways on a deep teal velvet sofa with both legs laid along the seat and both feet inside sheer black stockings, wearing a champagne silk camisole covering her chest with fine straps, matching silk shorts, and a black garter belt holding the stockings, one strap unfastened and hanging loose.\n\nOne hand rests on the garter clip at her thigh and the other holds a book against her stomach, her chin lifted and her gaze level on the lens. A glass of wine sits on the floor,\n\na blanket has slipped to the rug,\n\nand a record sleeve lies face down on the armrest. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nOne floor lamp behind the sofa throws a warm pool over the cushions and leaves the rest of the living room in soft charcoal shadow.\n\nThe camera kneels at cushion height two paces away for a full-length vertical frame,\n\nher crown at the top and both feet near the bottom. She sits sideways on a deep teal velvet sofa with both legs laid along the seat and both feet inside sheer black stockings, wearing a champagne silk camisole covering her chest with fine straps, matching silk shorts, and a black garter belt holding the stockings, one strap unfastened and hanging loose.\n\nOne hand rests on the garter clip at her thigh and the other holds a book against her stomach, her chin lifted and her gaze level on the lens. A glass of wine sits on the floor,\n\na blanket has slipped to the rug,\n\nand a record sleeve lies face down on the armrest. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 6컷. L4 — 캐미솔과 쇼츠, 가터가 가장 바깥 옷입니다. 가터 끈 하나를 푼 상태로 두어 시선이 다리로만 흐르게 했고, 소파에 눕힌 두 다리와 두 발을 함께 적어 하체 결손을 막았습니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A07",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 23 · 루프탑 수영장 — 물가에 앉아",
    "category": "반실사",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L4",
      "루프탑",
      "수영장"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons. The last sun sits low behind the skyline and puts a bright rim along her shoulder while the water throws moving highlights up onto her legs.\n\nThe camera stands at her seated height two paces off for a full-length vertical frame,\n\nher crown at the top and both feet in the water near the bottom.\n\nShe sits on the tiled edge of a rooftop pool with both legs hanging into the water and both feet just below the surface, her weight on one hand behind her hip,\n\nwearing an opaque black one-piece swimsuit with a high neck covering her chest and a scooped back, a thin gold anklet.\n\nCity towers recede behind her,\n\na rolled towel and a pair of sandals wait by the ladder,\n\nand the pool's overflow channel runs a bright line away from her hip. A hotel key card lies beside her on the tile. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman. The last sun sits low behind the skyline and puts a bright rim along her shoulder while the water throws moving highlights up onto her legs.\n\nThe camera stands at her seated height two paces off for a full-length vertical frame,\n\nher crown at the top and both feet in the water near the bottom.\n\nShe sits on the tiled edge of a rooftop pool with both legs hanging into the water and both feet just below the surface, her weight on one hand behind her hip,\n\nwearing an opaque black one-piece swimsuit with a high neck covering her chest and a scooped back, a thin gold anklet.\n\nCity towers recede behind her,\n\na rolled towel and a pair of sandals wait by the ladder,\n\nand the pool's overflow channel runs a bright line away from her hip. A hotel key card lies beside her on the tile. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 7컷. L4 — 불투명 원피스 수영복으로 가슴과 골반을 모두 덮었습니다. 해질녘 역광으로 어깨 테두리를 세우고, 물반사광을 다리에 올려 여름 밤의 공기를 만듭니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  },
  {
    "id": "UP-PS-A08",
    "title": "[포스타입 · 반실사 · LoRA 1.3] 성인 24 · 침대 위 시트 — 등을 보인 채",
    "category": "반실사",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": [
      "업로드",
      "포스타입",
      "반실사",
      "성인",
      "유혹구도",
      "L5",
      "침실",
      "뒷모습"
    ],
    "body": "NijiSIS, semi-realistic anime fashion editorial of Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons.\n\nGrey light from a curtained window wraps her back and the far side of the bed falls into soft shadow.\n\nThe camera is set above her shoulder line and slightly behind for an upper-body vertical frame,\n\nher crown at the top and the sheet at her waist near the bottom.\n\nShe lies on her front across the bed with her cheek turned on the pillow and her arms folded under it, a white sheet drawn up over her hips and held at her lower back with one hand, so her back and shoulders are turned fully to the lens,\n\nand her thighs stay pressed tight together beneath the sheet.\n\nA cup of tea and her phone sit on the nightstand, a dress hangs on the wardrobe door,\n\nand the light through the glass stays flat and quiet. masterpiece, very aesthetic, zidiusArt.",
    "publicBody": "NijiSIS, semi-realistic anime fashion editorial of a woman.\n\nGrey light from a curtained window wraps her back and the far side of the bed falls into soft shadow.\n\nThe camera is set above her shoulder line and slightly behind for an upper-body vertical frame,\n\nher crown at the top and the sheet at her waist near the bottom.\n\nShe lies on her front across the bed with her cheek turned on the pillow and her arms folded under it, a white sheet drawn up over her hips and held at her lower back with one hand, so her back and shoulders are turned fully to the lens,\n\nand her thighs stay pressed tight together beneath the sheet.\n\nA cup of tea and her phone sit on the nightstand, a dress hangs on the wardrobe door,\n\nand the light through the glass stays flat and quiet. masterpiece, very aesthetic, zidiusArt.",
    "description": "포스타입 성인 8컷. L5 — 시트를 골반 위로 당겨 앞은 보이지 않게 하고, 엎드린 자세에서 허벅지를 붙이고 무릎을 모은다고 적었습니다. 흐린 창빛으로 등 피부결만 살리는 조용한 컷입니다. 세나(SENA) 고정 컷입니다. 판매용 복사에는 세나 인물 DNA를 빼고 화풍·구도·의상·배경만 담았습니다."
  }
];

// X 업로드 17+ — 8컷(반실사 4 · 실사 4). 2:3 세로 1024×1536.
// X 합의선(매뉴얼 v3 §2-4): 은근한 상황·앞모습 물리 가림·뒷모습 전체 노출·역바니걸까지. 유두·성기 직접 노출 없음.
const UPLOAD_X_CARDS_4 = [
  // ── 카라 애니메 (Krea 2 Anime-tuned, 9) ───────────────────────────────────────
  {
    "id": "UP-X-KAFKA03",
    "title": "[X · 카라 애니메 · LoRA 0.5] 카프카 03 · 고가도로 아래의 비",
    "category": "카라 애니메",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "카프카", "전연령", "비", "고가도로", "전신"],
    "body": `${X_ANIME_HEAD}${X_KAFKA_NL}, standing under a concrete overpass with one shoulder against a pillar and an unlit cigarette between two fingers.

She wears a long burgundy coat left open over a black high-neck top, dark trousers and heeled boots,

and rain sheets past the far edge of the shelter. The camera waits across the road at hip height,

holding her full figure with the bridge underside above her and both heels on the wet asphalt. Headlights sweep the puddles behind her and the underside of the overpass fills the top of the frame. ${X_PROP} Cool night light from the street, a warm sodium lamp above her shoulder. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "카프카의 카라 애니메 전신입니다. Krea 2 Anime-tuned는 `anime illustration of ...` 문장으로 시작해야 색이 뭉치지 않습니다. 다리 밑 윗면이 하이앵글 대신 아이레벨에서 위쪽 여백을 채워 세로 2:3이 안정적입니다."
  },
  {
    "id": "UP-X-MAKIMA03",
    "title": "[X · 카라 애니메 · LoRA 0.5] 마키마 03 · 영화관 로비의 표",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "마키마", "전연령", "영화관", "로비"],
    "body": `${X_ANIME_HEAD}${X_MAKIMA_NL}, standing in the lobby of an old cinema with two tickets held between her fingers and her braid over one shoulder.

She wears a black high-collared coat over a white shirt and a thin black tie, the coat buttoned to the throat.

A brass ticket booth and a standee glow behind her, and the carpet carries a faded pattern. The camera is just below her collarbone a step away,

cutting at her hairline and at the elbows, with the booth counter cutting in behind her shoulder.

Warm lobby light from the booth, cool blue from the street beyond the doors. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "마키마의 카라 애니메 상반신입니다. 표를 든 손 하나로 이야기를 만들고, 낡은 영화관 로비의 따뜻한 빛과 유리문 밖 파란 거리를 나눠 인물을 띄웁니다."
  },
  {
    "id": "UP-X-YOR03",
    "title": "[X · 카라 애니메 · LoRA 0.5] 요르 03 · 거실 소파의 검은 새틴",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "요르 포저", "17+", "유혹구도", "L4", "거실", "새틴"],
    "body": `${X_ANIME_HEAD}${X_YOR_NL}, sitting sideways on a sofa in a dark apartment with one elbow on the armrest and a book closed in her lap.

She wears a black satin camisole covering her chest, a sheer red knit cardigan hanging from both shoulders over it and soft grey trousers, her hair loose over her back. One knee is drawn up under her and her chin turns toward a lamp.

The camera is at her seated eye height across the coffee table, keeping her head and knees inside the frame,

with the curtained balcony door behind her. Warm lamp light on her face, blue night through the curtain. ${X_ANIME_TAIL}`,
    "description": "요르의 17+ 컷(L4)입니다. 새틴 캐미솔이 가슴을 덮고 시스루 가디건은 어깨에 걸쳐 있다고 적었습니다. 소파에 비스듬히 앉아 무릎을 세우게 해 실루엣을 만들었습니다."
  },
  {
    "id": "UP-X-JANE02",
    "title": "[X · 카라 애니메 · LoRA 0.5] 제인 도 02 · 코인세탁방의 새벽",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "제인 도", "전연령", "세탁방", "새벽"],
    "body": `${X_ANIME_HEAD}${X_JANE_NL}, perched on top of a rumbling front-load washing machine in an empty laundromat before dawn with her heels drumming the metal door. She wears a cropped black leather jacket over a grey tank that covers her chest and dark track trousers.

Both of her animal ears swivel toward the machine and her tail hangs over the drum.

The camera is at the far end of the row a step back at breastbone height, from her hairline down to the bent knee,

with the row of machines and a flickering tube light behind her. Cold fluorescent light from above, a warm vending machine panel at the wall. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "제인 도의 카라 애니메 컷입니다. 세탁기 위에 앉은 자세로 발이 드럼을 두드리는 소리가 들릴 듯하게 적었고, 형광등과 자판기 빛을 좌우로 나눴습니다."
  },
  {
    "id": "UP-X-MISATO02",
    "title": "[X · 카라 애니메 · LoRA 0.5] 미사토 02 · 옥상 철망 앞의 맥주",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "미사토", "전연령", "옥상", "야경"],
    "body": `${X_ANIME_HEAD}${X_MISATO_NL}, standing at the chain fence of a rooftop with a cold can in one hand and her jacket over her shoulders. She wears a red sleeveless top that covers her chest under the open jacket and dark shorts, the silver cross at her throat.

The city blurs below and a warning light blinks on a distant tower.

The camera is at the top of her ribs from the stairwell housing, from the top of her head to the hip bone,

with the fence wire and the skyline behind her. Cold city glow along the fence, a warm bulb over the stairwell door. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "미사토의 카라 애니메 컷입니다. 어깨에 걸친 재킷과 손의 캔으로 퇴근 직후의 시간을 만들고, 철망 너머 도시를 보케로 날려 인물을 살립니다."
  },
  {
    "id": "UP-X-TIFA01",
    "title": "[X · 카라 애니메 · LoRA 0.5] 티파 01 · 선술집 계단의 마감",
    "category": "카라 애니메",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "티파", "전연령", "선술집", "계단", "전신"],
    "body": `${X_ANIME_HEAD}${X_TIFA_NL}, standing at the foot of a wooden staircase in a closed tavern with a crate of glasses balanced on her hip.

She wears a white fitted crop tank top that covers her chest, a black mini skirt and dark fingerless gloves, a bar towel over one shoulder. Her weight rests on her back foot and her free hand holds the rail.

The camera waits at the top of the stairs, above her eye line and tilted down,

with the treads and the plank floor under both boots carrying the angle. Warm hanging lamps over the bar,

cold light from the shuttered window. ${X_PROP} ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "티파의 카라 애니메 전신입니다. 계단 위에서 내려다보는 하이앵글로 디딤판이 각도를 받치게 했고, 상자를 든 팔과 난간을 잡은 손으로 두 팔의 역할을 나눴습니다."
  },
  {
    "id": "UP-X-TIFA02",
    "title": "[X · 카라 애니메 · LoRA 0.5] 티파 02 · 호텔 발코니의 크롭 탱크",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "티파", "17+", "유혹구도", "L4", "발코니", "밤"],
    "body": `${X_ANIME_HEAD}${X_TIFA_NL}, standing on a hotel balcony at night with both hands on the rail and her head turned back toward the room. She wears a white ribbed crop tank that covers her chest and loose dark shorts, a thin chain at her waist, her hair falling over one shoulder. The sea lies dark beyond the rail and a string of harbour lights runs along the coast.

The camera is inside the room at her hip height by the open door,

cutting at her hair and at the hip with the curtain edge at the frame's side.

Warm room light behind the lens, cold sea light on her shoulder. ${X_ANIME_TAIL}`,
    "description": "티파의 17+ 컷(L4)입니다. 크롭 탱크가 가슴을 덮는다고 적었고, 발코니 난간에 두 손을 올린 뒷모습으로 등선과 바다를 함께 담았습니다."
  },
  {
    "id": "UP-X-REZE01",
    "title": "[X · 카라 애니메 · LoRA 0.5] 레제 01 · 여름 소나기의 젖은 셔츠",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "레제", "17+", "유혹구도", "L4", "비", "셔츠"],
    "body": `${X_ANIME_HEAD}${X_REZE_NL}, caught in a summer sunshower beneath a glass bus shelter with a soaked white shirt clinging to her arms. The shirt is unbuttoned to the sternum over an opaque black camisole that covers her chest, and she wrings the hem out with one hand while the other pushes her wet fringe aside.

Water beads on her collarbone and her cheeks are flushed.

The camera sits at her collarbone an arm's length off, keeping her head and torso inside the picture, with the shelter's steel frame and a sunlit street squall behind her. Hard summer light through the rain, a warm reflection off the wet pavement. ${X_ANIME_TAIL}`,
    "description": "레제의 17+ 컷(L4)입니다. 젖은 흰 셔츠 아래 불투명 캐미솔을 한 겹 적어 비침을 처리했고, 여름 소나기의 역광으로 물방울을 살렸습니다."
  },
  {
    "id": "UP-X-N2B02",
    "title": "[X · 카라 애니메 · LoRA 0.5] 2B 02 · 폐허 계단의 새벽",
    "category": "카라 애니메",
    "shot": "full",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "2B", "전연령", "폐허", "계단", "전신"],
    "body": `${X_ANIME_HEAD}${X_N2B_NL}, standing on a broken concrete stair in a collapsed building with her sword resting point-down on the step beside her.

The black combat bodysuit is zipped to the throat and the white gloves sit at her wrists, her blindfold tied as always.

Rubble spills down the flight and pale dawn comes through the shattered wall behind her. The camera is on the landing above, above her eye line and tilted down,

with the stair treads and the rubble under both boots carrying the angle. ${X_PROP} Pale morning light from the torn wall, cold shadow on the steps. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "2B의 카라 애니메 전신입니다. 검을 디딤판에 세워 손을 자연스럽게 내리고, 무너진 벽으로 들어오는 새벽 빛을 유일한 광원으로 두었습니다."
  },
  {
    "id": "UP-X-AO04",
    "title": "[X · 카라 애니메 · LoRA 0.5] 아오 04 · 크림 라떼와 단색 배경",
    "category": "카라 애니메",
    "shot": "upper",
    "ratio": "2:3 (1024×1536)",
    "tags": ["업로드", "X", "카라 애니메", "아오", "전연령", "스튜디오", "미니멀"],
    "body": `${X_ANIME_HEAD}${X_AO_DNA}, holding a tall cream latte beside her cheek inside a seamless warm-white studio. The cup is plain and unbranded with its foam level with her chin, and her free hand rests flat against the side of her thigh.

The camera stands straight in front of her at eye height an arm and a half away, a 50mm feel, cropping at the crown of her head and at the lower edge of the cup,

with the soft shadow she throws on the paper backdrop marking the floor line. One large softbox hangs high on her left, and a white bounce card at her right returns a second, weaker highlight up her jaw.

Her lips stay pressed together and lift at one side, her eyes look into the lens, and her chin drops a little. ${X_LOCK} ${X_ANIME_TAIL}`,
    "description": "12-09 리서치 반영 컷(픽시브 일일 4위 「クリームラテ」의 저밀도 미니멀 + 9위 메이크업 컷의 '제품을 얼굴 옆에 세우기' 결합). 8블록: 헤더 → 카메라 3층(한 팔 반·정면 아이레벨·50mm·정수리 위/컵 아래·배경 그림자의 바닥선) → DNA → 소품·손 → 표정 → 단색 배경 → 광원 1(좌측 소프트박스)+반사 1(우측 흰 반사판) → 화풍 마감. 태그 추천: 카라애니메, AI일러스트, 미니멀화보."
  }
];

// ── X 업로드용 작품·캐릭터 묶음 (v72) ─────────────────────────────────────────
// 카드 ID의 캐릭터 접두(`UP-X-SERA01` → `sera`)로 묶음을 정한다. 이름·설명만 여기서 관리하고,
// 컷 수는 화면이 지금 목록에서 센다(`getUploadGroupList`).
//
// v72 경계 규칙(2026-12-08 23:52 하리 님 긴급 지시) — 화풍마다 들어갈 수 있는 인물을 못 박는다.
//   · 카라선화 · 예쁜선화 · 색연필선화 · 로판웹툰체 = 우리 화풍 모델(아오·시온·민티·키라·노아·이브·노엘·하윤·다인)만
//   · 키라는 예쁜선화 전용 (카라선화에서 완전히 뺐다)
//   · 실사(RawGirl) = 인스타 계열 한국인 실사 인물만 (세라·린·세나·하윤·다인 같은 일러스트 모델 금지)
//   · 애니·게임 캐릭터 = 반실사(NijiSIS) · 카라 애니메(Krea 2 Anime-tuned) 두 화풍에만
// 위반 0건은 tests/studio.test.mjs의 「화풍별 모델 경계」 테스트가 막는다.
const X_CHARACTER_GROUPS = [
  { id: "ch-sera", label: "세라 (SERA)", short: "세라", badge: "세라", note: "우리 화풍 모델 · 반실사 3" },
  { id: "ch-rin", label: "린 (RIN)", short: "린", badge: "린", note: "우리 화풍 모델 · 반실사 2" },
  { id: "ch-sena", label: "세나 (SENA)", short: "세나", badge: "세나", note: "우리 화풍 모델 · 반실사 1" },
  { id: "ch-ao", label: "아오 (AO)", short: "아오", badge: "아오", note: "우리 화풍 모델 · 카라선화 3" },
  { id: "ch-sion", label: "시온 (SION)", short: "시온", badge: "시온", note: "우리 화풍 모델 · 카라선화 3" },
  { id: "ch-minty", label: "민티 (MINTY)", short: "민티", badge: "민티", note: "우리 화풍 모델 · 카라선화 3" },
  { id: "ch-kira", label: "키라 (KIRA)", short: "키라", badge: "키라", note: "우리 화풍 모델 · 예쁜선화 4" },
  { id: "ch-noa", label: "노아 (NOA)", short: "노아", badge: "노아", note: "우리 화풍 모델 · 예쁜선화 4" },
  { id: "ch-eve", label: "이브 (EVE)", short: "이브", badge: "이브", note: "우리 화풍 모델 · 로판웹툰체 4" },
  { id: "ch-noel", label: "노엘 (NOEL)", short: "노엘", badge: "노엘", note: "우리 화풍 모델 · 로판웹툰체 4" },
  { id: "ch-hayun", label: "하윤 (HAYUN)", short: "하윤", badge: "하윤", note: "우리 화풍 모델 · 색연필선화 4" },
  { id: "ch-dain", label: "다인 (DAIN)", short: "다인", badge: "다인", note: "우리 화풍 모델 · 색연필선화 3" },
  { id: "ch-insta", label: "인스타 실사 (INSTA)", short: "인스타", badge: "인스타", note: "인스타 계열 한국인 실사 인물 · 실사 8" },
  { id: "ch-kafka", label: "카프카 (KAFKA)", short: "카프카", badge: "카프카", note: "붕괴: 스타레일 · 반실사 1 + 카라 애니메 1" },
  { id: "ch-raiden", label: "라이덴 쇼군 (RAIDEN)", short: "라이덴", badge: "라이덴", note: "원신 · 반실사 1" },
  { id: "ch-makima", label: "마키마 (MAKIMA)", short: "마키마", badge: "마키마", note: "체인소 맨 · 반실사 1 + 카라 애니메 1" },
  { id: "ch-yor", label: "요르 포저 (YOR)", short: "요르", badge: "요르", note: "스파이 패밀리 · 반실사 1 + 카라 애니메 1" },
  { id: "ch-arle", label: "아를레키노 (ARLECCHINO)", short: "아를레키노", badge: "아를레키노", note: "원신 · 반실사 1" },
  { id: "ch-jane", label: "제인 도 (JANE DOE)", short: "제인 도", badge: "제인 도", note: "젠레스 존 제로 · 카라 애니메 1" },
  { id: "ch-n2b", label: "2B", short: "2B", badge: "2B", note: "니어 오토마타 · 카라 애니메 1" },
  { id: "ch-misato", label: "미사토 (MISATO)", short: "미사토", badge: "미사토", note: "신세기 에반게리온 · 카라 애니메 1" },
  { id: "ch-tifa", label: "티파 (TIFA)", short: "티파", badge: "티파", note: "파이널 판타지 VII · 카라 애니메 2" },
  { id: "ch-reze", label: "레제 (REZE)", short: "레제", badge: "레제", note: "체인소 맨 · 카라 애니메 1" }
];

const X_CHARACTER_LABELS = Object.fromEntries(X_CHARACTER_GROUPS.map(group => [group.id, group.label]));



const UPLOAD_PROMPT_CATALOG = {
  "postype": [...UPLOAD_POSTYPE_CARDS],
  "crack": [...UPLOAD_CRACK_CARDS, ...UPLOAD_CRACK_17_CARDS, ...UPLOAD_CRACK_ADULT_CARDS],
  "x": [...UPLOAD_X_CARDS, ...UPLOAD_X_CARDS_2, ...UPLOAD_X_CARDS_3, ...UPLOAD_X_CARDS_4]
};

const UPLOAD_CHARACTERS = {
  postype: {
    title: "포스타입",
    summary: "프롬프트북 「12컷」 생성 시트 25컷 — 전량 세나(SENA) 고정 · 반실사 NijiSIS LoRA 1.3 · 2:3 세로 1024×1536(전연령 13 · 17+ 4 · 성인 8) · 카드마다 생성용(세나) + 판매용(인물 DNA 제외) 두 벌"
  },
  crack: {
    title: "크랙",
    summary: "작품별 2편 — B안 『여사친이 계약연애를 제안했다』 51컷 · C안 『몰락 영지의 영주가 되었다』 57컷 = 108컷 (B안 1:1 슬롯 36 + 엔딩 6 + 17+ 3 + 성인 6 · C안 1:1 슬롯 42 + 엔딩 6 + 17+ 3 + 성인 6) · 엔딩은 2:3 세로 1,005×1,490 크롭 금지"
  },
  x: {
    title: "X 업로드",
    summary: "화풍 → 모델·캐릭터별 — 우리 화풍 모델과 애니·게임 캐릭터 신작 64컷(전연령 42 · 17+ 12 · 성인 10) · 2:3 세로 1024×1536"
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
  x: X_CHARACTER_GROUPS
};

// 크랙은 카드 ID 접두(B/C)와 태그(여사친 / 몰락 영지)로 작품을 가른다.
for (const card of UPLOAD_PROMPT_CATALOG.crack) {
  const tags = card.tags ?? [];
  const isC = tags.includes("몰락 영지") || tags.includes("몰락영지") || /^UP-CR-C/.test(card.id);
  const work = isC ? "work-c" : "work-b";
  card.group = work;
  card.work = UPLOAD_GROUPS.crack.find(group => group.id === work).label;
}

// 카드 ID의 캐릭터 접두(`UP-X-SERA01` → `sera`)로 캐릭터 묶음을 정한다. 이름은 X_CHARACTER_GROUPS에서
// 가져오고, 카드 배지에도 같은 이름을 쓴다.
for (const card of UPLOAD_PROMPT_CATALOG.x) {
  const prefix = card.id.replace(/^UP-X-/, "").replace(/\d+$/, "");
  card.group = "ch-" + prefix.toLowerCase();
  card.character = X_CHARACTER_LABELS[card.group] ?? prefix;
}
