// 카라 애니메(v114) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v114.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 7배치 — 캐릭터 6명 × 24장 = 144장.
// A형 5명(레제·파워·엘렌 조·제로투·치사토) + C형 1명(마린).
// A 16+8(전투 40장), C 24+0. 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 12에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V114_WORKS = [
  {
    title: "체인소 맨",
    anime: [
  {
    id: "KA-V114-REZEO03",
    title: "레제 원작 03 · 버터 옐로 원피스 · LoRA 0.5",
    category: "레제",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the window frame at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nHer butter yellow dress with a white collar and short sleeves, the thin choker set high at her collar. She waits under the awning with both hands on the strap of her bag.\n\nHer mouth holds a stubborn tilt, chin comes up on a breath, eyes flick down and back.\n\nA narrow street outside a café where the awnings hang low and the chairs are stacked. A chalkboard menu propped at the step, behind her shoulder. The distance pales.\n\nAfternoon light falls across the street in a soft band; the café glass holds a pale square of it. The shine gathers at the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO04",
    title: "레제 원작 04 · 카페 앞치마 · LoRA 0.5",
    category: "레제",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the counter rail at her waist fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA white shirt under a black café apron with the straps crossed at her back. She wipes the counter edge with a folded cloth in one hand.\n\nHer mouth stays grave in the middle, her chin draws up slowly, and her eyes stay half closed.\n\nA café counter where the espresso machine hisses and the paper cups stand in rows, a folded napkin at the counter lip a step to her side. A wide margin opens up.\n\nWarm light comes off the machine hood, and the steel front keeps a soft shine. The light pools on the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO05",
    title: "레제 원작 05 · 보랏빛 니트 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the balcony rail at her shoulder carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA soft purple knit over a cream collar and a dark skirt. She leans at the window rail with one sleeve drawn over her hand.\n\nHer mouth closes on a swallowed laugh and her chin stays gently high; her eyes travel slowly aside.\n\nA back lane where the balconies run above and the drainpipes climb the brick, a bicycle chained to the pipe below past her elbow. Headroom opens above her.\n\nGrey daylight comes down between the walls. The upper glass keeps a pale face. The highlight rests on the pull-pin ring at her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO06",
    title: "레제 원작 06 · 회색 코트 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet pavement at the bottom, with the shelter roof above giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA grey wool coat buttoned high over the yellow dress. She pauses at the corner with one hand in her coat pocket.\n\nHer mouth wobbles once and settles and her chin turns half away; her eyes stay firm and forward.\n\nA corner stop where the shelter glass is scratched and the sign hangs loose. A torn timetable taped at the shelter, at her near shoulder. The backdrop fades plain.\n\nLow cloud keeps the light flat and grey, while the shelter glass returns a soft glare. The light catches the ring clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO07",
    title: "레제 원작 07 · 흰 칼라 셔츠 · LoRA 0.5",
    category: "레제",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the shelf upright at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA white collared shirt tucked into black trousers, a narrow belt at her waist. She folds a receipt between two fingers at the till.\n\nHer mouth sets with quiet resolve, chin tips toward her shoulder, eyes hold the distance.\n\nA small grocery with one register and shelves of tinned goods. A price tag curled on the mat, by her forward hand; the overhead band stays still.\n\nCeiling tubes lay a flat white light on the aisle. The register glass carries a thin shine. The rim of it finds the ring clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO08",
    title: "레제 원작 08 · 검은 재킷 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the worn kerb at the bottom, with the gate post at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black cropped jacket over a white tee and a dark skirt. She sits on the wall with one boot braced against it.\n\nHer mouth flattens with patience and her chin lifts at the point; her eyes hold a steady watch.\n\nA low wall along a school lane where the trees lean over and the gates stand shut, a paper cup left on the wall top within her reach. The backdrop keeps its space.\n\nLate daylight comes through the leaves in pieces; the wet kerb holds a thin band. The shine gathers at the pull-ring against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO09",
    title: "레제 원작 09 · 크림 카디건 · LoRA 0.5",
    category: "레제",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the stall frame at her shoulder carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA cream cardigan worn open over a dark blouse. She gathers the cardigan at her elbows and looks up the lane.\n\nHer mouth stays small and steady; her chin draws up slowly; her eyes stay wide and clear.\n\nA market mouth where the awnings overlap and the crates stand in stacks. A folding stool set by the crates, by her forward hand. Headroom opens above her.\n\nDaylight filters through the awnings in warm pieces; the wet cobbles carry a soft sheen. The light catches the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO10",
    title: "레제 원작 10 · 여름 원피스 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry pavement at the bottom, with the door frame at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA pale yellow cotton dress with a white sash at the waist. She turns on the pavement with the skirt swinging at her knee.\n\nHer mouth lifts at the middle, chin angles to the side, eyes hold a quiet challenge.\n\nA sunlit walk where the shop doors stand wide and the trees give short shade, a stack of folded boxes by the door behind her shoulder. The backdrop keeps its space.\n\nHard summer light stands overhead and throws short shadows. The shop glass gives back a white glare. The shine gathers at the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO11",
    title: "레제 원작 11 · 겨울 스카프 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 24mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the sign bracket above fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA charcoal coat with a cream scarf wound twice at her throat. She walks the snowy street with the scarf held at her chin.\n\nHer mouth turns pensive at the corner while her chin angles down a degree and her eyes slide off and return.\n\nA street under snow where the shutters are closed and the snow sits on the signs, a crate of bottles half under snow behind her shoulder. The backdrop keeps still.\n\nFlat winter light lies across the snow, and the snow keeps a pale blue tone. The light catches the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO12",
    title: "레제 원작 12 · 비옷 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet slabs; the shutter edge at her hip fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black oiled raincoat with the hood pushed back. She stands under the eave with rain running off the hem.\n\nHer mouth closes over a word while her chin eases into a straight and her eyes stay firm and forward.\n\nA lane where the rain runs off the tiles and the gutters carry it away. A cracked pot set against the step, behind her shoulder; the upper frame stays open.\n\nRain greys the lane to one soft tone. The standing water takes the eave line. The shine gathers at the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO13",
    title: "레제 원작 13 · 검은 터틀넥 · LoRA 0.5",
    category: "레제",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the lamp cord above carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black turtleneck sweater under a purple pinafore. She rests both hands on a crate at the stall edge.\n\nHer mouth stays firm and shut, her chin hangs at an angle, and her eyes narrow with attention.\n\nA street stall where the produce stands in boxes and the scale sits on the board. A folded sack left under the trestle, at the frame edge; the backdrop keeps its space.\n\nOne lamp above the stall warms the produce, while the scale plate keeps a dull gold. The brightest edge falls on the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO14",
    title: "레제 원작 14 · 크림 블라우스 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the worn steps, the transom above carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA cream blouse with a ribbon tie at the collar and a dark pleated skirt. She sits on the café step with her hands folded over one knee.\n\nHer mouth drops into a flat set, chin swings past her shoulder, eyes drift toward the edge.\n\nThe café steps where a pot of herbs stands at the rail and the door stands open. A menu card wedged in the rail, behind her shoulder; the frame holds its air.\n\nMorning light comes up the steps in a soft wash, while the door glass holds a warm band. The rim of it finds the pull-ring against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO15",
    title: "레제 원작 15 · 보랏빛 원피스 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the stone landing; the tall window above fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA purple evening dress with a black sash and low heels. She waits at the stair head with one hand on the rail.\n\nHer mouth settles into a cool line and her chin holds a proud set; her eyes keep a pale calm.\n\nA quiet stair where the landing window is tall and the banister runs down. A folded umbrella left at the landing, beyond her far side. A wide margin opens up.\n\nCool light comes through the tall glass; the stone keeps a pale face. The shine gathers at the pull-pin ring at her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO16",
    title: "레제 원작 16 · 가죽 재킷 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet pavement; the shelter post at her shoulder fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black leather jacket over a white shirt and dark jeans. She leans on the bus shelter with her hands in her pockets.\n\nHer mouth carries a small weight; her chin stays gently high; her eyes narrow with attention.\n\nA bus shelter where the glass is cloudy and the bench has been recently painted. A discarded ticket under the bench, at the frame edge; the backdrop fades plain.\n\nOvercast light lies flat on the pavement, while the shelter glass holds a grey sheet. The brightest edge falls on the pull-ring against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO17",
    title: "레제 원작 17 · 긴 코트 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the dry asphalt; the rail post at her hip fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA long black coat with a high collar over the yellow dress. She stands at the crossing with the coat drawn close.\n\nHer mouth holds the shape of a question, chin settles back and still, eyes keep a soft focus.\n\nA wide crossing where the signal stands at the corner and the stripes run clean. A fallen leaf pressed on the stripes, near her hip line. The upper frame breathes.\n\nLate afternoon light stretches across the crossing. The signal glass keeps a small bright point. The brightest edge falls on the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEO18",
    title: "레제 원작 18 · 반소매 셔츠 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone quay at the bottom, with the mooring ring at her hip giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA short-sleeved shirt with the collar open and a thin belt at her waist. She sits on the harbour wall with her ankles crossed.\n\nHer mouth rises at one corner and her chin angles down a degree; her eyes narrow at the rim.\n\nA harbour wall where the mooring rings run along the stone and the boats sit low. A coiled rope left on the wall, within her reach. The frame holds its air.\n\nThe last light lies along the water in one band, while the water answers in a pale line. The light catches the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-REZEB01",
    title: "레제 전투 01 · 폭발 직전 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the cracked paving; the crate end at her hip fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nHer yellow dress with the sleeves pushed to the elbow and the choker bright. She steps forward as a ring of sparks gathers at her palm.\n\nHer mouth parts and closes once while her chin sits firmly at rest and her eyes drift to the side.\n\nA shuttered lane where the rubbish sits in bags and the walls are marked, a burst crate lying on its side in the open beside her. The far field stays clear.\n\nA single lamp at the corner keeps the lane dim, and the wet paving returns a red point. A bright line runs along the ring clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB02",
    title: "레제 전투 02 · 불꽃 목격 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry asphalt at the bottom, with the sign post at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black jacket over the yellow dress with the collar turned up. She raises one hand and a flame runs out along the road.\n\nHer mouth softens by a degree, her chin lifts at the point, and her eyes narrow at the rim.\n\nA river road where the guard rail runs straight and the far bank sits in haze. A fallen sign lying against the rail, by her forward hand; a wide margin opens up.\n\nDusk light thins along the water in one band. The rail keeps a warm line of it. The rim of it finds the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB03",
    title: "레제 전투 03 · 물가 폭발 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the worn planks, the mooring post at her waist carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA white shirt with the sleeves bound back and the black choker set. She plants her feet and the water lifts in a white wall.\n\nHer mouth rests on a small breath and her chin draws up slowly; her eyes hold their own counsel.\n\nA pier end where the planks run out over the water and the moorings stand bare, a torn float snagged on the post a step to her side. The corners hold still.\n\nThe river holds the sky in one pale sheet; the water breaks it into bright pieces. The brightest edge falls on the ring clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB04",
    title: "레제 전투 04 · 도주 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet cobbles, the wall pipe at her shoulder carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA grey coat with the hem caught back and the dress under it. She runs the lane with one arm out and sparks trailing behind.\n\nHer mouth draws in on a slow breath, chin eases into a straight, eyes hold a long look.\n\nA narrow lane where the fire escapes climb the walls and the bins stand in a row. A fallen lid rolling by the step, within her reach. The backdrop keeps still.\n\nOne window above throws a square of light down. The wet cobbles carry it as a soft sheet, and the light pools on the pull-ring against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB05",
    title: "레제 전투 05 · 창고 결전 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the concrete floor, the pallet edge at her hip carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA purple knit with the sleeves shoved up and the collar open. She turns in the aisle and a blast opens the crates behind her.\n\nHer mouth flattens into a hard line, chin settles back and still, eyes flick down and back.\n\nA warehouse floor where the crates stand in towers and the roof lights hang low. A split pallet lying in the aisle, at the lower corner; clear air fills the upper frame.\n\nHanging lamps throw cones through the dust, and the concrete keeps a dull sheen. The highlight rests on the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB06",
    title: "레제 전투 06 · 옥상 폭발 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA black coat with the belt cinched and the yellow dress beneath. She stands at the parapet with one palm open and the air shaking.\n\nHer mouth melts into an easy curve; her chin lifts with her breath; her eyes stay clear and open.\n\nA rooftop parapet where the tank stands on legs and the city lies flat beyond. A bent vent pipe at the parapet, beyond her far side; the far field stays clear.\n\nCity light rises from below and the sky stays dark. The tank keeps a grey curve of it. The highlight rests on the ring clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB07",
    title: "레제 전투 07 · 피격 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the broken concrete; the sign edge at her shoulder fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nHer coat torn at one shoulder and the dress grey with ash. A blast throws her back and she catches herself on one knee.\n\nHer mouth opens on a sound and her chin eases into a straight; her eyes keep a pale calm.\n\nA street filled with low smoke where the shop fronts stand broken and the glass lies out, a fallen sign flat in the debris by her forward hand. The upper frame stays open.\n\nFires behind the smoke give a low orange light. The wet rubble carries red points, and the rim of it finds the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-REZEB08",
    title: "레제 전투 08 · 필살 · LoRA 0.5",
    category: "레제",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레제",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the steel deck at the bottom, with the cable at her shoulder giving the lens its height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nA crisp white shirt with the cuffs rolled and the dark skirt. She lifts both hands and the whole span shakes with fire.\n\nHer mouth relaxes at the corners, chin lifts at the point, eyes rest on the light.\n\nA bridge deck where the cables climb and the water runs far below. A snapped lamp bracket on the rail, by her forward hand. The frame keeps its calm.\n\nStorm light comes through the cables in long streaks. The wet steel keeps a cold line. The highlight rests on the pull-ring against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERO03",
    title: "파워 원작 03 · 흰 셔츠 넥타이 · LoRA 0.5",
    category: "파워",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the door frame at her hip carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA white button shirt with a loose black tie and dark trousers. She stands in the corridor with both hands in her pockets.\n\nHer mouth flattens into a hard line while her chin drops toward her collar and her eyes open wide and quiet.\n\nA public-safety corridor where the doors run in a line and the notice board hangs at the end, a mop left against the wall rail by her forward hand. The upper frame stays open.\n\nGrey daylight comes in through the tall window, and the corridor tiles keep a pale band. The shine gathers at the ragged fringe above her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO04",
    title: "파워 원작 04 · 검은 재킷 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the tank rim above giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA black jacket over the white shirt with the tie hanging loose. She sits on the tank leg with one knee up.\n\nHer mouth stays grave in the middle and her chin angles to the side; her eyes rest beneath the lashes.\n\nA rooftop where the tank stands on steel legs and the parapet runs around. A coiled hose left by the stair head, at the frame edge; the overhead band stays still.\n\nCity light rises from below and the sky stays grey. The tank keeps a dull grey curve, and the light catches the ragged fringe above her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO05",
    title: "파워 원작 05 · 공안 제복 · LoRA 0.5",
    category: "파워",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the window top above fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA dark public-safety uniform with the jacket open and the shirt beneath. She stands at the locker with the jacket half on.\n\nHer mouth smiles with the lips sealed, chin angles to the side, eyes hold their own counsel.\n\nA ready room with lockers along one wall and a bench under the window, a radio clipped to the shelf edge at the lower corner. A quiet margin sits above.\n\nOne strip light runs the length of the ceiling. The locker doors return a dim sheen. The light catches the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO06",
    title: "파워 원작 06 · 크림 스웨터 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the gravel path, the branch line above carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA cream cable sweater over a collared shirt and dark trousers. She sprawls on the bench with her arms along the back.\n\nHer mouth holds a crooked line, her chin holds its height, and her eyes trace the far line.\n\nA city park where the benches face the path and the trees stand bare. A stray can rolled under the bench, at the frame edge; a wide margin opens up.\n\nLate daylight comes through the bare branches, and the gravel keeps a warm tone. The brightest edge falls on the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO07",
    title: "파워 원작 07 · 겨울 코트 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the sign arm above carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA charcoal wool coat over the white shirt and dark trousers. She walks the street with the coat hanging open.\n\nHer mouth settles into a cool line, chin stays tucked, eyes carry a mild question.\n\nA street under snow where the shop signs stand out and the plough has passed, a snow covered crate at the kerb at her near shoulder. A quiet margin sits above.\n\nFlat winter light lies across the street; the snow keeps a pale blue tone. The shine gathers at the strawberry blonde hair at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO08",
    title: "파워 원작 08 · 비옷 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet cobbles; the bin rim at her hip fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA red raincoat over the shirt with the hood pushed back. She stands under the eave with one boot on the step.\n\nHer mouth opens on a half word; her chin stays gently high; her eyes hold the far corner.\n\nA lane where the rain runs off the gutters and the bins stand at the wall, a split bin bag by the step within her reach. The distance lies plain.\n\nRain greys the lane to one soft tone. The standing water takes the eave line. The glow settles on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO09",
    title: "파워 원작 09 · 여름 반팔 셔츠 · LoRA 0.5",
    category: "파워",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 50mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA short-sleeved white shirt with the collar open and dark shorts. She leans on the wall with her arms folded.\n\nHer mouth quirks to one side and her chin holds its height; her eyes drift to the side.\n\nA sunlit lane where the laundry hangs from the balconies and the cats sit on the walls. A crate of bottles by the drain, by her forward hand. The frame holds its air.\n\nHard summer light stands overhead and throws short shadows, and the wall tiles give back a soft glare. The light pools on the strawberry blonde hair at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO10",
    title: "파워 원작 10 · 트레이닝복 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the track surface, the fence rail at her shoulder carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA dark track jacket with a white stripe and matching trousers. She walks the track with her hands behind her head.\n\nHer mouth keeps a bright edge and her chin eases back a fraction; her eyes narrow with attention.\n\nA school yard where the track runs around and the fence stands high, a discarded ball under the fence rail beyond her far side. The frame keeps its calm.\n\nClear daylight stands over the track in a wide wash, while the fence wire keeps a cold line. A bright line runs along the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO11",
    title: "파워 원작 11 · 검은 후드 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the pavement at the bottom, with the sign box above giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA black hood over the white shirt with the sleeves pushed up. She crouches by the stand with a can in one hand.\n\nHer mouth closes over a word and her chin hangs at an angle; her eyes turn toward the sound.\n\nA convenience store front where the cooler glows and the stand sits by the door. A stack of baskets by the door frame, behind her shoulder. A quiet margin sits above.\n\nCeiling light spills out of the door in a flat sheet, while the cooler glass keeps a cold glow. The brightest edge falls on the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO12",
    title: "파워 원작 12 · 줄무늬 셔츠 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the tiled walk at the bottom, with the rail top at her hip giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA striped shirt with the cuffs rolled and dark trousers. She sits on the rail with one leg swinging.\n\nHer mouth melts into an easy curve, her chin lifts with her breath, and her eyes fix past the camera.\n\nA laundry front where the machines turn behind glass and the baskets stand in a row, a folded basket set at the rail near her hip line. Clear air fills the upper frame.\n\nFluorescent light comes through the glass in a cold tone. The glass keeps a pale copy of the room, and the shine gathers at the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO13",
    title: "파워 원작 13 · 가죽 재킷 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the ballast at the bottom, with the signal post at her hip giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA black leather jacket over a white tee and dark jeans. She waits at the barrier with her chin lifted.\n\nHer mouth settles into a knowing curve, her chin lifts at the point, and her eyes stay cool and grey.\n\nA crossing where the barrier stands up and the rails run straight to the horizon. A loose tie plate lying by the rails, behind her shoulder. The distance reads pale.\n\nLate light runs along the rails in one line. The steel keeps a warm edge. A bright line runs along the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO14",
    title: "파워 원작 14 · 니트 조끼 · LoRA 0.5",
    category: "파워",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the shelf label at her shoulder carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA dark knit vest over the white shirt and a dark skirt. She pulls a book from the shelf with both hands.\n\nHer mouth stays small and steady, chin stays gently high, eyes soften slowly.\n\nA library aisle where the shelves run high and the reading table sits at the end. A title card left on the return cart, a step to her side. The backdrop keeps its space.\n\nEven light falls along the aisle from the end window. The shelf tops keep a soft band, and the light pools on the ragged fringe above her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO15",
    title: "파워 원작 15 · 목도리 셔츠 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the path stones; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA cream scarf over the white shirt and a black coat open. She walks the rail with one hand trailing above it.\n\nHer mouth curves on a held smile; her chin lifts with her breath; her eyes stay dark and still.\n\nA river walk where the railing runs along the water and the barge sits low, a fishing float caught at the rail near her hip line. A quiet margin sits above.\n\nLow winter light stretches along the water; the river carries a long pale band. The rim of it finds the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO16",
    title: "파워 원작 16 · 흰 원피스 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the lantern string above her fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA white cotton dress with a dark sash at the waist. She turns at a stall with a paper fan held up.\n\nHer mouth holds the shape of a question and her chin comes up on a breath; her eyes fix past the camera.\n\nA festival street where the lanterns hang in strings and the stalls stand close. A paper lantern set on a stall rail, by her forward hand; the distance pales.\n\nLantern light warms the street from above. The stall boards keep a warm tone. The shine gathers at the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO17",
    title: "파워 원작 17 · 훈련복 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the packed sand; the yard wall above fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA dark training jacket with white tape at the cuffs and track trousers. She swings a practice blade at the post.\n\nHer mouth carries a small weight while her chin eases back a fraction and her eyes stay half closed.\n\nA training yard where the posts stand in rows and the sand has been swept. A snapped shaft lying in the sand, past her elbow; the top band holds its air.\n\nSharp daylight cuts across the yard in a hard band, and the sand keeps a bright face. The light catches the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERO18",
    title: "파워 원작 18 · 공원 차림 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the lawn grass, the branch line above carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA plain white tee with a dark overshirt and denim. She sits on the grass with her ankles crossed.\n\nHer mouth curves at a private thought and her chin holds a proud set; her eyes stay cool and grey.\n\nA park lawn where the trees stand in groups and the path curves away. A bicycle lying on its side by the path, beyond her far side; the backdrop fades plain.\n\nAfternoon light lies over the lawn in a soft field. The leaves keep a warm edge. The shine gathers at the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-POWERB01",
    title: "파워 전투 01 · 피의 망치 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the packed dirt; the wire line above fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA torn white shirt with the sleeves ripped back and the tie gone. She swings a red hammer down onto the rubble.\n\nHer mouth turns pensive at the corner, chin rises to meet the view, eyes lift past the light.\n\nA vacant lot where the fence leans and the rubble sits in heaps. A bent fence panel lying flat, past her elbow. The upper frame breathes.\n\nA single floodlight at the fence keeps the lot bright, and the wet dirt carries a red point. The rim of it finds the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB02",
    title: "파워 전투 02 · 피의 도끼 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet asphalt, the sign box above carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA black jacket with the collar up and the shirt beneath dark. She drags a red axe along the road.\n\nHer mouth thins as it opens; her chin falls a little forward; her eyes carry a mild question.\n\nA street where the cars stand stopped and the shop shutters come down. A dropped bag lying in the road, near her waist line; the depth softens behind her.\n\nBeacon light sweeps the street in slow turns. The car glass flashes with each pass, and the light catches the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB03",
    title: "파워 전투 03 · 피의 창 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the ballast stones at the bottom, with the rail line at her hip giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nHer white shirt with the tie loose and the cuffs torn. She hurls a red spear down the line.\n\nHer mouth presses flat for a moment, chin falls a little forward, eyes stay bright and even.\n\nA rail side where the ballast runs wide and the signal stands red. A bent signal plate at the rail, in the open beside her; depth falls away behind her.\n\nSignal light colours the rails red and dark, while the steel keeps a long red line. The highlight rests on the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB04",
    title: "파워 전투 04 · 냐코와 함께 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the fire stair above carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA dark jacket open over a white shirt with the sleeves shoved up. She stands with one hand raised while a small cat winds at her boot.\n\nHer mouth sets into an easy line and her chin keeps a steady set; her eyes hold a quiet challenge.\n\nA lane mouth where the bins stand in a row and the walls are marked. A tipped bin rolling at the kerb, at the frame edge; the top of the frame stays bare.\n\nOne lamp lights the lane and the rest goes dark; the wet cobbles keep a red sheen. A bright line runs along the strawberry blonde hair at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB05",
    title: "파워 전투 05 · 거리 추격 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry asphalt at the bottom, with the street lamp above giving the lens its height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA loose white shirt with the sleeves rolled and the tie flying. She runs the lane with a red blade swinging wide.\n\nHer mouth parts and closes once; her chin sits firmly at rest; her eyes soften slowly.\n\nA road where the lane markings run straight and the buildings stand close. A fallen cone lying in the lane, past her elbow. A wide margin opens up.\n\nLate light runs along the lane in one band; the shop glass keeps a warm glare. The light pools on the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB06",
    title: "파워 전투 06 · 옥상 추격 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the rooftop gravel, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA black jacket open over the shirt and the trousers torn at one knee. She vaults the parapet with a hammer forming at her hand.\n\nHer mouth drops into a flat set and her chin turns half away; her eyes keep a soft focus.\n\nA rooftop corner where the parapet turns and the stair head stands open, a bent vent pipe at the corner a step to her side. The upper frame stays open.\n\nCity light rises and the sky stays black, while the parapet keeps a cold line. The light pools on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB07",
    title: "파워 전투 07 · 피격 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken bricks, the brick pile at her hip carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nHer shirt dust grey at the front and the tie lost. A blow throws her against the wall and she pushes off it.\n\nHer mouth flattens with patience, chin tips up for a moment, eyes slide off and return.\n\nA lane filled with dust where the wall has come down and the bricks lie out. A fallen brick pile by the wall, by her forward hand; headroom opens above her.\n\nDust dims the daylight to a flat grey; the broken bricks carry a dull band. The glow settles on the horns at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-POWERB08",
    title: "파워 전투 08 · 필살 · LoRA 0.5",
    category: "파워",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파워",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed dirt, the dirt heap at her hip carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nA white dress shirt with the collar open and the sleeves bound. She plants both feet and a red wall rises around her.\n\nHer mouth narrows to a point, chin angles down a degree, eyes stay cool and grey.\n\nThe middle of a vacant lot where the fence runs around and the sky stands open. A snapped fence post at the edge, at the frame edge; the frame holds its air.\n\nOne break in the clouds throws a bright band on the lot, while the wet dirt holds a white face. A bright line runs along the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "젠레스 존 제로",
    anime: [
  {
    id: "KA-V114-ELLENO01",
    title: "엘렌 조 원작 01 · 하우스키핑 제복 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the wall panel at her shoulder carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nHer black housekeeping uniform with a white apron front and a red bow at the collar. She stands at the tray with both hands folded in front.\n\nHer mouth presses flat for a moment, chin settles low, eyes travel slowly aside.\n\nA Victorian parlour where the chandelier hangs and the chairs stand along the wall. A silver pot set on the side stand, a step to her side; the frame keeps its calm.\n\nLamp light warms the room from the hearth; the polished wood keeps a soft band. The brightest edge falls on the grey shark tail behind her. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO02",
    title: "엘렌 조 원작 02 · 앞치마 차림 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the shelf above giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA white apron over the black uniform with the sleeves rolled to the elbow. She stands at the table with a knife laid flat.\n\nHer mouth drops into a flat set, chin holds a low set, eyes hold a long look.\n\nA kitchen of copper pans and a long work table with the knives in a row, a folded cloth left on the table edge at her near shoulder. The overhead band stays still.\n\nWarm light comes off the pan rail; the copper keeps a soft glow. The highlight rests on the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO03",
    title: "엘렌 조 원작 03 · 검은 재킷 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet cobbles; the pipe bracket at her shoulder fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black jacket over the white apron front and a dark skirt. She leans at the wall with her arms folded.\n\nHer mouth parts and closes once; her chin draws up slowly; her eyes hold a steady watch.\n\nA back lane where the pipes climb the brick and the bins stand in a line, a folded newspaper by the step past her elbow. A wide margin opens up.\n\nOne lamp at the lane mouth keeps the rest dim; the wet cobbles hold a red point. The rim of it finds the red streaks in her short hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO04",
    title: "엘렌 조 원작 04 · 흰 셔츠 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the rack top at her shoulder carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA white shirt with the collar sharp and a dark tie at her throat. She flips through the rack with one hand.\n\nHer mouth stays small and steady while her chin turns half away and her eyes stay firm and forward.\n\nA record shop where the sleeves stand in the racks and the counter sits at the end. A stack of sleeves on the counter, a step to her side. The background lies soft.\n\nWarm light comes down from the track lights. The counter glass keeps a thin shine, and the rim of it finds the grey shark tail behind her. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO05",
    title: "엘렌 조 원작 05 · 겨울 코트 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the packed snow; the sign arm above fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA long black coat over the uniform with a red scarf at her throat. She walks the street with the coat buttoned high.\n\nHer mouth holds the shape of a question; her chin stays tucked; her eyes stay level and cool.\n\nA street where the snow sits on the awnings and the shop signs stand out. A snow covered crate by the door, in the open beside her. The depth softens behind her.\n\nFlat winter light lies across the street. The snow keeps a pale blue tone, and the light catches the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO06",
    title: "엘렌 조 원작 06 · 여름 원피스 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the garden gravel; the tree trunk at her shoulder fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA pale cotton dress with a black sash and short sleeves. She stands at the hedge with one hand shading her eyes.\n\nHer mouth wobbles once and settles, her chin settles low, and her eyes fix past the camera.\n\nA garden where the hedges run in lines and the stone bench sits under a tree. A watering can left by the hedge, past her elbow. The top edge stays quiet.\n\nHard summer light stands overhead and throws short shadows. The leaves keep a bright edge. A bright line runs along the red streaks in her short hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO07",
    title: "엘렌 조 원작 07 · 청소 작업복 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stone landing; the tall window above fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA grey work dress with the apron tied and the sleeves rolled. She mops the landing with both hands on the handle.\n\nHer mouth curves at a private thought, her chin hangs at an angle, and her eyes fix on the foreground.\n\nA service stair where the rails run down and the landing window is tall. A folded cloth set on the stair rail, at the lower corner; the upper frame breathes.\n\nCool light comes through the tall glass. The stone keeps a pale face, and the light catches the black hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO08",
    title: "엘렌 조 원작 08 · 하우스 장갑 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the hall stand at her hip carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nThe black uniform with white gloves and the red bow set. She waits at the door with one gloved hand on the handle.\n\nHer mouth stays grave in the middle while her chin settles into place and her eyes narrow and hold.\n\nThe doorway of the parlour where the double doors stand open and the corridor runs on. A silver bell set on the hall stand, beyond her far side. The upper reach stays wide.\n\nLamp light falls from the parlour into the hall; the polished floor keeps a warm band. The light pools on the tail at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO09",
    title: "엘렌 조 원작 09 · 검은 원피스 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the balcony stone, the balcony post at her shoulder carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black sleeveless dress with a red sash and low heels. She leans on the balcony rail with the tray in one hand.\n\nHer mouth holds a dry humour, chin lifts at the point, eyes stay dark and still.\n\nA balcony where the iron rail runs around and the city lights sit below, a small dish set on the rail a step to her side. The backdrop keeps still.\n\nCity light comes up under her chin. The rail keeps a thin bright line, and the glow settles on the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO10",
    title: "엘렌 조 원작 10 · 레드 리본 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens, framing from the crown of her head to the middle of her thigh; the lamp shade at her shoulder fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black blouse with a red ribbon at the collar and a dark skirt. She stands at the shelf with a book held against her arm.\n\nHer mouth curves on a held smile while her chin angles to the side and her eyes hold the far corner.\n\nA library room where the shelves run high and the reading lamp stands at the table. A bookmark left on the table, beyond her far side. Clear air fills the upper frame.\n\nThe reading lamp throws one warm cone. The shelf glass keeps a dim sheen. The glow settles on the black hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO11",
    title: "엘렌 조 원작 11 · 외출 코트 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet pavement; the route board above fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black short coat over the uniform and a red bag on her shoulder. She waits at the shelter with her chin lifted.\n\nHer mouth sets with quiet resolve, her chin swings past her shoulder, and her eyes stay dark and still.\n\nA shelter where the glass is clean and the route board hangs above, a folded umbrella under the bench past her elbow. The distance reads pale.\n\nOvercast light lies flat on the pavement; the shelter glass holds a grey sheet. The glow settles on the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO12",
    title: "엘렌 조 원작 12 · 비옷 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet slabs, the tile line at her shoulder carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA dark raincoat with the hood up and the apron beneath. She stands under the eave with the rain hissing.\n\nHer mouth flattens with patience while her chin eases into a straight and her eyes settle near the frame.\n\nA street where the rain runs in the gutters and the shutters stand closed. A cracked pot by the door, near her hip line; a wide margin opens up.\n\nRain greys the street to one soft tone. The standing water takes the eave line. The light catches the red streaks in her short hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO13",
    title: "엘렌 조 원작 13 · 터틀넥 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the desk lip at her hip giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black turtleneck under a grey pinafore and dark tights. She stands at the desk with a folder held to her chest.\n\nHer mouth settles into a cool line, chin settles back and still, eyes flick down and back.\n\nAn office floor where the desks stand in rows and the blinds are half down, a mug set on the desk edge at the frame edge. Open air sits above.\n\nBars of daylight stripe the desks. The desk top keeps a small sheen. A bright line runs along the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO14",
    title: "엘렌 조 원작 14 · 주말 차림 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the path gravel; the branch above fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA grey knit over a white shirt and dark trousers. She walks the path with her hands in her pockets.\n\nHer mouth narrows to a point, chin settles low, eyes rest on the open air.\n\nA park path where the hedge runs low and the bench faces the pond, a folded blanket on the bench in the open beside her. The top of the frame stays bare.\n\nLate daylight comes through the hedge in pieces, and the pond keeps a pale sheet. The glow settles on the red streaks in her short hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO15",
    title: "엘렌 조 원작 15 · 밤 코트 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet pavement at the bottom, with the sign box above her giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black wool coat with the collar up and the red scarf loose. She stands at the kerb with one hand in her pocket.\n\nHer mouth buds into a pout, chin holds its height, eyes stay dark and still.\n\nA street at night where the shop signs glow and the pavement shines. A puddle spreading at the kerb, beyond her far side. A quiet margin sits above.\n\nNeon signs colour the pavement in patches. The wet stone keeps a red line, and a bright line runs along the tail at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENO16",
    title: "엘렌 조 원작 16 · 정오 응대 · LoRA 0.5",
    category: "엘렌 조",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the sill at her hip giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nThe black housekeeping uniform with the apron crisp and the red bow set at her throat. She stands at the window with a card held in both hands.\n\nHer mouth thins as it opens, chin holds a proud set, eyes stay level and cool.\n\nThe parlour window where the curtain is drawn back and the light lies across the floor. A silk flower set on the sill, past her elbow; the far field stays clear.\n\nNoon light comes in and lies across the boards, and the window glass holds a bright haze. The light pools on the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ELLENB01",
    title: "엘렌 조 전투 01 · 꼬리 휘두르기 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the shop step at her hip carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black combat dress with the skirt slit and the red bow set. She spins and the grey tail sweeps the glass aside.\n\nHer mouth eases at the far end, her chin stays quietly forward, and her eyes hold the near field.\n\nA street of broken shop fronts where the glass lies out and the signs hang loose. A fallen sign flat on the paving, behind her shoulder. The upper frame stays open.\n\nOne working streetlamp keeps the block lit, while the wet paving carries a red point. The shine gathers at the red streaks in her short hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB02",
    title: "엘렌 조 전투 02 · 발톱 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the tunnel concrete; the pipe run above her fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA dark combat jacket over the dress with the sleeves pushed up. She drives her claws into the wall and tears sideways.\n\nHer mouth sets into an easy line; her chin sits level and square; her eyes fix past the camera.\n\nA service tunnel where the pipes run along the ceiling and the lamps hang bare. A fallen pipe bracket on the floor, near her hip line; the distance pales.\n\nBare lamps throw harsh pools down the tunnel; the wet concrete keeps a cold shine. The rim of it finds the sharp tooth at her smile. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB03",
    title: "엘렌 조 전투 03 · 물기 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet boards, the door brace at her hip carrying the lens height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA fitted black combat dress with the collar open and the apron tied back. She lunges in and her teeth close on the air.\n\nHer mouth smiles with the lips sealed and her chin rises to meet the view; her eyes hold the far corner.\n\nA dock warehouse where the crates stand stacked and the water shows at the door. A split crate lying at the door, beyond her far side. The frame holds its air.\n\nHanging lamps throw cones through the dust. The wet boards keep a dull sheen. The rim of it finds the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB04",
    title: "엘렌 조 전투 04 · 돌진 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry asphalt at the bottom, with the rail top at her hip giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA short black coat with the tails flying and the red scarf behind. She breaks into a run with the tail streaming out.\n\nHer mouth tightens before it eases; her chin turns half away; her eyes keep a level stare.\n\nA coast road where the guard rail runs along the water and the lamps stand in a line, a fallen cone lying at the rail behind her shoulder. Open air sits above.\n\nDusk light thins along the water in one band; the rail keeps a warm line. The light pools on the black hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB05",
    title: "엘렌 조 전투 05 · 수중 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the shallow water; the water line at her hip fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black work combat dress dark with river water and the apron tied fast at her waist. She surges through the channel with the tail cutting the water.\n\nHer mouth opens on a short intake, her chin holds a proud set, and her eyes keep a pale calm.\n\nA flooded drain where the water runs waist deep and the mouth opens to the river. A floating plank bumping the wall, in the open beside her. The upper frame stays open.\n\nDaylight comes in from the mouth in a cold band, and the water breaks it into moving pieces. The glow settles on the tail at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB06",
    title: "엘렌 조 전투 06 · 옥상 추격 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the tank leg at her shoulder giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nThe black combat dress with the sleeves bound back. She vaults the parapet with the claws out.\n\nHer mouth draws tight at the edge, chin hangs at an angle, eyes rest on the middle distance.\n\nA rooftop where the parapet runs and the tank stands on steel legs. A bent vent pipe at the parapet, near her hip line; the top band holds its air.\n\nCity light rises from below and the sky stays black. The tank keeps a grey curve, and the shine gathers at the grey shark tail behind her. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB07",
    title: "엘렌 조 전투 07 · 피격 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken bricks at the bottom, with the brick pile at her hip giving the lens its height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nHer uniform torn at one shoulder and grey with dust. A blow throws her back and she plants a hand to turn it.\n\nHer mouth keeps a faint smile, chin lifts at the point, eyes settle on the empty air.\n\nA wall that has come down where the bricks lie out and the dust hangs. A fallen brick pile by the wall, past her elbow; open air sits above.\n\nDust dims the daylight to a flat grey. The broken bricks carry a dull band, and the light catches the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ELLENB08",
    title: "엘렌 조 전투 08 · 필살 · LoRA 0.5",
    category: "엘렌 조",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "엘렌 조",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ellen joe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the wet planks; the mooring post at her waist fixes the camera height.\n\nAn anime illustration of Ellen Joe, a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her. A small slim frame. The grey shark tail behind her is her own signature piece on every card. She is Ellen Joe from Zenless Zone Zero. Her palette stays black, red and white. 1.2::a narrow face, red eyes and short black hair with red inner streaks stay exactly the same::\n\nA black ceremonial combat dress with the bow bright and the tail raised. She leaps and the tail comes down like a hammer.\n\nHer mouth opens on a half word while her chin angles down a degree and her eyes rest past her shoulder.\n\nThe end of a pier where the water runs black and the moorings stand bare. A snapped mooring rope on the post, by her forward hand; the depth softens behind her.\n\nThe last light lies along the water in one band. The water answers in a pale line. The light pools on the grey shark tail behind her. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "달링 인 더 프랑키스",
    anime: [
  {
    id: "KA-V114-ZEROTWOO01",
    title: "제로투 원작 01 · 흰 제복 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the corridor floor; the door frame at her shoulder fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nHer white uniform coat over a red dress with the collar high. She walks the corridor with the coat swinging open.\n\nHer mouth draws in on a slow breath; her chin tips toward her shoulder; her eyes rest on the light.\n\nA plant corridor where the panels run in a line and the doors stand sealed, a cleaning cart left at the wall a step to her side. The backdrop keeps its space.\n\nCold panel light runs the corridor in a white line. The floor keeps a pale band, and the shine gathers at the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO02",
    title: "제로투 원작 02 · 붉은 파일럿 슈트 · LoRA 0.5",
    category: "제로투",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the gantry rail at her shoulder carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nHer red pilot uniform with the white panels at the chest and the collar raised. She stands by the bay with the helmet under one arm.\n\nHer mouth eases at the far end while her chin draws back slightly and her eyes travel slowly aside.\n\nA hangar deck where the frames stand in their bays and the gantries climb, a tool cart left by the cradle within her reach. Headroom opens above her.\n\nWork lights hang over the deck in cold cones, and the plating keeps a blue sheen. A bright line runs along the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO03",
    title: "제로투 원작 03 · 흰 코트 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the steel walk; the walk rail at her hip fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA long white coat over the red suit with the sleeves loose. She leans on the walk rail with her chin on her hand.\n\nHer mouth carries a small weight, chin tilts a touch inward, eyes flick down and back.\n\nA gantry walk where the rails run high and the frames stand below, a spare glove left on the rail past her elbow. The upper frame breathes.\n\nDeck lights come up from below in a cold wash, while the rail keeps a cold line. The glow settles on the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO04",
    title: "제로투 원작 04 · 붉은 원피스 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the garden path; the dome rib above her fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red cotton dress with a white collar and a dark sash. She kneels at the bed with a stem between her fingers.\n\nHer mouth opens on a sound, her chin angles to the side, and her eyes keep a soft focus.\n\nA garden dome where the beds run in curves and the glass stands high. A watering can set by the bed, behind her shoulder. The background lies soft.\n\nSoft light comes through the dome glass in a wide field. The glass keeps a pale sheet, and the highlight rests on the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO05",
    title: "제로투 원작 05 · 검은 재킷 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel treads, the railing at her hip carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA black jacket over the red suit with the zip half up. She sits on the stair with her elbows on her knees.\n\nHer mouth turns pensive at the corner, her chin eases back a fraction, and her eyes flick down and back.\n\nA stair of steel treads where the railing runs up and the deck sits below, a dropped glove on the tread beyond her far side. The upper reach stays wide.\n\nWork light comes down the stairwell in a cold band, while the treads keep a grey shine. The light pools on the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO06",
    title: "제로투 원작 06 · 여름 원피스 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the meadow grass at the bottom, with the rock at her shoulder giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA pale cotton dress with a red tie at the waist. She stands at the cliff edge with the dress pressed back.\n\nHer mouth thins toward a corner while her chin eases into a straight and her eyes carry a mild question.\n\nA clifftop meadow where the grass runs to the edge and the sea stands pale, a folded blanket on the grass at the lower corner. The upper reach stays wide.\n\nSunlight lies over the meadow in a wide wash, while the sea keeps a pale band. The light pools on the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO07",
    title: "제로투 원작 07 · 교복 차림 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the classroom floor; the board edge above fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA dark school jacket over a white shirt with a red ribbon at the collar. She sits on a desk edge with her ankles crossed.\n\nHer mouth holds its ground, chin stays tucked, eyes stay firm and forward.\n\nA classroom where the desks stand in rows and the board runs along the wall. A chalk eraser on the ledge, beyond her far side. The backdrop fades plain.\n\nMorning light comes through the tall windows, while the board keeps a pale face. The glow settles on the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO08",
    title: "제로투 원작 08 · 붉은 코트 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the vent stack at her shoulder giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red wool coat with a white scarf at her throat. She walks the snowfield with the scarf held at her chin.\n\nHer mouth holds a dry humour, chin draws up slowly, eyes slide off and return.\n\nA snowfield outside a plant where the vents steam and the lamps stand on poles, a snow covered crate by the door near her waist line. Depth falls away behind her.\n\nFlat winter light lies across the snow, while the snow keeps a pale blue tone. The rim of it finds the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO09",
    title: "제로투 원작 09 · 회색 니트 · LoRA 0.5",
    category: "제로투",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the window frame at her shoulder giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA grey knit over a white collar and a dark skirt. She sits on the sofa arm with a mug in both hands.\n\nHer mouth softens by a degree; her chin turns toward the light; her eyes soften slowly.\n\nA rest room where the sofa sits low and the window runs along one wall. A small clock set on the sill, beyond her far side; the depth softens behind her.\n\nAfternoon light comes in across the sofa. The window keeps a bright haze, and the rim of it finds the white headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO10",
    title: "제로투 원작 10 · 흰 셔츠 · LoRA 0.5",
    category: "제로투",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the ceiling panel above giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA white shirt with the sleeves rolled and a red sash knotted at the waist. She stands at the table with a tray balanced on one hand.\n\nHer mouth keeps a faint smile, chin keeps a straight line, eyes narrow with attention.\n\nA mess hall where the tables stand in rows and the counter runs along the back. A salt shaker left on the table end, beyond her far side; the far field stays clear.\n\nCeiling panels lay a flat white light on the tables, while the counter steel keeps a cold glow. The shine gathers at the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO11",
    title: "제로투 원작 11 · 비옷 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet plating, the deck house at her shoulder carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA dark raincoat with the hood back over the red uniform. She stands at the rail with the rain across her face.\n\nHer mouth rests on a small breath, chin stays gently high, eyes trace the far line.\n\nA deck where the rain blows across the plating and the rail runs around. A coiled rope left at the rail, near her waist line. The depth softens behind her.\n\nStorm light greys the deck to one tone. The wet plating keeps a cold sheen, and the light catches the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO12",
    title: "제로투 원작 12 · 파일럿 재킷 · LoRA 0.5",
    category: "제로투",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the lockers above giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red pilot jacket with the white panels and the collar high. She sits on the bench with the helmet in her lap.\n\nHer mouth keeps a bright edge; her chin turns from the middle; her eyes narrow at the rim.\n\nA pilot ready room where the lockers stand in a row and the bench runs below. A folded towel set on the bench, in the open beside her; depth falls away behind her.\n\nOne strip light runs the ceiling, while the locker doors keep a dim shine. A bright line runs along the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO13",
    title: "제로투 원작 13 · 흰 원피스 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bank earth at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA white dress with a red sash and a short cape. She stands at the bank with one hand shading her eyes.\n\nHer mouth stays grave in the middle while her chin tilts a touch inward and her eyes hold a steady watch.\n\nA lakeside bank where the reeds stand and the water lies flat, a flat stone resting at the edge at her near shoulder. The distance lies plain.\n\nLate light lies along the water in one band. The lake holds it in a wide sheet. A bright line runs along the horns at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO14",
    title: "제로투 원작 14 · 겨울 스카프 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the bench back at her hip giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red coat with a white scarf wound twice and dark gloves. She stands at the bench with the scarf held close.\n\nHer mouth drops into a flat set and her chin angles to the side; her eyes settle into a stare.\n\nA yard where the vents steam and the walkways cross above, a snow covered bench at the wall near her waist line. The distance reads pale.\n\nGrey light falls through the walkways. The snow keeps a pale band, and the glow settles on the band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO15",
    title: "제로투 원작 15 · 검은 원피스 · LoRA 0.5",
    category: "제로투",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 35mm lens, framing from the top of her hair to a point just above her knees; the ceiling above fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA black dress with a red sash and the white headband bright. She stands at the glass with one hand against it.\n\nHer mouth closes on a swallowed laugh, chin tilts a touch inward, eyes hold a quiet challenge.\n\nAn observation room where the glass runs wall to wall and the stars show beyond. A star chart left on the rail, near her hip line. The backdrop keeps its space.\n\nStarlight and panel light mix on the glass. The glass keeps a cold copy of the room. The shine gathers at the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOO16",
    title: "제로투 원작 16 · 정오 정원 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the garden gravel; the hedge line at her hip fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA pale dress with a red ribbon at the collar and a straw hat. She sits on the bench with the hat in her lap.\n\nHer mouth lifts toward speech; her chin swings past her shoulder; her eyes settle into a stare.\n\nA garden bench where the hedge runs behind and the path curves away. A watering can left at the hedge, near her waist line; the far depth thins.\n\nNoon light lies over the garden in a wide field, while the hedge keeps a warm edge. The rim of it finds the small red horns above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-ZEROTWOB01",
    title: "제로투 전투 01 · 기체 탑승 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the deck plating, the cradle arm at her shoulder carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red pilot uniform with the white panels and the helmet sealed. She steps onto the cradle as the frame lowers its hand.\n\nHer mouth holds a stubborn tilt; her chin keeps a straight line; her eyes rest past her shoulder.\n\nA hangar bay where the frame stands in its cradle and the cables run down. A fallen cable end on the deck, within her reach. The far field stays clear.\n\nWork lights hang over the bay in cold cones. The plating keeps a blue sheen, and the rim of it finds the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB02",
    title: "제로투 전투 02 · 창 돌격 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken ground, the wreckage at her hip carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red flight jacket with the collar open and the helmet off. She drives a lance forward and the ground breaks behind it.\n\nHer mouth sets into an easy line; her chin stays tucked; her eyes stay level and cool.\n\nA plain of broken ground where the wreckage lies out and the sky stands pale, a bent frame plate in the dirt at the frame edge. The overhead band stays still.\n\nGrey light lies over the plain in a wide wash, while the metal keeps a dull band. The brightest edge falls on the white headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB03",
    title: "제로투 전투 03 · 기체 사격 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wall walk; the embrasure at her shoulder fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nThe red pilot suit with the panels lit and the helmet sealed. She braces and the frame fires along the wall.\n\nHer mouth narrows to a point while her chin sits firmly at rest and her eyes stay wide and clear.\n\nA fortress wall where the embrasures run and the smoke drifts above. A spent casing lying at the wall, near her hip line. The background lies soft.\n\nFires beyond the wall give a low orange light. The wet stone carries red points. A bright line runs along the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB04",
    title: "제로투 전투 04 · 연격 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry dust, the ridge line at her shoulder carrying the lens height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red training jacket with the sleeves bound and the white panels bright. She lands three quick cuts and the dust lifts in lines.\n\nHer mouth sets with quiet resolve; her chin draws up slowly; her eyes flick down and back.\n\nA wasteland where the dust rises and the far ridge stands flat. A broken flagstaff lying in the dirt, within her reach; the backdrop fades plain.\n\nSunlight stands over the waste in a hard wash. The dust keeps a pale face. The rim of it finds the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB05",
    title: "제로투 전투 05 · 회피 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cracked deck at the bottom, with the broken span above giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red coat over the suit with the belt cinched. She twists aside as the span comes down behind her.\n\nHer mouth turns wry at the tip while her chin draws up slowly and her eyes stay bright and even.\n\nA broken bridge where the span has fallen and the cables hang loose. A fallen cable lying on the deck, within her reach; the upper frame breathes.\n\nStorm light comes through the cables in streaks. The wet steel keeps a cold line, and the light catches the white headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB06",
    title: "제로투 전투 06 · 옥상 전투 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the parapet at her hip giving the lens its height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA worn red pilot suit with the helmet under one arm. She stands at the parapet as the frame drops past.\n\nHer mouth settles into a cool line, her chin keeps a steady set, and her eyes keep a level stare.\n\nA rooftop where the vents stand in rows and the sky lies open. A bent vent cap at the parapet, at the frame edge; the top of the frame stays bare.\n\nCity light rises from below and the sky stays dark. The gravel keeps a pale sheen. The light catches the horns at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB07",
    title: "제로투 전투 07 · 피격 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the torn ground; the smoke above fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nHer suit scorched at one shoulder and grey with dust. A blast throws her back and she digs in to stop.\n\nHer mouth wobbles once and settles and her chin holds its height; her eyes settle into a stare.\n\nA plain filled with smoke where the wreckage lies out and the ground is torn. A fallen plate in the dirt, behind her shoulder. A wide margin opens up.\n\nFires behind the smoke give a low orange light. The wet dirt carries red points, and a bright line runs along the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-ZEROTWOB08",
    title: "제로투 전투 08 · 필살 · LoRA 0.5",
    category: "제로투",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제로투",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zero two, darling in the franxx, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the tower stone; the parapet at her shoulder fixes the camera height.\n\nAn anime illustration of Zero Two, a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown. A light slim frame with straight shoulders. The small red horns above her brow are her own signature pieces on every card. She is Zero Two from Darling in the Franxx. Her palette stays pink, white and red. 1.2::a round face, teal-green eyes, small red horns and a white headband stay exactly the same::\n\nA red ceremonial coat with white lining and the headband bright. She raises both arms and the frames rise from the plain.\n\nHer mouth holds the shape of a question, chin holds a proud set, eyes hold a long look.\n\nThe top of a fortress tower where the wind runs hard and the plain lies below. A snapped banner staff on the parapet, near her waist line. The air clears overhead.\n\nOne break in the clouds throws a bright column on the tower; the stone holds a white band. The light pools on the hair past her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "그 비스크 돌은 사랑을 한다",
    anime: [
  {
    id: "KA-V114-MARINO01",
    title: "마린 원작 01 · 세일러 교복 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the window sill at her hip giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nHer dark middy uniform with a pink ribbon at the collar and a pleated skirt. She leans at the lockers with one hand on the door.\n\nHer mouth holds the shape of a question while her chin stays tucked and her eyes stay clear and open.\n\nA school corridor where the lockers run along the wall and the windows stand open, a club poster taped at the door at the lower corner. The distance lies plain.\n\nMorning light comes through the open windows. The floor keeps a pale band, and the light catches the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO02",
    title: "마린 원작 02 · 교복 재킷 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the entrance tiles; the transom above fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA dark school jacket over the middy blouse and a pink ribbon. She stands at the lockers with her bag on her shoulder.\n\nHer mouth lifts at the middle and her chin turns from the middle; her eyes settle on the empty air.\n\nA school entrance where the shoe lockers stand in rows and the doors stand wide. A folded umbrella in the stand, near her waist line. The corners hold still.\n\nDaylight comes in through the doors in a wide wash, and the tiles keep a pale face. The rim of it finds the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO03",
    title: "마린 원작 03 · 카페 앞치마 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 35mm lens, framing from the crown of her head to the middle of her thigh; the counter rail at her waist fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA white shirt under a pale café apron with a ribbon at the waist. She carries a tray at her hip with a bright smile.\n\nHer mouth smiles with the lips sealed, chin eases into a straight, eyes narrow at the rim.\n\nA café counter where the cups stand in rows and the window runs along the wall. A folded napkin at the counter lip, in the open beside her; the upper frame breathes.\n\nWarm light comes off the counter lamps; the steel front keeps a soft shine. The brightest edge falls on the choker against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO04",
    title: "마린 원작 04 · 크림 니트 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA cream knit over a white collar and a dark skirt. She sits at the sill with a cup between her hands.\n\nHer mouth keeps a bright edge while her chin settles into place and her eyes stay bright and even.\n\nA café window where the sill holds a row of plants and the street runs beyond. A folded menu on the sill, within her reach; the upper reach stays wide.\n\nAfternoon light comes through the glass in a soft sheet. The glass holds a pale haze. The brightest edge falls on the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO05",
    title: "마린 원작 05 · 여름 원피스 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the dry paving; the window bay at her shoulder fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pale pink dress with a white collar and short sleeves. She turns on the pavement with a bag in one hand.\n\nHer mouth closes on a swallowed laugh while her chin holds its height and her eyes hold the distance.\n\nA shopping street where the awnings stand out and the signs hang over the walk. A folded flyer by the door, beyond her far side. The top edge stays quiet.\n\nHard summer light stands overhead and throws short shadows; the shop glass gives back a white glare. The shine gathers at the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO06",
    title: "마린 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the sign arm at her shoulder giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink wool coat over the uniform with a white scarf. She walks the street with the scarf held at her chin.\n\nHer mouth parts and closes once, chin sits level and square, eyes carry a mild question.\n\nA street where the snow sits on the awnings and the lights are strung across. A snow covered crate by the step, near her hip line. The upper frame stays open.\n\nFlat winter light lies across the street, while the snow keeps a pale blue tone. The brightest edge falls on the blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO07",
    title: "마린 원작 07 · 후드 차림 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the bin rim at her hip giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink hood over a white tee and denim. She leans at the wall with her hands behind her back.\n\nHer mouth relaxes at the corners while her chin keeps a steady set and her eyes hold the distance.\n\nA lane where the pipes climb and the bins stand in a line. A folded flyer by the step, in the open beside her. The backdrop fades plain.\n\nOne lamp at the lane mouth keeps the rest dim, and the wet cobbles keep a thin shine. The rim of it finds the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO08",
    title: "마린 원작 08 · 비옷 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet slabs, the tile line at her shoulder carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA clear raincoat with the hood back over the uniform. She stands under the eave with the rain dripping.\n\nHer mouth presses flat for a moment and her chin draws up slowly; her eyes rest past her shoulder.\n\nA street where the rain runs in the gutters and the shutters stand closed, a cracked pot by the door by her forward hand. The backdrop fades plain.\n\nRain greys the street to one soft tone. The standing water takes the eave line, and the light catches the pink tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO09",
    title: "마린 원작 09 · 앞치마 차림 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the counter lip at her hip carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink apron over a white tee and dark shorts. She stands at the counter with a spoon in one hand.\n\nHer mouth opens on a half word; her chin keeps a straight line; her eyes keep a level stare.\n\nA small kitchen where the pans hang in a row and the counter runs under the window, a folded towel on the counter a step to her side. The distance lies plain.\n\nWarm light comes down from the hood. The kettle keeps a bright curve. The shine gathers at the choker at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO10",
    title: "마린 원작 10 · 공원 차림 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the path gravel at the bottom, with the branch above giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA white tee with a pink overshirt and a dark skirt. She walks the path with a paper bag in one arm.\n\nHer mouth sets with quiet resolve; her chin draws up slowly; her eyes drift to the side.\n\nA park path where the hedge runs low and the bench faces the pond. A folded blanket on the bench, by her forward hand. The depth softens behind her.\n\nLate daylight comes through the hedge in pieces, and the pond keeps a pale sheet. The brightest edge falls on the pink tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO11",
    title: "마린 원작 11 · 옷 가게 차림 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the lamp track above giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA striped top with a pink cardigan tied at the waist and a skirt. She holds a hanger up against her shoulder.\n\nHer mouth presses into a soft mound, chin stays gently high, eyes travel slowly aside.\n\nA shop where the racks run in rows and the mirror stands at the end. A price card left on the rail, past her elbow; headroom opens above her.\n\nTrack lights run the racks in a warm band. The mirror keeps a pale copy. The highlight rests on the pink tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO12",
    title: "마린 원작 12 · 축제 차림 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cobbles, the lantern string above her carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink yukata with a white sash and a small hairpin. She turns at a stall with a fan held up.\n\nHer mouth keeps a faint smile while her chin turns half away and her eyes stay firm and forward.\n\nA festival street where the lanterns hang in strings and the stalls stand close. A paper lantern set on a stall rail, past her elbow. The backdrop keeps its space.\n\nLantern light warms the street from above, while the stall boards keep a warm tone. The brightest edge falls on the choker at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO13",
    title: "마린 원작 13 · 교복 조끼 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, an 85mm lens, framing from the top of her hair to mid-thigh, above the knee; the lamp shade at her shoulder fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA dark vest over the middy blouse with the ribbon at the collar. She stands at the shelf with a book held to her chest.\n\nHer mouth rises at one corner, chin draws back slightly, eyes rest on the middle distance.\n\nA library room where the shelves run high and the table sits under the lamp. A bookmark left on the table, near her waist line; the distance pales.\n\nThe reading lamp throws one warm cone, while the shelf glass keeps a dim sheen. The shine gathers at the choker against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO14",
    title: "마린 원작 14 · 여름 셔츠 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the boardwalk planks; the open sky above fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA short-sleeved white shirt with the collar open and a pink skirt. She leans at the rail with the bag at her feet.\n\nHer mouth settles into a knowing curve and her chin settles low; her eyes hold a steady watch.\n\nA boardwalk where the rail runs above the tide and the sand lies beyond. A straw hat set at the rail, near her waist line. A wide margin opens up.\n\nThe last light lies along the water in one band, while the wet sand keeps a pale sheet. The light pools on the hair falling at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO15",
    title: "마린 원작 15 · 수족관 차림 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the tunnel floor, the glass seam at her shoulder carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA white blouse with a pink ribbon and a dark skirt. She stands at the glass with one hand against it.\n\nHer mouth curves on a held smile, chin holds a low set, eyes travel slowly aside.\n\nAn aquarium tunnel where the blue water runs overhead and the floor stands dark. A folded map left on the rail, in the open beside her; open air sits above.\n\nBlue light moves through the tunnel in slow bands; the glass keeps a bright sheet. The glow settles on the choker against her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO16",
    title: "마린 원작 16 · 겨울 스웨터 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gravel path at the bottom, with the bench rail at her hip giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA thick cream sweater over a collared shirt and a dark skirt. She sits on the bench with her legs swinging.\n\nHer mouth lifts toward speech; her chin falls a little forward; her eyes hold a steady watch.\n\nA park where the benches face the pond and the trees stand bare. A paper cup left on the bench, at the lower corner. The distance pales.\n\nLate daylight comes through the bare branches. The pond keeps a pale face, and the shine gathers at the pink tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO17",
    title: "마린 원작 17 · 정오 교실 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to a point just above her knees; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nThe dark middy uniform with the pink ribbon bright and a cardigan over it. She stands at the window with a watering can in her hand.\n\nHer mouth quirks to one side while her chin stays gently high and her eyes open wide and quiet.\n\nThe classroom window where the curtain has been pulled back and the yard shows below. A pot of pencils on the sill, in the open beside her. The upper reach stays wide.\n\nNoon light comes in and lies across the desks, while the glass holds a bright haze. A bright line runs along the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO18",
    title: "마린 원작 18 · 방과 후 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the classroom floor; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nThe dark jacket over the middy blouse with the sleeves pushed up. She sits on a desk with her feet on the chair rail.\n\nHer mouth rests on a small breath, chin sits firmly at rest, eyes rest on the open air.\n\nA classroom where the desks stand in rows and the afternoon light comes in low. A notebook left open on the desk, in the open beside her. The depth softens behind her.\n\nLow afternoon light crosses the desks in a warm band, and the board keeps a pale face. A bright line runs along the blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO19",
    title: "마린 원작 19 · 공방 차림 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the lamp arm above carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink work apron over a white tee and denim. She stands at the table with a measure around her neck.\n\nHer mouth softens by a degree, chin eases into a straight, eyes drift to the side.\n\nA work room where the sewing table stands under a lamp and the fabric bolts lean at the wall, a spool left on the table at her near shoulder. The distance reads pale.\n\nThe work lamp throws one warm cone on the table. The fabric keeps a soft sheen. The light pools on the choker at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO20",
    title: "마린 원작 20 · 주말 차림 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the dry paving; the sign box above her fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink cardigan over a white dress with a thin belt. She walks the street with a bag in each hand.\n\nHer mouth sets into an easy line, chin hangs at an angle, eyes stay dark and still.\n\nA shopping street where the signs hang over the walk and the benches stand at the edge, a folded scarf set on the bench in the open beside her. The far field stays clear.\n\nDaylight comes down between the buildings. The shop glass returns a white glare. The rim of it finds the blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO21",
    title: "마린 원작 21 · 비 오는 창가 · LoRA 0.5",
    category: "마린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA cream knit sweater with a pink scarf wound once at her throat. She sits at the sill with the cup in both hands.\n\nHer mouth flattens with patience and her chin holds a proud set; her eyes settle with patience.\n\nA café window where the rain runs down the glass and the street blurs beyond. A small plate set on the sill, at the frame edge. The air clears overhead.\n\nGrey light comes through the wet glass. The glass keeps the street in soft pieces, and the light pools on the pink tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO22",
    title: "마린 원작 22 · 여름 저녁 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the path stones at the bottom, with the lamp arm above giving the lens its height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink cotton dress with a white sash and low shoes. She walks the path with the dress moving at her knee.\n\nHer mouth stays small and steady and her chin rises to meet the view; her eyes narrow at the rim.\n\nA river walk where the railing runs along the water and the lamps stand in a line. A folded blanket on the rail, behind her shoulder. A wide margin opens up.\n\nLamps come on one by one along the bank; the water carries the lamps away in pieces. The shine gathers at the blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO23",
    title: "마린 원작 23 · 눈 내린 거리 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the pot rim at her hip carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink padded coat with a white scarf and dark boots. She stands under the light with her hands in her pockets.\n\nHer mouth eases at the far end, her chin lifts at the point, and her eyes warm at the edges.\n\nA lane under snow where the lights hang over the walk and the walls stand close. A snow covered pot by the step, at the lower corner; the depth softens behind her.\n\nLantern light warms the snow in a soft band. The snow keeps a warm tone, and the light catches the thin black choker at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-MARINO24",
    title: "마린 원작 24 · 아침 거리 · LoRA 0.5",
    category: "마린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마린",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kitagawa marin, sono bisque doll wa koi wo suru, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry paving, the shutter edge at her shoulder carrying the lens height.\n\nAn anime illustration of Kitagawa Marin, a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat. A light slim frame with narrow shoulders. The thin black choker at her throat is her own signature piece on every card. She is Kitagawa Marin from Sono Bisque Doll wa Koi wo Suru. Her palette stays blonde, pink and black. 1.2::a round face, pink-red eyes and blonde hair tipped pink stay exactly the same::\n\nA pink overshirt over a white tee and a denim skirt. She walks the street with a toast in one hand.\n\nHer mouth tightens before it eases; her chin turns toward the light; her eyes settle near the frame.\n\nA shopping street in the early morning where the shutters are going up and the walk stands quiet, a delivery crate by the door in the open beside her. The frame keeps its calm.\n\nFirst light comes down the street in a long band, and the shutters keep a pale face. The light catches the blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "리코리스 리코일",
    anime: [
  {
    id: "KA-V114-CHISATOO01",
    title: "치사토 원작 01 · 리코리스 제복 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens, framing from the crown of her head to a point just above her knees; the bench back at her hip fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nHer red Lycoris jacket over a white shirt and a dark skirt. She stands at the bench with the case open before her.\n\nHer mouth flattens with patience; her chin settles back and still; her eyes settle near the frame.\n\nA basement room where the lockers stand in a row and the cases sit on the bench. A spare magazine set on the bench, at the frame edge; depth falls away behind her.\n\nOne strip light runs the ceiling in a white line, and the case glass keeps a cold shine. The glow settles on the short blonde hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO02",
    title: "치사토 원작 02 · 카페 앞치마 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf edge above carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA white shirt under a pale café apron with a ribbon at the waist. She carries the tray at her hip with one hand raised.\n\nHer mouth stays grave in the middle and her chin tilts a touch inward; her eyes fix on the foreground.\n\nA café counter where the cups stand in rows and the grinder sits at the end. A folded napkin at the counter lip, near her waist line. A still band sits above.\n\nWarm light comes off the counter lamps, while the steel front keeps a soft shine. A bright line runs along the short blonde hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO03",
    title: "치사토 원작 03 · 교복 차림 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the classroom floor, the desk top at her hip carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA dark school jacket over a white shirt with a red ribbon at the collar. She sits on the desk edge in a wide smile.\n\nHer mouth narrows to a point, chin eases back a fraction, eyes settle on the empty air.\n\nA classroom where the desks stand in rows and the windows run along one side, a chalk box on the ledge near her waist line. The backdrop keeps its space.\n\nMorning light comes through the tall windows; the board keeps a pale face. The rim of it finds the short blonde hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO04",
    title: "치사토 원작 04 · 후드 차림 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the fire stair above carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA cream hood over a white tee and a dark skirt. She leans at the wall with her hands behind her back.\n\nHer mouth draws tight at the edge, her chin keeps a steady set, and her eyes stay cool and grey.\n\nA lane where the pipes climb and the bins stand in a line. A folded flyer by the step, beyond her far side; the backdrop keeps still.\n\nOne lamp at the lane mouth keeps the rest dim. The wet cobbles keep a thin shine. The shine gathers at the short blonde hair at her jaw. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO05",
    title: "치사토 원작 05 · 여름 원피스 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the dry paving; the shop sign at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA pale cream dress with a red ribbon at the waist. She turns on the pavement with the skirt swinging at her knee.\n\nHer mouth softens by a degree, her chin comes up on a breath, and her eyes hold their own counsel.\n\nA street where the awnings stand out and the trees give short shade. A crate of bottles by the door, at the lower corner. The air clears overhead.\n\nHard summer light stands overhead and throws short shadows, while the shop glass gives back a white glare. The light catches the clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO06",
    title: "치사토 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the window bay at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red wool coat over the uniform and a white scarf. She walks the street with the scarf held at her chin.\n\nHer mouth holds a dry humour, her chin lifts with her breath, and her eyes settle into a stare.\n\nA street where the snow sits on the awnings and the signs stand out. A snow covered crate by the step, at the frame edge; open air sits above.\n\nFlat winter light lies across the street, and the snow keeps a pale blue tone. The highlight rests on the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO07",
    title: "치사토 원작 07 · 트레이닝복 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the path stones at the bottom, with the lamp post at her shoulder giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red track jacket with white stripes and matching trousers. She walks the path with her hands in her pockets.\n\nHer mouth thins toward a corner and her chin stays gently high; her eyes narrow with attention.\n\nA river walk where the railing runs along the water and the lamps stand in a line, a folded blanket on the rail by her forward hand. The distance lies plain.\n\nLamps come on one by one along the bank, and the water carries the lamps away in pieces. The light catches the hair at her cheek. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO08",
    title: "치사토 원작 08 · 비옷 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet slabs at the bottom, with the tile line at her shoulder giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red raincoat with the hood pushed back over the uniform. She stands under the eave with the rain dripping.\n\nHer mouth holds its ground, chin tips up for a moment, eyes narrow with attention.\n\nA lane where the rain runs in the gutters and the shutters stand closed. A cracked pot by the door, near her waist line; the background lies soft.\n\nRain greys the lane to one soft tone; the standing water takes the eave line. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO09",
    title: "치사토 원작 09 · 흰 셔츠 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the sill at her hip carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA white shirt with the sleeves rolled and a red ribbon knotted at her throat. She sits at the sill with a cup between her hands.\n\nHer mouth closes over a word, chin sits level and square, eyes settle near the frame.\n\nA café window where the sill holds a row of plants and the street runs beyond, a folded menu on the sill by her forward hand. The depth softens behind her.\n\nAfternoon light comes through the glass in a soft sheet, and the glass holds a pale haze. The light catches the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO10",
    title: "치사토 원작 10 · 검은 재킷 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the station tiles; the pillar at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA black jacket over the white shirt and a dark pleated skirt. She stands by the bench with a ticket in her hand.\n\nHer mouth carries a small weight; her chin angles down a degree; her eyes narrow at the rim.\n\nA station hall where the board hangs above and the benches stand in a row. A folded map on the bench, by her forward hand; the corners hold still.\n\nCool light falls from the board in a flat sheet, and the tiles keep a pale band. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO11",
    title: "치사토 원작 11 · 카페 원피스 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the table edge at her waist carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA cream day dress with a white collar and a short sleeve. She leans on the chair back with her chin on her hand.\n\nHer mouth sets into an easy line, chin keeps a steady set, eyes hold a long look.\n\nA café table where the chairs stand around and the window runs along the wall. A napkin folded at the setting, at the frame edge. The top band holds its air.\n\nPendant lamps hang low over the tables; the table top keeps a warm band. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO12",
    title: "치사토 원작 12 · 겨울 스웨터 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the gravel path at the bottom, with the branch above giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA cream cable sweater over a collared shirt and a dark skirt. She sits on the bench with her legs swinging.\n\nHer mouth wobbles once and settles, her chin settles low, and her eyes narrow at the rim.\n\nA park where the benches face the pond and the trees stand bare. A paper cup left on the bench, a step to her side. The far field stays clear.\n\nLate daylight comes through the bare branches, while the pond keeps a pale face. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO13",
    title: "치사토 원작 13 · 악수회 차림 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, an 85mm lens, framing from the crown of her head to a point just above her knees; the stage edge at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red jacket with a white blouse and a dark pleated skirt. She stands at the table with a flyer held up.\n\nHer mouth settles into a knowing curve and her chin eases into a straight; her eyes keep a level stare.\n\nA hall where the tables stand in rows and the banner hangs over the stage, a stack of stickers on the table at the lower corner. The frame holds its air.\n\nSpotlights warm the stage from above; the banner cloth keeps a warm tone. The brightest edge falls on the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO14",
    title: "치사토 원작 14 · 관람석 차림 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gallery steps at the bottom, with the roof beam above giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA pale track jacket over a white tee and dark shorts. She sits on the seat back with her heels on the step.\n\nHer mouth relaxes at the corners, chin turns half away, eyes rest past her shoulder.\n\nA pool gallery where the seats step down and the water shows beyond the glass, a folded towel on the rail in the open beside her. The backdrop keeps its space.\n\nLight off the water moves across the gallery; the glass holds a bright sheet. The glow settles on the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO15",
    title: "치사토 원작 15 · 여름 셔츠 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the boardwalk planks; the rail at her hip fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA short-sleeved white shirt with the collar open and dark shorts. She leans at the rail with the bag at her feet.\n\nHer mouth rises at one corner and her chin angles to the side; her eyes stay wide and clear.\n\nA boardwalk where the rail runs above the tide and the sand lies beyond, a straw hat set at the rail at the lower corner. A still band sits above.\n\nThe last light lies along the water in one band, and the wet sand keeps a pale sheet. The glow settles on the clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOO16",
    title: "치사토 원작 16 · 정오 교실 · LoRA 0.5",
    category: "치사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the curtain rod above her fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nThe dark school jacket with the ribbon at the collar and a pleated skirt. She stands at the window with a watering can in her hand.\n\nHer mouth holds a stubborn tilt; her chin holds a proud set; her eyes stay wide and clear.\n\nThe classroom window where the curtain has been pulled back and the yard shows below, a pot of pencils on the sill behind her shoulder. The corners hold still.\n\nNoon light comes in and lies across the desks. The glass holds a bright haze. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V114-CHISATOB01",
    title: "치사토 전투 01 · 탄환 회피 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the shop step at her hip carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red Lycoris jacket with the sleeves pushed up and the ribbon bright. She bends back as the shots pass over her.\n\nHer mouth closes on a swallowed laugh; her chin turns toward the light; her eyes keep a pale calm.\n\nA street of broken fronts where the glass lies out and the signs hang loose. A spent casing lying on the paving, behind her shoulder; a wide margin opens up.\n\nOne working lamp keeps the block lit, while the wet paving carries a white point. The brightest edge falls on the clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB02",
    title: "치사토 전투 02 · 근접 제압 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the fire stair above giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA black fight jacket over the white shirt with the tie loose. She steps in and turns the arm aside with one hand.\n\nHer mouth turns pensive at the corner, her chin settles low, and her eyes slide off and return.\n\nA lane where the walls stand close and the pipes run along the brick. A fallen pipe lying across the lane, behind her shoulder. Open air sits above.\n\nA single lamp at the lane mouth holds the dark back. The wet cobbles keep a cold shine. The light pools on the hair at her cheek. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB03",
    title: "치사토 전투 03 · 권총 사격 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the deck concrete at the bottom, with the light mast above giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red field jacket with the collar up and the gloves tight. She fires from the hip with the muzzle low.\n\nHer mouth curves at a private thought and her chin draws back slightly; her eyes hold the far corner.\n\nA parking deck where the pillars stand in rows and the ramp runs down. A fallen cone by the pillar, beyond her far side. Clear air fills the upper frame.\n\nStrip lights run the deck in a cold line. The pillar keeps a pale band. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB04",
    title: "치사토 전투 04 · 돌진 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry asphalt at the bottom, with the sign post at her shoulder giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA loose white shirt with the sleeves rolled and the red ribbon flying. She runs the road at a flat sprint.\n\nHer mouth opens on a short intake while her chin turns from the middle and her eyes hold the distance.\n\nA coast road where the guard rail runs and the sea stands pale. A fallen sign against the rail, past her elbow. The distance lies plain.\n\nDusk light thins along the water in one band. The rail keeps a warm line. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB05",
    title: "치사토 전투 05 · 연격 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the mat floor, the ceiling beam above carrying the lens height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red training jacket with the sleeves bound and the gloves on. She lands three quick strikes and steps back.\n\nHer mouth sets with quiet resolve, chin tips up for a moment, eyes keep a soft focus.\n\nA training hall where the mats run wall to wall and the mirrors stand along one side. A dropped pad lying on the mat, by her forward hand. The backdrop keeps still.\n\nCeiling light comes down even across the mats. The mirror keeps a pale copy. A bright line runs along the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB06",
    title: "치사토 전투 06 · 옥상 추격 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the rooftop gravel; the tank leg at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA black shell jacket over the uniform with the ribbon bright. She vaults the parapet with one hand.\n\nHer mouth holds the shape of a question and her chin sits firmly at rest; her eyes rest on the light.\n\nA rooftop where the parapet runs and the water tank stands on legs. A bent vent pipe at the parapet, a step to her side; the far depth thins.\n\nCity light rises from below and the sky stays black, and the tank keeps a grey curve. The shine gathers at the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB07",
    title: "치사토 전투 07 · 피격 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken bricks; the broken wall at her shoulder fixes the camera height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nHer jacket torn at one cuff and grey with dust. A blow turns her and she catches the wall to stay up.\n\nHer mouth holds a crooked line, chin falls a little forward, eyes soften slowly.\n\nA wall that has come down where the bricks lie out and the dust hangs. A fallen brick pile by the wall, at the lower corner. The distance reads pale.\n\nDust dims the daylight to a flat grey, and the broken bricks carry a dull band. The light pools on the ribbon at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V114-CHISATOB08",
    title: "치사토 전투 08 · 필살 · LoRA 0.5",
    category: "치사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치사토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, nishikigi chisato, lycoris recoil, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the roof membrane at the bottom, with the strut at her shoulder giving the lens its height.\n\nAn anime illustration of Nishikigi Chisato, a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear. A small light frame with quick shoulders. The red ribbon hairclip above one ear is her own signature piece on every card. She is Nishikigi Chisato from Lycoris Recoil. Her palette stays blonde, red and white. 1.2::a round face, vivid red eyes and short blonde hair with a red clip stay exactly the same::\n\nA red combat Lycoris jacket with the collar high and both hands open. She spins through the last shots and lands facing them.\n\nHer mouth turns wry at the tip and her chin lifts with her breath; her eyes trace the far line.\n\nA tower roof where the antennas stand and the city spreads below. A snapped antenna strut on the roof, at her near shoulder; the frame holds its air.\n\nOne break in the clouds throws a bright band on the roof. The antenna steel keeps a white line. A bright line runs along the hair at her cheek. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
