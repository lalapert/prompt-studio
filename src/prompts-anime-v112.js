// 카라 애니메(v112) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v112.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 5배치 — 캐릭터 6명 × 24장 = 144장.
// A형 6명(위벨·프리렌·페른·노바라·젠인 마키·미카사).
// A 16+8(전투 48장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 10에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V112_WORKS = [
  {
    title: "장송의 프리렌",
    anime: [
  {
    id: "KA-V112-UBELO01",
    title: "위벨 원작 01 · 마법사 원피스 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the door lintel above giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black sleeveless mage dress with a bone white collar and a deep green cord at her waist. She stands at the notice board with one hand on its frame.\n\nHer mouth parts on a caught answer while her chin falls level with her shoulders and her eyes settle into the shade.\n\nA stone corridor in the mage association with the doors set deep in the wall and a notice board at the far end. A folded schedule left on a narrow bench, past her near arm. Open air sits over her.\n\nCool daylight comes through the tall glass in a soft sheet. The polished stone keeps a pale band. The light catches the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO02",
    title: "위벨 원작 02 · 흰 칼라 차림 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the stand top at her hip fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA bone white blouse with a tall collar under a charcoal pinafore dress. She waits by the high opening with both hands folded behind her.\n\nHer mouth lifts toward a reply and her chin tips back slightly; her eyes warm by a degree.\n\nA waiting room of bare plaster with a row of hard chairs and a water jug on a side stand. A chipped cup set on the stand, at the frame edge near her. A broad margin opens upward.\n\nFlat daylight fills the room from one high opening, and the plaster keeps a dull white tone. The glow settles on the ribbon at her low side ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO03",
    title: "위벨 원작 03 · 여행 망토 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the track dirt, the track dirt at her boots carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA deep green travel cloak over the black mage dress with a small pouch at her hip. She pauses at the fork with her cloak gathered at one shoulder.\n\nHer mouth sets with quiet weight while her chin angles off the vertical and her eyes slide toward the glow.\n\nA forest track that splits at a mossy stone where the branches close overhead. A moss covered milestone set where the tracks divide, by her rear foot. The top edge stays calm.\n\nGreen daylight filters down through the leaves in pieces. The wet moss holds a soft colour, and the light catches the green band at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO04",
    title: "위벨 원작 04 · 겨울 코트 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the eave above giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA charcoal wool coat with a deep green scarf wound at her throat and black boots. She walks the lane with one hand holding the scarf against the wind.\n\nHer mouth opens on a held note; her chin swings past the centre; her eyes hold the lens calm.\n\nA village lane under fresh snow with the roofs loaded and the shutters drawn, a snow covered barrel beside a door beyond the frame corner. The depth behind her softens.\n\nLow winter light stretches along the lane. The snow returns it in a wide soft field. The rim of it finds the green ribbon at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO05",
    title: "위벨 원작 05 · 마을 원피스 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 28mm lens, framing from the crown of her head to a point just above her knees; the drying beam above fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA deep green day dress with a bone white apron and a plain belt. She weighs a bundle of leaves and sets it on the pan.\n\nHer mouth stays gravely still while her chin lifts toward the light and her eyes travel back to the camera.\n\nA herb shop with bunches drying from the beams and jars lined along a low counter. A brass scale standing at the counter end, past her near arm. The backdrop falls off plain.\n\nLamp light warms the counter from one side, and the jar glass holds small bright points. The rim of it finds the tie at the base of her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO06",
    title: "위벨 원작 06 · 비옷 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet boards, the post top at her hip carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA deep green rain coat with the hood down over the black dress. She stands at the dock edge with the coat dripping at her cuffs.\n\nHer mouth tightens near the middle, chin turns toward her shoulder, eyes stay dark and level.\n\nA lake dock where the rain rings on the boards and the far shore goes soft in the mist. A coiled mooring rope waiting by the post, past her near arm; the top edge stays calm.\n\nRain greys the whole shore to one tone, while the standing water holds the boathouse shape. The light pools on the green band at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO07",
    title: "위벨 원작 07 · 연구 로브 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stone floor, the stone floor at her heels carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA charcoal research robe with bone white cuffs and green embroidery at the hem. She turns a page with one finger marking her place.\n\nHer mouth stays wide and easy and her chin rises with a breath; her eyes stay fixed and sure.\n\nA mage library of tall shelves with a reading stand under a hanging lamp, a chained tome lying open on the stand, a pace to her left. The backdrop holds its distance.\n\nA lamp above the stand throws a narrow gold cone. The chained covers keep a dull shine, and the highlight rests on the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO08",
    title: "위벨 원작 08 · 검은 셔츠 차림 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the ceiling beam above giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black high-necked shirt tucked into a charcoal skirt with a green sash. She sits on the bed edge with one boot pulled off.\n\nHer mouth stays firm and forward while her chin lifts to the far corner and her eyes stay grey and even.\n\nA small inn room with a low bed and a wash stand against the plaster wall, a folded towel laid over the stand rail within reach of her hand. The background lies flat.\n\nOne candle lantern on the sill warms the room, while the wash basin keeps a pale ring of it. A bright line runs along the green ribbon in her dark green hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO09",
    title: "위벨 원작 09 · 사냥 조끼 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the path stone at the bottom, with the path stone at her boots giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA charcoal hunting vest over a deep green shirt with bone white stitching. She pauses on the path with one hand flat on the rock.\n\nHer mouth curves at a passing thought; her chin keeps a slight angle; her eyes drift down and back.\n\nA mountain path where the rock rises close on one side and the drop opens on the other, a loose stone resting against the slope beyond the frame corner. The corners stay still.\n\nHigh daylight crosses the ridge in a clear band, while the wet rock carries a grey shine. The glow settles on the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO10",
    title: "위벨 원작 10 · 긴 소매 블라우스 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the counter edge at her waist carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA bone white long sleeved blouse under a deep green stays bodice. She lifts a wand from the tray and turns it in her fingers.\n\nHer mouth holds an even line and her chin eases down a touch; her eyes hold the lens calm.\n\nA mage tool shop with wands in a tray and small boxes stacked behind the counter. A price card propped against a box, a pace to her left; the backdrop falls off plain.\n\nShop light falls warm across the counter. The wand glass holds a thin glint, and the shine gathers at the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO11",
    title: "위벨 원작 11 · 연회 드레스 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dark hall stone, the hall stone at her heels carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA bone white evening gown with a charcoal sash and a deep green shawl. She stands at the chair with the shawl loose over one arm.\n\nHer mouth eases into a small curve and her chin sets with her jaw; her eyes soften at the rim.\n\nA manor hall with the tables set along the walls and a bank of lamps burning low at the far end. A folded programme lying on a chair, past her near arm; the backdrop holds its distance.\n\nLamp light pools low along the walls; the dark stone keeps a warm band. The light catches the ribbon at her low side ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO12",
    title: "위벨 원작 12 · 목도리 차림 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the trodden snow at the bottom, with the stall board at her waist giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA charcoal coat with a bone white knitted scarf and grey mittens. She pauses at a stall with a coin held between two fingers.\n\nHer mouth keeps its own counsel; her chin rests low at her neck; her eyes rest past her shoulder.\n\nA winter market where the stalls stand under canvas and the braziers glow along the row. A crate of apples set by the stall leg, by her rear foot. The air clears above her.\n\nBrazier light warms the stalls from the ground up. The canvas keeps a low glow. The glow settles on the green band at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO13",
    title: "위벨 원작 13 · 앞치마 · LoRA 0.5",
    category: "위벨",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 28mm lens, framing from the crown of her head to the middle of her thigh; the bench edge at her waist fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA bone white work apron over the black dress with the sleeves rolled. She grinds a handful of leaves and tips them into a bowl.\n\nHer mouth stays quiet through the moment; her chin draws back a half inch; her eyes flick aside and back.\n\nA workshop where the herbs hang in bundles and a stone mortar stands on the bench. A sieve leaning against the wall, a pace to her left. A broad margin opens upward.\n\nAfternoon daylight comes in across the bench. The stone mortar carries a pale sheen. The light pools on the green ribbon at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO14",
    title: "위벨 원작 14 · 정장 재킷 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the polished boards; the desk edge at her waist fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA charcoal tailored jacket over a bone white shirt with a narrow green tie. She stands before the desk with both hands at her sides.\n\nHer mouth lifts at one corner, her chin rises with a breath, and her eyes turn aside and return.\n\nA judging room with a long desk and three tall chairs set behind it, a ledger squared at the desk corner within reach of her hand. The backdrop reads plain and soft.\n\nDaylight comes down from the high window in one column. The desk varnish keeps a thin sheen, and a bright line runs along the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO15",
    title: "위벨 원작 15 · 반소매 차림 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 28mm lens, framing from the top of her hair to both boots with the dry grass beneath them; the dry grass at her boots fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA bone white short sleeved blouse with a deep green skirt and brown boots. She walks the track with one hand trailing through the grass.\n\nHer mouth curves with old patience, her chin stays square to the view, and her eyes lower beneath the lashes.\n\nA meadow track where the grass runs high on both sides and the sky opens wide, a straw hat set down on a fence rail in the soft foreground. A still band sits overhead.\n\nHard summer sun stands overhead and throws short shadows, and the grass holds a warm pale tone. The brightest edge falls on the green ribbon at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELO16",
    title: "위벨 원작 16 · 마법사 예복 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the hall stone; the vault above fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black ceremonial mage coat with bone white piping and green clasps. She stands inside the circle with her arms at her sides.\n\nHer mouth settles into a quiet line, chin rises with a breath, eyes rest past the frame edge.\n\nA high stone hall where a circle is cut into the floor and the walls rise plain to the roof. A chalk marker left at the circle edge, by her rear foot. The upper reach stays empty.\n\nCold daylight comes down from a roof opening in one shaft. The cut circle holds a faint shine. The shine gathers at the green band at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-UBELB01",
    title: "위벨 전투 01 · 절단 마법 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the forest floor; the trunk top at her hip fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nHer black mage dress with the sleeves pushed back and the green cord drawn tight. She flicks one hand and a thin seam opens across the trunk.\n\nHer mouth draws in on a breath, her chin comes up on the inhale, and her eyes rest where the light lands.\n\nA clearing in the forest where the trees stand close and the light falls in narrow strips. A fallen log lying across the clearing edge, by her rear foot; headroom opens wide.\n\nGreen daylight drops through the leaves in thin strips. The wet bark carries a dark sheen, and the glow settles on the green ribbon at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB02",
    title: "위벨 전투 02 · 단검 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the corridor stone at the bottom, with the ceiling arch above giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black mage dress cut close at the shoulder with a deep green wrist wrap. She steps inside the guard and turns the knife aside.\n\nHer mouth settles into a quiet set while her chin turns to the far side and her eyes hold the open air.\n\nA trial corridor where the doors stand open and the floor is scored by old marks. A broken blade lying by the wall, by her rear foot; the corners stay still.\n\nTorchlight runs the corridor in uneven passes; the scored stone keeps a red edge. The brightest edge falls on the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB03",
    title: "위벨 전투 03 · 마법진 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the burnt grass at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA deep green mage cloak thrown back over the black dress. She sets her palm down and the circle flares around her feet.\n\nHer mouth rests flat and plain, chin tips back slightly, eyes hold the open air.\n\nA field beyond the village with a spell circle burnt into the grass, a scorched stake standing at the circle rim near her trailing hand. A wide margin sits overhead.\n\nLow light from the circle washes the grass in a pale band, and the scorched earth keeps a dull glow. The highlight rests on the green band at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB04",
    title: "위벨 전투 04 · 회피 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the broken floor; the rubble at her boots fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nHer charcoal coat torn at one cuff over the black dress. She twists past the strike and comes up behind the beam.\n\nHer mouth keeps a dry corner; her chin turns toward her shoulder; her eyes warm by a degree.\n\nA ruined house where the roof has fallen in and the beams lean across the room, a fallen rafter propped against the hearth at her forward edge. The backdrop holds its distance.\n\nGrey light falls through the broken roof in shafts. The wet rubble carries a thin shine. The shine gathers at the ribbon at her low side ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB05",
    title: "위벨 전투 05 · 결계 파괴 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the flagstone floor at the bottom, with the tile edge at her hip giving the lens its height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black mage coat with the collar high and green thread at the seams. She lays two fingers on the barrier and the whole sheet splits.\n\nHer mouth turns with long patience while her chin settles into a square and her eyes rest on the near edge.\n\nA trial wall where a barrier shimmers across the stone and the far side shows through, a cracked ward tile lying at the wall foot between her and the light. A broad margin opens upward.\n\nThe barrier throws a cold pale light on the flagstones. The stone keeps a blue white band. The light pools on the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB06",
    title: "위벨 전투 06 · 연속 절단 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 50mm lens, framing from the top of her hair to both shoes and a strip of the dusty stone; the dust at her boots fixes the camera height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nHer black dress with one sleeve gone and the green cord loose at her waist. She cuts three times in the air and the stones part in seams.\n\nHer mouth melts into a short laugh; her chin lifts a degree off her collar; her eyes slide toward the glow.\n\nA wall foot where the old stones stand in a long row and the dust runs along the base. A broken spear lying in the dust, at the frame edge near her. The far field stays open.\n\nHard daylight comes across the wall and casts short shadows, while the cut stone holds a white line. The rim of it finds the ribbon at her low side ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB07",
    title: "위벨 전투 07 · 피격 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken stone, the broken floor at her boots carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nHer black dress grey with dust and the green cord snapped at one end. A force throws her across the broken floor and she rolls to one knee.\n\nHer mouth holds a faint amusement and her chin comes up on the inhale; her eyes rise to meet the view.\n\nA trial hall where the floor has given way at one corner and the dust hangs in the air. A fallen column lying in the gap, near her trailing hand. The backdrop falls off plain.\n\nDust dims the daylight to a flat grey. The broken stone carries a dull band, and the rim of it finds the green tie over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-UBELB08",
    title: "위벨 전투 08 · 필살 · LoRA 0.5",
    category: "위벨",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위벨",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ubel, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hall stone, the roof opening above carrying the lens height.\n\nAn anime illustration of Übel, a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail. A slim frame with a soft waist. The green ribbon that ties her ponytail is her own signature piece on every card. She is Übel from Sousou no Frieren. Her palette stays deep green, bone white and charcoal. 1.2::a soft oval face, half-lidded green eyes and one low dark green side ponytail stay exactly the same::\n\nA black ceremonial coat with the collar open and the green ribbon pulled loose. She draws both hands apart and a web of seams opens across the hall.\n\nHer mouth rises to a challenge and her chin tips toward the glow; her eyes hold a dry amusement.\n\nThe centre of the trial hall where the circle is cut deep and the roof opens above it, a snapped chalk stick lying on the circle line in the soft foreground. The frame keeps its margin.\n\nOne shaft of daylight falls straight down the middle of the hall, and the cut circle takes a bright ring of it. The light catches the green ribbon at her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENO01",
    title: "프리렌 원작 01 · 흰 케이프 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the pale cobbles; the arch above fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white capelet over a black dress with gold trim at the hem. She stands at the ledge with the capelet settling at her shoulders.\n\nHer mouth holds a stubborn set; her chin turns toward her shoulder; her eyes hold the open air.\n\nA city street of pale stone where the arches run along the shop fronts and the cobbles gleam. A folded timetable left on a stone ledge, past her near arm; headroom opens wide.\n\nMorning daylight comes down the street in a long wash. The arch shadow cuts it into bands. A bright line runs along the capelet hem at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO02",
    title: "프리렌 원작 02 · 금 테두리 원피스 · LoRA 0.5",
    category: "프리렌",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the shelf rail at her waist giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black dress with gold thread at the collar and a plain white sash. She stands at the shelf with one finger on a spine.\n\nHer mouth holds a knowing curl while her chin tips toward the glow and her eyes keep their own counsel.\n\nA quiet library where the shelves run tall and a ladder leans at the far end. A bookmark left on a closed book, a pace to her left; depth thins out behind her.\n\nDesk lamps warm the room in separate pools. The shelved spines carry a soft colour. The light pools on the white capelet over her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO03",
    title: "프리렌 원작 03 · 여행 망토 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the needle fall, the needle fall at her boots carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white travelling cloak with the hood down over the black dress. She walks the road with the cloak drawn at one shoulder.\n\nHer mouth settles into a grave set while her chin rises with a breath and her eyes hold the lens calm.\n\nA forest road where the trunks rise straight and the ground is deep with needles. A fallen branch lying across the path, at her forward edge. The frame keeps its margin.\n\nGreen daylight comes through the canopy in soft pieces; the wet bark keeps a dark shine. The highlight rests on the capelet clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO04",
    title: "프리렌 원작 04 · 겨울 코트 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the packed snow at her boots giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA grey wool winter coat over the white capelet with bone white mittens. She pauses at the cairn with one hand on its stones.\n\nHer mouth tightens near the middle, chin hangs just under centre, eyes rest past the frame edge.\n\nA mountain pass under snow where the rocks stand bare and the wind carries the drift, a snow covered waymarker at the path edge at the frame edge near her. Depth thins out behind her.\n\nLow winter light stretches along the pass, while the snow holds the glow in a wide soft field. The brightest edge falls on the capelet clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO05",
    title: "프리렌 원작 05 · 수행 로브 · LoRA 0.5",
    category: "프리렌",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 24mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the box rail at her waist giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA plain white robe with a black underlayer and a gold cord at the waist. She stands on the step with her hands together at her chest.\n\nHer mouth lifts toward a reply; her chin sets with her jaw; her eyes drift down and back.\n\nA small village shrine with a stone step and an offering box under a low roof. A paper charm tied at the box rail, in the soft foreground; the corners stay still.\n\nSoft daylight comes through the open front in a pale sheet. The lacquer box keeps a warm edge. The highlight rests on the white capelet over her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO06",
    title: "프리렌 원작 06 · 축제 원피스 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the square cobbles, the stall board at her waist carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA deep green festival dress with gold braid at the sleeves and a white apron. She pauses at a stall with the flower held up to look at.\n\nHer mouth drops a little at the corner, her chin settles into a square, and her eyes lift toward the light.\n\nA square of stalls with the lanterns strung overhead and the fountain running at its centre. A paper lantern set down on a stall, within reach of her hand; the backdrop reads plain and soft.\n\nLantern light warms the square from above, while the fountain water carries small bright points. A bright line runs along the capelet edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO07",
    title: "프리렌 원작 07 · 비옷 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet shingle; the low eave above fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA pale grey rain cloak with the hood down over the capelet. She stands under the eave with the cloak dripping at her cuffs.\n\nHer mouth keeps its own counsel; her chin draws back a half inch; her eyes rise to meet the view.\n\nA lakeside village where the rain runs off the eaves and the boats lie pulled up on the shore. An upturned boat resting on the shingle, beyond the frame corner. The far field stays open.\n\nRain greys the whole shore to one tone, and the standing water holds the boathouse shape. The rim of it finds the white capelet at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO08",
    title: "프리렌 원작 08 · 긴 소매 차림 · LoRA 0.5",
    category: "프리렌",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the drawer line above giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black long sleeved dress with a white collar and gold buttons. She checks a price list held in one hand.\n\nHer mouth loosens after the breath, her chin angles off the vertical, and her eyes travel back to the camera.\n\nA mage shop with staves stood in a rack and drawers running along the back wall. A small box left open on the counter, at her forward edge. The backdrop holds its distance.\n\nShop light falls warm across the counter. The staff varnish keeps a thin sheen, and the brightest edge falls on the white capelet across her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO09",
    title: "프리렌 원작 09 · 앞치마 · LoRA 0.5",
    category: "프리렌",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the counter top at her waist carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white apron over the black dress with the sleeves turned back. She lifts a tray from the oven with both hands steady.\n\nHer mouth settles into a quiet set, chin sets forward and still, eyes stay wide and calm.\n\nA bakery with trays of bread behind glass and a hand written board above the counter. A wooden peel hanging at the rack side, in the soft foreground; the distance reads faint.\n\nOven light warms the room from one end, and the glass case doubles the rows of loaves. The rim of it finds the capelet hem at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO10",
    title: "프리렌 원작 10 · 모직 재킷 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the records floor; the shelf top above fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA grey wool jacket over a white blouse with a black skirt. She reaches for a box on the high shelf with one arm lifted.\n\nHer mouth sets with quiet weight, her chin turns toward her shoulder, and her eyes rest past the frame edge.\n\nA records room where the shelves run to the ceiling and the aisles are narrow, a stack of folders left open on a crate, a pace to her left. The far depth drops away.\n\nA hanging lamp runs the aisle in a narrow band; the folder covers hold a faint shine. The light pools on the capelet clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO11",
    title: "프리렌 원작 11 · 여름 원피스 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the dry grass; the fence post at her hip fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white cotton sundress with a gold ribbon at the waist. She walks the track with one hand shading her eyes.\n\nHer mouth draws in on a breath while her chin turns from the view and her eyes rest past her shoulder.\n\nA meadow track where the grass runs high and the sky opens wide above the fields, a straw hat set down on a fence post between her and the light. The distance stays pale.\n\nHard summer sun stands overhead and throws short shadows, and the grass holds a warm pale tone. The light catches the white capelet across her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO12",
    title: "프리렌 원작 12 · 검은 예복 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the hall stone at the bottom, with the column capital above giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black formal dress with gold embroidery at the collar and a white sash. She stands at the dais with her hands at her sides.\n\nHer mouth holds a faint amusement while her chin keeps a quiet level and her eyes settle into the shade.\n\nA hall of pale columns where the seats stand in rows and a raised dais waits at the end. A folded certificate lying on a seat, near her trailing hand; open air sits over her.\n\nHigh daylight comes down between the columns. The pale stone keeps a soft band, and the light catches the white capelet over her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO13",
    title: "프리렌 원작 13 · 겨울 목도리 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the trodden snow, the trodden snow at her boots carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA charcoal coat with a bone white scarf wound twice at her throat. She stands at a stall with a coin held in her fingers.\n\nHer mouth eases toward a smile, her chin stays square to the view, and her eyes narrow at the outside corner.\n\nA market street under snow where the stalls stand close and the lamps burn yellow. A crate of turnips set by a stall leg, by her rear foot. The top band stays open.\n\nLamp light comes through the flakes in slow pieces. The drifts keep a pale sheet of it, and the glow settles on the white capelet over her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO14",
    title: "프리렌 원작 14 · 마법사 로브 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone floor at the bottom, with the stand edge at her waist giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white mage robe with a black stole and gold clasps at the front. She turns a page with one finger marking her place.\n\nHer mouth presses thin and level, her chin lifts a degree off her collar, and her eyes keep a slow watch.\n\nA mage archive where the books are chained and the reading stands stand in a line, an unlit candle set in a brass dish behind her stance. A wide margin sits overhead.\n\nA lamp on the end stand throws a narrow cone, and the chained covers keep a dull shine. The light catches the capelet clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO15",
    title: "프리렌 원작 15 · 사제복 · LoRA 0.5",
    category: "프리렌",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 28mm lens, framing from the top of her hair to mid-thigh, above the knee; the window arch above fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white priestly robe with a black sash and gold piping at the sleeves. She stands at the rail with the book closed under her hand.\n\nHer mouth draws back a fraction and her chin swings past the centre; her eyes keep a slow watch.\n\nA village chapel with the pews set in two rows and a small window high on the wall. A folded stole left on the pew end, past her near arm. Depth thins out behind her.\n\nSoft daylight falls from the high window across the aisle; the stone keeps a pale colour. The glow settles on the white capelet across her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENO16",
    title: "프리렌 원작 16 · 여행 셔츠 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the broken roof above giving the lens its height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA grey travel shirt tucked into black trousers with a white capelet over it. She rests one hand on the well rim and looks down the road.\n\nHer mouth curves at a passing thought while her chin holds a steady set and her eyes settle on the distance.\n\nA ruined village where the roofs have fallen and the well stands dry in the square, a cracked bucket lying by the well beyond the frame corner. The backdrop reads plain and soft.\n\nGrey daylight lies flat across the square, and the wet stone carries a thin shine. The light pools on the white capelet across her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FRIERENB01",
    title: "프리렌 전투 01 · 졸트라크 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dark grass, the post top at her waist carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white capelet thrown back over the black dress with the gold trim bright. She points two fingers and a lance of pale light crosses the field.\n\nHer mouth eases into a small curve, chin keeps a quiet level, eyes stay wide and calm.\n\nA field beyond the village where a spell circle shows pale against the dark grass. A scorched post standing at the tree line, at the frame edge near her; the top band stays open.\n\nOne pale light rises from the circle and stays low; the wet grass carries a thin mirror. The highlight rests on the capelet hem at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB02",
    title: "프리렌 전투 02 · 지팡이 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the hall stone; the hall stone at her boots fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black mage coat with the white capelet pinned at the shoulder. She lifts the staff and the air around it bends.\n\nHer mouth opens around a slow word; her chin keeps a slight angle; her eyes stay grey and even.\n\nA trial hall where the floor is cut in a wide circle and the walls rise plain. A chalk marker left at the circle rim, just past her knee. The top band stays open.\n\nCold daylight comes down from a roof opening in one shaft, while the cut circle holds a faint shine. The shine gathers at the white capelet at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB03",
    title: "프리렌 전투 03 · 비행 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the bare rock, the bare rock at her boots carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white cloak with the edge pulled by the wind over the black dress. She steps off the lip and hangs a hand above the drop.\n\nHer mouth melts into a short laugh, her chin comes up on the inhale, and her eyes rest on the near edge.\n\nA cliff edge where the rock stands bare and the valley opens far below, a loose stone resting at the cliff edge beyond the frame corner. The backdrop keeps quiet.\n\nHigh daylight comes across the valley in a clear band, while the distant water keeps a pale line. The light catches the capelet hem at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB04",
    title: "프리렌 전투 04 · 방벽 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the road dirt; the gate beam above fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black trial coat with the white capelet held shut at the throat. She spreads one hand and a pane of light stands across the gateway.\n\nHer mouth keeps a cool curve and her chin settles into a square; her eyes stay open and still.\n\nA village gate where the posts stand worn and the road runs on between the houses, a fallen cart laid across the road by her rear foot. The far depth drops away.\n\nLate daylight comes down the road in a long wash. The gate iron holds a thin line. The light pools on the white capelet at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB05",
    title: "프리렌 전투 05 · 연격 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the forest floor; the trunk top at her hip fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nHer white capelet swung aside and the black sleeves pushed back. She casts three times in a row and the air rings after each.\n\nHer mouth curves with old patience, chin comes up on the inhale, eyes follow the glow down.\n\nA clearing where the trunks stand close and the light falls in narrow strips. A fallen log lying across the clearing edge, by her rear foot. A still band sits overhead.\n\nGreen daylight drops through the leaves in thin strips, while the wet bark carries a dark sheen. The glow settles on the capelet edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB06",
    title: "프리렌 전투 06 · 결계 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken ground; the wall gap at her hip fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA black coat grey with dust under the white capelet. She sets her feet and the barrier holds against the blow.\n\nHer mouth rises to a challenge, chin settles into a square, eyes hold the far corner.\n\nA broken wall where the stones stand uneven and the ground is strewn with them, a splintered lance lying in the rubble at the frame edge near her. Open air sits over her.\n\nTorchlight from the far side falls in a low orange. The loose stones carry red points. The brightest edge falls on the capelet hem at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB07",
    title: "프리렌 전투 07 · 피격 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken stone; the column edge at her hip fixes the camera height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nHer white capelet torn at one edge and the dress grey with dust. The blast turns her across the floor and she comes up on one knee.\n\nHer mouth tips up at one side and her chin stays gently back; her eyes drift down and back.\n\nA trial hall where the floor has given way at one corner and the dust hangs. A fallen column lying in the gap, a pace to her left. Clear air holds the upper frame.\n\nDust dims the daylight to a flat grey. The broken stone carries a dull band. The highlight rests on the capelet edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FRIERENB08",
    title: "프리렌 전투 08 · 필살 · LoRA 0.5",
    category: "프리렌",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "프리렌",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, frieren, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ruin floor, the broken roof above carrying the lens height.\n\nAn anime illustration of Frieren, an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders. A small light frame. The white capelet over her shoulders is her own signature piece on every card. She is Frieren from Sousou no Frieren. Her palette stays white, gold and deep green. 1.2::a narrow oval face, green eyes, pointed ears and white twin tails stay exactly the same::\n\nA white robe with gold clasps and the capelet spread wide behind her. She raises both hands and a ring of pale light fills the ruin.\n\nHer mouth holds an even line, chin lifts a degree off her collar, eyes harden for a moment.\n\nAn ancient ruin where the pillars stand in a ring and the sky shows through the broken roof, a carved stone lying on its side, a pace to her left. The backdrop keeps quiet.\n\nOne break in the roof drops a bright column into the ring. The carved stone holds a pale line. A bright line runs along the capelet clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNO01",
    title: "페른 원작 01 · 보라 케이프 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the corridor stone at the bottom, with the ceiling vault above giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA short purple cape over a bone white blouse and a black pleated skirt. She stands at the ledge with the cape settling at her shoulders.\n\nHer mouth stays quietly closed, her chin turns toward her shoulder, and her eyes flick aside and back.\n\nA castle corridor of pale stone with the doors set in deep and a runner worn down the middle. A folded letter resting on a window ledge, at her forward edge; the frame keeps its margin.\n\nCool daylight comes through the tall glass in a soft sheet, and the polished stone keeps a pale band. The shine gathers at the cape hem at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO02",
    title: "페른 원작 02 · 케이프 벗은 블라우스 · LoRA 0.5",
    category: "페른",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the target frame base at her waist carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA bone white blouse with a high collar tucked into the black skirt. She stands with one hand raised and her eyes on the target.\n\nHer mouth stays cut and still, chin keeps a slight angle, eyes hold a long watch.\n\nA practice room of bare boards with a target frame at the far wall and chalk marks on the floor, a chalk stub left by the wall frame at her forward edge. The backdrop holds its distance.\n\nFlat daylight fills the room from a high opening, and the waxed boards answer in a soft band. The light catches the cape clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO03",
    title: "페른 원작 03 · 여행 코트 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the needle fall at the bottom, with the branch end at her hip giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black travelling coat over the white blouse with the cape folded at her arm. She walks the road with the coat drawn at one shoulder.\n\nHer mouth melts into a short laugh while her chin sets with her jaw and her eyes lift toward the light.\n\nA forest road where the trunks stand straight and the light comes down in pieces, a fallen branch lying across the path just past her knee. The frame holds its air.\n\nGreen daylight filters through the leaves in soft pieces; the wet bark keeps a dark shine. The light pools on the cape fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO04",
    title: "페른 원작 04 · 겨울 망토 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the lamp head above giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA purple winter cloak with a bone white fur collar over the black skirt. She waits at the kerb with the cloak gathered at her throat.\n\nHer mouth warms by slow degrees; her chin turns to the far side; her eyes rest past the frame edge.\n\nA village street under snow where the roofs are loaded and the lamps burn low. A snow covered bench at the kerb, a pace to her left; the distance reads faint.\n\nLamp light sifts through the falling snow. The snow holds the glow in a wide soft field. A bright line runs along the cape edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO05",
    title: "페른 원작 05 · 시험장 제복 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the hall stone; the circle line at her waist fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black exam coat with bone white piping and a purple sash at the waist. She waits at the circle edge with both hands folded in front.\n\nHer mouth curves with old patience, chin turns from the view, eyes flick aside and back.\n\nA high hall where the chairs stand in rows and a circle is cut into the floor at the centre, a chalk marker left at the circle rim at the frame edge near her. A wide margin sits overhead.\n\nCold daylight comes down from a roof opening in one shaft; the cut circle holds a faint shine. The light pools on the cape hem at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO06",
    title: "페른 원작 06 · 마을 원피스 · LoRA 0.5",
    category: "페른",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the counter top at her waist fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA purple wool dress with a bone white collar and black buttons. She lifts a tray from the oven with both hands steady.\n\nHer mouth presses thin and level, chin presses into her fingers, eyes settle on the distance.\n\nA bakery with trays behind glass and a hand written board above the counter. A wooden peel hanging at the rack side, past her near arm; a still band sits overhead.\n\nOven light warms the room from one end. The glass case doubles the rows of loaves, and the glow settles on the cape edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO07",
    title: "페른 원작 07 · 검은 바지 차림 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the records floor; the floor at her shoes fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black shirt with the sleeves turned back over dark trousers. She reaches for a box on the high shelf with one arm lifted.\n\nHer mouth stays firm and forward and her chin tucks toward her collarbone; her eyes stay level and clear.\n\nA records room where the shelves run to the ceiling and the aisles are narrow. A stack of folders left open on a crate, at the frame edge near her; the background lies flat.\n\nA hanging lamp runs the aisle in a narrow band; the folder covers hold a faint shine. The rim of it finds the cape hem at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO08",
    title: "페른 원작 08 · 비옷 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet shingle, the low eave above carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA purple rain cape with the hood down over the white blouse. She stands under the eave with the cape dripping at her cuffs.\n\nHer mouth holds a knowing curl and her chin keeps a quiet level; her eyes keep a private focus.\n\nA lakeside village where the rain runs off the eaves and the boats lie on the shore. An upturned boat resting on the shingle, in the soft foreground. The top band stays open.\n\nRain greys the whole shore to one tone. The standing water holds the boathouse shape, and the light catches the cape fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO09",
    title: "페른 원작 09 · 축제 원피스 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the square cobbles, the square cobbles at her heels carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA purple festival dress with a white apron and black ribbon at the waist. She pauses at a stall with the flower held up to look at.\n\nHer mouth narrows into a line while her chin keeps a slight angle and her eyes hold the open air.\n\nA square of stalls with the lanterns strung overhead and the fountain running at its centre. A paper lantern set down on a stall, beyond the frame corner; a still band sits overhead.\n\nLantern light warms the square from above. The fountain water carries small bright points. The light catches the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO10",
    title: "페른 원작 10 · 마법서고 로브 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the library boards at the bottom, with the shelf rail at her waist giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black reading robe with a purple lining and bone white cuffs. She stands at the shelf with one finger on a spine.\n\nHer mouth holds a stubborn set while her chin keeps its own height and her eyes hold the lens calm.\n\nA quiet library where the shelves run tall and a ladder leans at the far end. A bookmark left on a closed book, between her and the light; the depth behind her softens.\n\nDesk lamps warm the room in separate pools, and the shelved spines carry a soft colour. The glow settles on the cape clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO11",
    title: "페른 원작 11 · 겨울 목도리 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the trodden snow at the bottom, with the stall board at her hip giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA charcoal coat with a purple knitted scarf wound twice at her throat. She stands at a stall with a coin held in her fingers.\n\nHer mouth curves and stays closed, chin holds a steady set, eyes hold the foreground.\n\nA market street under snow where the stalls stand close and the lamps burn yellow, a crate of turnips set by a stall leg behind her stance. The distance reads faint.\n\nLamp light comes through the flakes in slow pieces. The drifts keep a pale sheet of it. The highlight rests on the cape clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO12",
    title: "페른 원작 12 · 긴 소매 니트 · LoRA 0.5",
    category: "페른",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, an 85mm lens, framing from the top of her hair to mid-thigh, above the knee; the shelf edge above fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA purple knit sweater over the black skirt with a plain belt. She pours tea at the window bar with both hands steady.\n\nHer mouth tightens near the middle, her chin turns half toward the frame, and her eyes warm by a degree.\n\nA tea house with a window bar and the kettles set on a warming shelf. A small kettle left steaming on the shelf, near her trailing hand. The top edge stays calm.\n\nDaylight fills the window in a soft sheet. The window bar keeps a thin bright edge, and the brightest edge falls on the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO13",
    title: "페른 원작 13 · 앞치마 · LoRA 0.5",
    category: "페른",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 24mm lens, framing from the top of her hair to the middle of her thigh; the drying beam above fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA bone white apron over the purple dress with the sleeves rolled. She weighs a bundle of leaves and sets it on the pan.\n\nHer mouth eases into a small curve while her chin angles off the vertical and her eyes keep a slow watch.\n\nA herb shop with bunches drying from the beams and jars lined along a low counter, a brass scale standing at the counter end past her near arm. The air clears above her.\n\nLamp light warms the counter from one side, while the jar glass holds small bright points. The shine gathers at the cape clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO14",
    title: "페른 원작 14 · 흰 모직 코트 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the pale cobbles at the bottom, with the ledge top at her hip giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA bone white wool coat over the purple dress with black gloves. She checks a note against the street with one hand raised.\n\nHer mouth presses into a firm seam, chin lifts toward the light, eyes fix on the far line.\n\nA city street of pale stone where the arches run along the shop fronts. A folded timetable left on a stone ledge, behind her stance. The far depth drops away.\n\nMorning daylight comes down the street in a long wash, while the arch shadow cuts it into bands. The glow settles on the cape fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO15",
    title: "페른 원작 15 · 여행 재킷 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the path stone; the path stone at her boots fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black travel jacket with purple seams over the white blouse. She pauses on the path with one hand flat on the rock.\n\nHer mouth draws in on a breath and her chin keeps a slight angle; her eyes turn toward the sound.\n\nA mountain path where the rock rises close on one side and the drop opens on the other. A loose stone resting against the slope, within reach of her hand. Clear air holds the upper frame.\n\nHigh daylight crosses the ridge in a clear band. The wet rock carries a grey shine, and the shine gathers at the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNO16",
    title: "페른 원작 16 · 셔츠 차림 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the rubble at her boots giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA bone white shirt tucked into black trousers with the cape tied at her waist. She rests one hand on the well rim and looks down the road.\n\nHer mouth thins toward the edge and her chin keeps its own height; her eyes keep a measured distance.\n\nA ruined village where the roofs have fallen and the well stands dry in the square. A cracked bucket lying by the well, near her trailing hand. A broad margin opens upward.\n\nGrey daylight lies flat across the square, and the wet stone carries a thin shine. The highlight rests on the cape fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-FERNB01",
    title: "페른 전투 01 · 졸트라크 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the dark grass; the post top at her waist fixes the camera height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nHer purple cape thrown back over the white blouse with the collar high. She points two fingers and a lance of light crosses the field.\n\nHer mouth opens once and closes and her chin tips toward the glow; her eyes flick aside and back.\n\nA field beyond the village where a spell circle shows pale against the dark grass. A scorched post standing at the tree line, at her forward edge; the distance stays pale.\n\nOne pale light rises from the circle and stays low, while the wet grass carries a thin mirror. The rim of it finds the cape clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB02",
    title: "페른 전투 02 · 지팡이 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hall stone, the hall stone at her boots carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black mage coat with the purple cape pinned at the shoulder. She lifts the staff and the air around it bends.\n\nHer mouth stays level and shut while her chin holds a steady set and her eyes settle low and even.\n\nA trial hall where the floor is cut in a wide circle and the walls rise plain. A broken wand lying at the circle rim, a pace to her left; the backdrop falls off plain.\n\nCold daylight drops from the broken roof in one column. The cut circle holds a faint shine, and a bright line runs along the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB03",
    title: "페른 전투 03 · 방벽 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the road dirt at the bottom, with the cart frame at her hip giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA white blouse with the purple cape held shut at the throat. She spreads one hand and a pane of light stands across the gateway.\n\nHer mouth draws back a fraction and her chin lifts toward the light; her eyes drift down and back.\n\nA village gate where the posts stand worn and the road runs on between the houses. A fallen cart laid across the road, in the soft foreground; the frame holds its air.\n\nLate daylight comes down the road in a long wash, while the gate iron holds a thin line. The shine gathers at the short cape across her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB04",
    title: "페른 전투 04 · 연격 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the forest floor at the bottom, with the trunk top at her hip giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nHer purple cape swung aside and the white sleeves pushed back. She casts three times in a row and the air rings after each.\n\nHer mouth turns down at the far end; her chin falls level with her shoulders; her eyes hold a dry amusement.\n\nA clearing where the trunks stand close and the light falls in narrow strips. A fallen log lying across the clearing edge, a pace to her left; the background lies flat.\n\nGreen daylight drops through the leaves in thin strips, while the wet bark carries a dark sheen. The rim of it finds the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB05",
    title: "페른 전투 05 · 비행 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bare rock at the bottom, with the bare rock at her boots giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black cloak with the edge pulled by the wind over the purple skirt. She steps off the lip and hangs a hand above the drop.\n\nHer mouth curves at a passing thought; her chin sets forward and still; her eyes flick aside and back.\n\nA cliff edge where the rock stands bare and the valley opens far below, a loose stone resting at the cliff edge at her forward edge. The backdrop reads plain and soft.\n\nHigh daylight comes across the valley in a clear band, and the distant water keeps a pale line. The light pools on the short cape across her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB06",
    title: "페른 전투 06 · 결계 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken ground at the bottom, with the rubble at her boots giving the lens its height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black coat grey with dust under the purple cape. She sets her feet and the barrier holds against the blow.\n\nHer mouth rests flat and plain while her chin stays square to the view and her eyes keep a measured distance.\n\nA broken wall where the stones stand uneven and the ground is strewn with them, a splintered lance lying in the rubble beyond the frame corner. Clear air holds the upper frame.\n\nTorchlight from the far side falls in a low orange. The loose stones carry red points. The glow settles on the short cape across her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB07",
    title: "페른 전투 07 · 피격 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the column edge at her hip carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nHer cape torn at one edge and the blouse grey with dust. The blast turns her across the floor and she comes up on one knee.\n\nHer mouth rises to a challenge, her chin stays drawn low, and her eyes stay cool and level.\n\nA trial hall where the floor has given way at one corner and the dust hangs. A fallen column lying in the gap, near her trailing hand. The frame holds its air.\n\nDust dims the daylight to a flat grey, and the broken stone carries a dull band. The brightest edge falls on the cape edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-FERNB08",
    title: "페른 전투 08 · 필살 · LoRA 0.5",
    category: "페른",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페른",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, fern, sousou no frieren, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ruin floor, the broken roof above carrying the lens height.\n\nAn anime illustration of Fern, a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders. A small slim frame with narrow shoulders. The short cape at her shoulders is her own signature piece on every card. She is Fern from Sousou no Frieren. Her palette stays purple, bone white and black. 1.2::a round face, purple eyes and long purple hair with a straight fringe stay exactly the same::\n\nA black robe with purple lining and the cape spread wide behind her. She raises both hands and a ring of light fills the ruin.\n\nHer mouth keeps a cool curve while her chin rises with a breath and her eyes hold a long watch.\n\nAn ancient ruin where the pillars stand in a ring and the sky shows through the broken roof. A carved stone lying on its side, past her near arm. The top band stays open.\n\nOne break in the roof drops a bright column into the ring. The carved stone holds a pale line, and the light pools on the short cape at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "진격의 거인",
    anime: [
  {
    id: "KA-V112-MIKASAO01",
    title: "미카사 원작 01 · 조사병단 제복 · LoRA 0.5",
    category: "미카사",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 28mm lens, framing from the top of her hair to the middle of her thigh; the beam above fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown short jacket over a white shirt with the red scarf wound at her neck. She stands at the table with a bowl set down before her.\n\nHer mouth keeps a dry corner and her chin falls level with her shoulders; her eyes stay wide and calm.\n\nA trainee mess hall with long tables and the beams showing under a low ceiling. A folded cloth left on the table end, a pace to her left; the upper frame stays clear.\n\nLamp light warms the hall from the far end. The table top keeps a long pale band, and the glow settles on the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO02",
    title: "미카사 원작 02 · 제복과 망토 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wall stone, the crenel edge at her waist carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown jacket with a dark grey cloak hung from the shoulders and the red scarf bright. She walks the wall with the cloak pulling at her shoulders.\n\nHer mouth holds a knowing curl, chin stays proud and high, eyes settle into a stare.\n\nA wall walk above the town with the crenellations running to the corner tower, a coil of rope left at the wall foot between her and the light. The corners stay still.\n\nWind-driven daylight crosses the wall in long passes, and the stone keeps a cold white sheen. The light pools on the scarf end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO03",
    title: "미카사 원작 03 · 훈련복 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the packed earth at her boots giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA white field shirt with the sleeves rolled and brown trousers fixed with a strap belt. She sets her stance and drives a shoulder into the post.\n\nHer mouth opens on half a breath while her chin rests low at her neck and her eyes rest past her shoulder.\n\nA training ground of packed earth with the posts standing in a wide ring. A wooden bucket left by the post, just past her knee; the corners stay still.\n\nHard afternoon light stands over the yard; the post wood holds a dry shine. The rim of it finds the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO04",
    title: "미카사 원작 04 · 겨울 코트 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the snow at her boots fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA charcoal winter coat worn over the white shirt with the scarf bound twice. She walks the wall with the coat drawn against the wind.\n\nHer mouth rises to a challenge; her chin keeps a slight angle; her eyes hold a long watch.\n\nA castle wall under snow with the towers standing dark against the sky. A snow covered brazier at the wall corner, behind her stance. The top edge stays calm.\n\nLow winter light stretches along the wall walk, while the snow holds the glow in a wide soft field. The light catches the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO05",
    title: "미카사 원작 05 · 사복 니트 · LoRA 0.5",
    category: "미카사",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the ceiling beam above giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA bone white knit sweater over a dark skirt with the red scarf loose at her neck. She sits at the table with both hands around a cup.\n\nHer mouth stays level and shut while her chin holds a steady set and her eyes keep a slow watch.\n\nA small house room with a stove warming one corner and a worn table by the wall. A folded blanket left over a chair, within reach of her hand; the background lies flat.\n\nStove light flickers low across the room, and the table top keeps a warm tone. A bright line runs along the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO06",
    title: "미카사 원작 06 · 여름 블라우스 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the fountain head above giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA white short sleeved blouse with a dark skirt and the red scarf at her neck. She crosses the square with a basket on one arm.\n\nHer mouth curves with old patience while her chin tips toward the glow and her eyes stay wide and calm.\n\nA market square where the stalls stand folded for the evening and the fountain runs. A folded awning canvas piled by a stall, a pace to her left. Clear air holds the upper frame.\n\nThe last daylight lies across the square in one band, while the wet cobbles keep a soft colour. The highlight rests on the scarf end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO07",
    title: "미카사 원작 07 · 원피스 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the chapel stone; the chapel stone at her heels fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA charcoal wool dress with a bone white collar and the red scarf over her shoulders. She stands at the rail with the book closed under her hand.\n\nHer mouth keeps a cool curve; her chin rises with a breath; her eyes stay open and still.\n\nA village chapel with the pews set in two rows and a small window high on the wall, a folded stole left on the pew end between her and the light. The far field stays open.\n\nSoft daylight falls from the high window across the aisle, while the stone keeps a pale colour. The shine gathers at the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO08",
    title: "미카사 원작 08 · 비옷 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA dark grey rain coat with the hood down over the red scarf. She stands at the harbour edge with the coat dripping at her cuffs.\n\nHer mouth draws back a fraction, her chin keeps a slight angle, and her eyes stay dark and level.\n\nA harbour where the rain sheets off the warehouse and the water slaps at the pilings. A crate stacked under the eaves, a pace to her left; a still band sits overhead.\n\nRain greys the whole harbour to one tone; the standing water holds the warehouse shape. The shine gathers at the scarf fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO09",
    title: "미카사 원작 09 · 앞치마 · LoRA 0.5",
    category: "미카사",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 35mm lens, framing from the crown of her head to a point just above her knees; the counter top at her waist fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA bone white apron over the white shirt with the sleeves turned and the scarf tied back. She lifts a tray from the oven with both hands steady.\n\nHer mouth tightens near the middle, chin lifts to the far corner, eyes warm by a degree.\n\nA bakery with trays behind glass and a hand written board above the counter. A wooden peel hanging at the rack side, within reach of her hand. The overhead band stays quiet.\n\nOven light warms the room from one end, while the glass case doubles the rows of loaves. The light pools on the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO10",
    title: "미카사 원작 10 · 장갑 차림 · LoRA 0.5",
    category: "미카사",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 24mm lens, framing from the crown of her head to a point just above her knees; the bench edge at her waist fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown field jacket with the sleeves fastened and black gloves drawn tight at her wrists. She checks the blade housing with one gloved hand.\n\nHer mouth settles into a grave set, her chin comes up on the inhale, and her eyes settle into the shade.\n\nAn armoury where the blades stand in racks and the gas canisters are stacked along the wall. A whetstone left on the bench, between her and the light; the background lies flat.\n\nA lamp over the bench lights the steel in a warm band, while the blades answer in thin lines. A bright line runs along the scarf fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO11",
    title: "미카사 원작 11 · 여행 코트 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the needle fall, the needle fall at her boots carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA long grey coat worn over the white shirt and the scarf wound high. She walks the road with the coat drawn at one shoulder.\n\nHer mouth draws in on a breath, chin comes up on the inhale, eyes stay quiet and level.\n\nA forest road where the trunks rise straight and the light comes down in pieces, a fallen branch lying across the path behind her stance. Depth thins out behind her.\n\nGreen daylight filters through the leaves in soft pieces. The wet bark keeps a dark shine. A bright line runs along the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO12",
    title: "미카사 원작 12 · 축제 옷 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the cobbles at her heels giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA bone white festival dress with a charcoal sash and the red scarf knotted at her throat. She pauses at a stall with a fan held up to look at.\n\nHer mouth holds a stubborn set; her chin angles off the vertical; her eyes move away and return.\n\nA street of stalls with the lanterns lit and the paper flags strung between the poles. A paper lantern propped on a stall post, behind her stance; the far field stays open.\n\nLantern light warms the street from above. The stall boards keep a warm tone. The rim of it finds the scarf fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO13",
    title: "미카사 원작 13 · 작업복 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the store floor at the bottom, with the crate edge at her waist giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA grey work shirt with the sleeves pushed up and brown trousers with a leather belt. She lifts a crate and sets it on the nearest stack.\n\nHer mouth drops a little at the corner, her chin rests on her knuckles, and her eyes stay cool and level.\n\nA supply store where the crates stand in rows and the ropes hang from the hooks, a coil of rope left on a crate lid, a pace to her left. The overhead band stays quiet.\n\nOverhead light comes down in a flat white wash, and the crate lids keep a dull shine. The light pools on the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO14",
    title: "미카사 원작 14 · 정찰 차림 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken road, the wheel rim at her hip carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA dark grey jacket with a hood folded at the collar and the red scarf bright. She kneels by the wheel and looks along the empty street.\n\nHer mouth warms by slow degrees, her chin stays gently back, and her eyes follow the glow down.\n\nA ruined street where the doorways gape and the rubble spills across the road. A broken cart axle lying in the rubble, at her forward edge; open air sits over her.\n\nGrey light falls through the dust in long shafts. The wet rubble carries a thin shine. The glow settles on the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO15",
    title: "미카사 원작 15 · 겨울 망토 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the stump top at her hip carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA heavy grey cloak with a bone white fur collar over the brown jacket. She stands at the stump with the cloak drawn at her throat.\n\nHer mouth tips up at one side; her chin rests low at her neck; her eyes move away and return.\n\nA forest under snow where the trunks stand black and the branches hold the drift. A snow covered boulder at the tree line, a pace to her left. The frame holds its air.\n\nFlat winter light lies across the snow in a wide field, while the snow keeps a pale blue tone. The light pools on the red scarf at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAO16",
    title: "미카사 원작 16 · 마을 옷 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the lane dirt at the bottom, with the well rim at her waist giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA charcoal long sleeved dress with a bone white apron and the scarf tied at her throat. She walks the lane with a bucket in one hand.\n\nHer mouth holds a faint amusement, chin holds a steady set, eyes settle into the shade.\n\nA village lane where the houses stand close and the well sits at the corner, a wooden crate set by the well in the soft foreground. A broad margin opens upward.\n\nMorning daylight comes down the lane in a long wash; the well stone keeps a pale band. The light pools on the scarf fold at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MIKASAB01",
    title: "미카사 전투 01 · 입체기동 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the forest floor; the branch line at her waist fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown jacket over the white shirt, the scarf streaming behind her and the gear at her hips. She fires the hooks and swings out between the trunks.\n\nHer mouth stays soft at the centre and her chin tucks toward her collarbone; her eyes keep a measured distance.\n\nA forest of giant trees where the trunks rise straight and the branches cross high, a broken blade lying on a root past her near arm. A wide margin sits overhead.\n\nGreen daylight drops through the canopy in thin strips. The damp bark carries a dark sheen, and the highlight rests on the scarf edge at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB02",
    title: "미카사 전투 02 · 쌍검 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken road at the bottom, with the road at her boots giving the lens its height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nThe brown jacket with the sleeves fastened and the red scarf tied tight. She turns in the air and drives both blades down in one cut.\n\nHer mouth lifts toward a reply; her chin presses into her fingers; her eyes narrow at the outside corner.\n\nA town street where the houses stand open and the roof beams show against the sky. A fallen roof tile lying in the road, just past her knee. Depth thins out behind her.\n\nGrey daylight comes across the roofs in a flat band. The wet tile carries a dull shine, and the shine gathers at the scarf end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB03",
    title: "미카사 전투 03 · 썬더 스피어 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wall stone; the crenel gap at her hip fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA grey jacket with the gear strapped at her hips and the scarf pulled free. She braces a spear on the crenel and lets it fly down the wall.\n\nHer mouth settles into a quiet line, her chin turns from the view, and her eyes warm by a degree.\n\nA wall walk where the crenellations stand broken and the drop opens to the town below. A spent canister lying on the walk, at the frame edge near her; the distance reads faint.\n\nHard daylight crosses the wall and throws a hard edge. The stone keeps a white band, and the highlight rests on the red scarf at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB04",
    title: "미카사 전투 04 · 회전 참격 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed sand, the yard wall above carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA white drill shirt with the sleeves rolled and the scarf loose across her back. She spins through the ring and cuts the post at the shoulder.\n\nHer mouth opens around a slow word; her chin lifts to the far corner; her eyes stay cool and level.\n\nA training yard of packed sand where the posts stand in a wide ring and the gear rests on racks. A coiled strap left on the sand, in the soft foreground; a still band sits overhead.\n\nClear daylight stands over the yard in a wide wash, and the sand holds a pale tone. The brightest edge falls on the red wool at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB05",
    title: "미카사 전투 05 · 강타 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the torn road; the torn road at her boots fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown jacket torn at one sleeve over the white shirt. She drops from the arch and puts both blades into the gate beam.\n\nHer mouth loosens after the breath while her chin rises with a breath and her eyes rest where the light lands.\n\nA gate yard where the doors hang broken and the road beyond is torn up. A broken spear lying across the road, a pace to her left; the top of the picture stays bare.\n\nGrey daylight comes through the broken arch, and the wet road carries a dull band. The shine gathers at the red scarf at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB06",
    title: "미카사 전투 06 · 추격 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the roof tiles, the ridge line at her hip carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA dark grey cloak with the hood back over the brown jacket. She runs the ridge line and drops over the far eave.\n\nHer mouth stays gravely still; her chin settles into a square; her eyes rest on the near edge.\n\nA row of rooftops where the tiles run together and the chimneys stand in a line. A loose tile resting at the roof edge, past her near arm; the backdrop holds its distance.\n\nLate daylight comes across the roofs in a long band; the wet tiles carry a thin shine. The light catches the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB07",
    title: "미카사 전투 07 · 피격 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken paving, the debris at her boots carrying the lens height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nHer jacket grey with dust and the scarf torn at one end. A blow throws her across the road and she rolls to one knee.\n\nHer mouth stays quietly closed, chin keeps a quiet level, eyes keep a measured distance.\n\nA street where the walls have come down and the dust hangs thick in the air. A twisted sign standing in the rubble, within reach of her hand. The frame holds its air.\n\nDust dims the daylight to a flat grey. The broken wall carries a dull band. A bright line runs along the red wool at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MIKASAB08",
    title: "미카사 전투 08 · 필살 · LoRA 0.5",
    category: "미카사",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카사",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mikasa ackerman, shingeki no kyojin, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wall stone; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Mikasa Ackerman, a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck. A compact athletic frame with straight shoulders. The red scarf wound at her neck is her own signature piece on every card. She is Mikasa Ackerman from Shingeki no Kyojin. Her palette stays charcoal, red and white. 1.2::a narrow oval face, dark grey eyes and a short black cut with a red scarf stay exactly the same::\n\nA brown uniform jacket with the scarf streaming and both blades drawn bright. She leaps from the parapet and turns in the air for the final cut.\n\nHer mouth turns down at the far end and her chin stays proud and high; her eyes carry a quiet weight.\n\nThe top of the wall where the wind runs hard and the whole town lies below. A splintered spear lying at the parapet, behind her stance; a wide margin sits overhead.\n\nOne break in the clouds throws a bright column on the wall, while the swept stone holds a white band. The brightest edge falls on the red scarf around her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "주술회전",
    anime: [
  {
    id: "KA-V112-NOBARAO01",
    title: "노바라 원작 01 · 주술고전 교복 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 35mm lens, framing from the top of her hair to mid-thigh, above the knee; the ceiling light above fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black high-collared school jacket buttoned to the throat over a black pleated skirt. She leans on a desk with one hand on the edge.\n\nHer mouth stays level and shut and her chin settles into a square; her eyes rest past her shoulder.\n\nA school classroom with the desks pushed to the wall and the blackboard wiped clean. A chalk eraser left on the board tray, in the soft foreground; the upper reach stays empty.\n\nAfternoon daylight fills the room from the tall windows, and the blackboard keeps a dull sheen. The brightest edge falls on the small nail charm at her sleeve. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO02",
    title: "노바라 원작 02 · 교복 재킷 벗은 차림 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 35mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the rail top at her waist carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA bone white shirt with the sleeves rolled and the black skirt pressed neat. She sits on the rail with one leg drawn up.\n\nHer mouth stays quiet through the moment; her chin drops in a thought; her eyes stay cool and level.\n\nA training ground with a low rail and the practice yard spread out below, a folded towel left on the rail at the frame edge near her. The backdrop falls off plain.\n\nHard afternoon light stands over the yard, while the rail metal keeps a dry shine. The light pools on the nail charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO03",
    title: "노바라 원작 03 · 교복 위 코트 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the paving stones at the bottom, with the sign post base at her hip giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA long black coat worn open over the school jacket and skirt. She walks the street with both hands in her coat pockets.\n\nHer mouth sets with quiet weight while her chin keeps a quiet level and her eyes hold a long watch.\n\nA city street where the shop fronts stand shoulder to shoulder and the crossings are empty, a folded flyer wedged under a sign post behind her stance. The upper frame stays clear.\n\nGrey daylight lies flat along the street; the shop glass holds a pale sheet. The glow settles on the nail charm on its cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO04",
    title: "노바라 원작 04 · 사복 니트 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the sky above carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA ginger brown knit sweater over the black skirt with a plain belt. She leans on the rail with a cup held in both hands.\n\nHer mouth settles into a grave set; her chin tips toward the glow; her eyes rest unblinking.\n\nA small apartment balcony with a folding chair and the city running away beyond the rail. A potted plant set by the chair leg, near her trailing hand; the frame holds its air.\n\nLate daylight comes across the balcony in a warm band; the window glass holds the city in full. The brightest edge falls on the charm at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO05",
    title: "노바라 원작 05 · 여름 블라우스 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paved walk, the paving at her shoes carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA bone white short sleeved blouse with a black ribbon tie and a pleated skirt. She checks a receipt held in one hand.\n\nHer mouth draws in on a breath, her chin sets with her jaw, and her eyes keep their own counsel.\n\nA shopping street where the awnings stand out and the shop windows are full of colour. A stack of paper bags set by a bench, by her rear foot. The top band stays open.\n\nBright daylight fills the street in a wide wash, while the shop glass throws a pale glare. A bright line runs along the small nail charm at her sleeve. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO06",
    title: "노바라 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA charcoal wool coat with a ginger brown scarf and black boots. She walks the alley with the scarf pulled up at her chin.\n\nHer mouth turns with long patience while her chin turns half toward the frame and her eyes stay dark and level.\n\nA narrow alley where the snow gathers at the walls and the pipes run overhead, a crate of bottles set by a door within reach of her hand. A wide margin sits overhead.\n\nLow winter light reaches the alley in one band. The snow returns it in a wide soft field, and the shine gathers at the nail charm on its cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO07",
    title: "노바라 원작 07 · 훈련복 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the bare boards at the bottom, with the post top at her waist giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black training jacket with amber piping over a plain black shirt. She plants her feet and swings an empty hand into the post.\n\nHer mouth tightens near the middle and her chin comes up on the inhale; her eyes stay dark and level.\n\nA training hall of bare boards with the spirits targets set in a row against the wall. A wooden practice post standing by the wall, just past her knee; the upper reach stays empty.\n\nDaylight falls through the high slats in long bars, while the polished boards answer in a soft band. The shine gathers at the nail charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO08",
    title: "노바라 원작 08 · 교복과 목도리 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the arch above giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nThe black school jacket with a bone white scarf wound at the throat and the skirt beneath. She stands on the step with the scarf loose at one shoulder.\n\nHer mouth curves and stays closed while her chin rests on her knuckles and her eyes rest where the light lands.\n\nA small mission church where the doors stand open and the pews show in the dim beyond. A folded pamphlet left on the step, a pace to her left; a wide margin sits overhead.\n\nSoft daylight comes through the open doors in a pale sheet. The polished pews hold a faint shine. The highlight rests on the charm at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO09",
    title: "노바라 원작 09 · 원피스 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 24mm lens, framing from the crown of her head to a point just above her knees; the shelf edge above fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA ginger brown wool dress with a black belt and a high collar. She sits at the window bar with both hands around the cup.\n\nHer mouth tips up at one side, chin stays drawn low, eyes lift toward the light.\n\nA tea house with a window bar and the kettles set on a warming shelf, a small kettle left steaming on the shelf past her near arm. The far field stays open.\n\nDaylight fills the window in a soft sheet, and the window bar keeps a thin bright edge. A bright line runs along the charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO10",
    title: "노바라 원작 10 · 후디 차림 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA grey hoodie over the black skirt with the hood down. She leans on the door frame with a can in one hand.\n\nHer mouth curves with old patience and her chin rests on her knuckles; her eyes rest past the frame edge.\n\nA corner shop with the sign burning and the doors standing open to the street. A stack of crates set by the door, within reach of her hand. A broad margin opens upward.\n\nThe sign throws a cold white spill on the pavement. The door glass repeats it in full. The light catches the nail charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO11",
    title: "노바라 원작 11 · 비옷 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the wet cobbles at her boots giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black rain coat with the hood down over the white blouse. She waits under the stair with the coat dripping at her cuffs.\n\nHer mouth keeps its own counsel; her chin hangs just under centre; her eyes rest past the frame edge.\n\nAn alley where the rain runs down the walls and the fire stairs stand wet. A fallen bin lid lying on the cobbles, at the frame edge near her; the upper reach stays empty.\n\nOne bulb over the door throws a hard pool of light; the wet cobbles break it into points. A bright line runs along the small charm at her left wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO12",
    title: "노바라 원작 12 · 교복 반소매 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the track surface at the bottom, with the goal frame above giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black summer school jacket with the sleeves cut short over the pleated skirt. She stretches one arm across her chest with a hand on the elbow.\n\nHer mouth melts into a short laugh while her chin tips toward the glow and her eyes turn toward the sound.\n\nA school sports ground with the track showing and the goal posts standing at the far end. A water bottle left by the bench, near her trailing hand; the upper frame keeps its air.\n\nHard summer sun stands overhead and throws short shadows, and the goal post keeps a thin bright edge. The light catches the nail charm on its cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO13",
    title: "노바라 원작 13 · 체크 셔츠 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the torn boards, the torn floor at her shoes carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA ginger brown check shirt over a black shirt with dark trousers. She crouches by the beam with one hand on the floor.\n\nHer mouth keeps a dry corner, chin lifts to the far corner, eyes warm by a degree.\n\nA ruined house where the boards are torn up and the dust hangs in the crossing light. A fallen rafter propped against the wall, a pace to her left. The distance reads faint.\n\nGrey daylight falls through the broken roof in shafts, and the wet wood carries a dull shine. The glow settles on the nail charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO14",
    title: "노바라 원작 14 · 앞치마 · LoRA 0.5",
    category: "노바라",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to the middle of her thigh; the counter edge at her waist fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black apron over a white shirt with the sleeves rolled. She wipes the counter down with a cloth.\n\nHer mouth lifts toward a reply, her chin falls level with her shoulders, and her eyes keep a measured distance.\n\nA small cafe with a counter of dark wood and the machines warming behind it. A folded napkin left on the counter end, beyond the frame corner; depth thins out behind her.\n\nWarm light comes from the shelf behind the counter, and the counter keeps a long amber mirror. The rim of it finds the charm at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO15",
    title: "노바라 원작 15 · 정장 재킷 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the meeting carpet, the board frame above carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black tailored jacket over a bone white shirt and a straight black skirt. She stands at the table head with one hand on the chair back.\n\nHer mouth presses into a firm seam, chin angles off the vertical, eyes stay quiet and level.\n\nA meeting room with a long table and a board of pinned reports along one wall. A document wallet squared at the table head, between her and the light; the corners stay still.\n\nDaylight comes through the high window in a grey wash; the tabletop keeps a long pale line. The brightest edge falls on the nail charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAO16",
    title: "노바라 원작 16 · 여행 재킷 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the broken concrete; the sign edge at her hip fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black travel jacket with amber seams over the school jacket. She steps over the debris with one arm out for balance.\n\nHer mouth settles into a quiet line while her chin angles off the vertical and her eyes stay open and still.\n\nA street of broken storefronts where the glass lies across the walk and the dust hangs. A twisted sign standing in the rubble, a pace to her left; the frame keeps its margin.\n\nGrey light falls through the dust in long shafts. The glass on the walk carries a thin shine. The light catches the small nail charm at her sleeve. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-NOBARAB01",
    title: "노바라 전투 01 · 망치 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the broken front above giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nHer black school jacket with the sleeves pushed back and the skirt swinging. She swings the hammer through the air and the wall cracks along the line.\n\nHer mouth holds a stubborn set, chin keeps a slight angle, eyes slide toward the glow.\n\nAn alley where the shop fronts stand broken and the rubble spills across the way. A cracked tile lying in the rubble, near her trailing hand. The background lies flat.\n\nGrey daylight comes down the alley in a flat band; the wet rubble carries a thin shine. The glow settles on the charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB02",
    title: "노바라 전투 02 · 못 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stone at the bottom, with the frame base at her waist giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black high-collared jacket with a bone white shirt beneath and the skirt cut neat. She flicks a nail from her fingers and it pins the target frame.\n\nHer mouth stays gravely still, her chin lifts toward the light, and her eyes stay quiet and level.\n\nA courtyard of swept stone with the school wall rising behind and a wooden target frame set up. A scatter of straw left at the frame foot, within reach of her hand. The upper frame keeps its air.\n\nClean daylight falls into the courtyard in a wide square, and the stone keeps a pale band. The light catches the small charm at her left wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB03",
    title: "노바라 전투 03 · 인형 술법 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bare concrete, the pipe line at her hip carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black coat over the school jacket with the amber charm bright at her wrist. She drives a nail into the doll with one blow and the far wall splits.\n\nHer mouth rests flat and plain while her chin lifts to the far corner and her eyes rest past her shoulder.\n\nA basement room where the pipes run along the ceiling and the floor is bare concrete, a coil of straw cord left on the floor by her rear foot. A still band sits overhead.\n\nOne bulb hangs over the middle and leaves the corners dark; the wet concrete keeps a pale pool. The rim of it finds the small nail charm at her sleeve. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB04",
    title: "노바라 전투 04 · 발차기 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet asphalt, the asphalt at her boots carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black combat jacket with the amber piping bright and the skirt swinging wide. She pivots and drives a heel into the spirit at her side.\n\nHer mouth thins toward the edge, her chin draws back a half inch, and her eyes rise to meet the view.\n\nA street where the crossings stand empty and the shop signs hang crooked, a fallen sign panel lying in the gutter beyond the frame corner. The backdrop reads plain and soft.\n\nSignal light washes the crossing in slow red turns, and the wet asphalt keeps a long red band. The light pools on the charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB05",
    title: "노바라 전투 05 · 결계 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the road dirt, the gate beam above carrying the lens height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black jacket with the collar high and the skirt pressed flat. She sets a paper charm down and the barrier stands across the gate.\n\nHer mouth eases into a small curve while her chin stays square to the view and her eyes travel back to the camera.\n\nA school gate where the posts stand tall and the road runs on beyond it. A broken broom lying by the gate post, beyond the frame corner. Headroom opens wide.\n\nLate daylight comes down the road in a long wash, and the gate iron holds a thin line. The brightest edge falls on the small charm at her left wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB06",
    title: "노바라 전투 06 · 연격 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the broken concrete; the landing at her boots fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nHer black jacket torn at one shoulder and the shirt grey with dust. She hammers twice and the rail folds under the blows.\n\nHer mouth stays soft at the centre, chin sets with her jaw, eyes rest where the light lands.\n\nA half fallen building where the floors stand open and the stair rail twists away, a length of pipe lying across the landing, a pace to her left. The top edge stays calm.\n\nGrey daylight falls through the open wall in one band, while the wet rail carries a pale line. The light catches the charm at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB07",
    title: "노바라 전투 07 · 피격 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the broken paving; the sign edge at her hip fixes the camera height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nHer jacket grey with dust and the skirt torn at the hem. A blow throws her against the wall and she comes up swinging.\n\nHer mouth loosens after the breath and her chin lifts to the far corner; her eyes drift down and back.\n\nAn alley where the walls have come down and the dust hangs thick in the air, a twisted sign standing in the rubble near her trailing hand. Open air sits over her.\n\nDust dims the daylight to a flat grey; the broken wall carries a dull band. The light catches the charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-NOBARAB08",
    title: "노바라 전투 08 · 필살 · LoRA 0.5",
    category: "노바라",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "노바라",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kugisaki nobara, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet asphalt at the bottom, with the paint line at her waist giving the lens its height.\n\nAn anime illustration of Kugisaki Nobara, a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist. A small light frame with confident shoulders. The small nail charm at her wrist is her own signature piece on every card. She is Kugisaki Nobara from Jujutsu Kaisen. Her palette stays ginger brown, black and amber. 1.2::a round face, amber eyes and short ginger-brown hair with a side sweep stay exactly the same::\n\nA black uniform jacket with the amber charm raised and the skirt flying back. She brings the hammer down and a ring of nails stands in the road.\n\nHer mouth turns down at the far end while her chin stays proud and high and her eyes warm by a degree.\n\nA crossing where the lights hang dead and the road runs wide between the buildings, a dropped shopping bag lying on the paint in the soft foreground. The backdrop holds its distance.\n\nOne signal still burns and throws red across the crossing, while the wet paint holds a long red line. The shine gathers at the charm at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIO01",
    title: "젠인 마키 원작 01 · 주술고전 교복 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the bench edge at her hip giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black high-collared school jacket over a bone white shirt and a dark pleated skirt. She stands at the notice board with one hand on its frame.\n\nHer mouth keeps its own counsel while her chin sets forward and still and her eyes slide toward the glow.\n\nA school corridor with the doors set deep and the notice board standing at the far end, a folded schedule left on a narrow bench behind her stance. The corners stay still.\n\nCool daylight comes through the tall glass in a soft sheet. The polished floor keeps a pale band. The brightest edge falls on the lens edge of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO02",
    title: "젠인 마키 원작 02 · 교복 재킷 없이 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the shelf top above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA bone white shirt with the sleeves turned and the dark skirt pressed neat. She stands at the shelf with one finger on a spine.\n\nHer mouth narrows into a line and her chin rises with a breath; her eyes stay level and clear.\n\nA school library where the shelves run tall and the reading tables stand in a row. A bookmark left on a closed book, at the frame edge near her. A broad margin opens upward.\n\nDesk lamps warm the room in separate pools. The shelved spines carry a soft colour, and the highlight rests on the wire frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO03",
    title: "젠인 마키 원작 03 · 훈련복 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bare boards, the post top at her waist carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black training jacket with a bone white stripe at the sleeve over dark trousers. She plants her feet and swings an empty hand into the post.\n\nHer mouth keeps a cool curve, chin swings past the centre, eyes settle on the distance.\n\nA training hall of bare boards with the targets set in a row against the wall. A wooden practice post standing by the wall, beyond the frame corner; the corners stay still.\n\nDaylight falls through the high slats in long bars. The polished boards answer in a soft band, and the glow settles on the wire frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO04",
    title: "젠인 마키 원작 04 · 무기 벨트 차림 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the bench edge at her waist giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black jacket with a leather blade belt at her waist and bone white wraps at her hands. She takes a blade from the rack and tests its edge with a thumb.\n\nHer mouth opens on a held note; her chin sets with her jaw; her eyes rest past the frame edge.\n\nAn armoury where the cursed tools stand in racks and the labels hang from the shelves, a whetstone left on the bench within reach of her hand. The top band stays open.\n\nA lamp over the bench lights the steel in a warm band. The blades answer in thin lines, and the light pools on the frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO05",
    title: "젠인 마키 원작 05 · 긴 코트 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the paving stones; the sign post base at her hip fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA long black coat worn open over the school jacket and skirt. She walks the street with both hands in her coat pockets.\n\nHer mouth rises to a challenge, her chin comes up on the inhale, and her eyes turn aside and return.\n\nA city street where the shop fronts stand shoulder to shoulder and the crossings are empty, a folded flyer wedged under a sign post just past her knee. Clear air holds the upper frame.\n\nGrey daylight lies flat along the street, and the shop glass holds a pale sheet. The light catches the thin frame at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO06",
    title: "젠인 마키 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA dark green wool coat with a bone white scarf and black boots. She walks the alley with the scarf pulled up at her chin.\n\nHer mouth sets with quiet weight while her chin stays gently back and her eyes narrow at the outside corner.\n\nA narrow alley where the snow gathers at the walls and the pipes run overhead. A crate of bottles set by a door, behind her stance. The frame keeps its margin.\n\nLow winter light reaches the alley in one band. The snow returns it in a wide soft field. The brightest edge falls on the wire frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO07",
    title: "젠인 마키 원작 07 · 사복 니트 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the sky above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA dark green knit sweater over the dark skirt with a plain belt. She leans on the rail with a cup held in both hands.\n\nHer mouth turns down at the far end and her chin keeps a quiet level; her eyes rest unblinking.\n\nA small apartment balcony with a folding chair and the city running away beyond the rail. A potted plant set by the chair leg, within reach of her hand. The backdrop falls off plain.\n\nLate daylight comes across the balcony in a warm band, while the window glass holds the city in full. The light pools on the thin glasses on her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO08",
    title: "젠인 마키 원작 08 · 체크 셔츠 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the torn boards; the broken ceiling above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black and bone white check shirt over a plain shirt with dark trousers. She crouches by the beam with one hand on the floor.\n\nHer mouth melts into a short laugh; her chin turns to the far side; her eyes stay grey and even.\n\nA ruined house where the boards are torn up and the dust hangs in the crossing light. A fallen rafter propped against the wall, in the soft foreground; the far depth drops away.\n\nGrey daylight falls through the broken roof in shafts. The wet wood carries a dull shine. A bright line runs along the glasses at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO09",
    title: "젠인 마키 원작 09 · 여름 교복 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the track surface, the bench edge at her hip carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black school jacket with the sleeves cut short over the dark pleated skirt. She stretches one arm across her chest with a hand on the elbow.\n\nHer mouth tightens near the middle and her chin hangs just under centre; her eyes move away and return.\n\nA school sports ground with the track showing and the goal posts standing at the far end. A water bottle left by the bench, at the frame edge near her; the corners stay still.\n\nHard summer sun stands overhead and throws short shadows. The goal post keeps a thin bright edge. The rim of it finds the thin frame at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO10",
    title: "젠인 마키 원작 10 · 원피스 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the shelf edge above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA green wool day dress with a black belt and a bone white collar. She sits at the window bar with both hands around the cup.\n\nHer mouth drops a little at the corner; her chin stays drawn low; her eyes stay open and still.\n\nA tea house with a window bar and the kettles set on a warming shelf, a small kettle left steaming on the shelf in the soft foreground. The backdrop reads plain and soft.\n\nDaylight fills the window in a soft sheet, and the window bar keeps a thin bright edge. The highlight rests on the thin frame at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO11",
    title: "젠인 마키 원작 11 · 비옷 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the bin rim at her hip giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black rain coat with the hood down over the white shirt. She waits under the stair with the coat dripping at her cuffs.\n\nHer mouth curves at a passing thought, her chin stays drawn low, and her eyes travel back to the camera.\n\nAn alley where the rain runs down the walls and the fire stairs stand wet. A fallen bin lid lying on the cobbles, at the frame edge near her. The top band stays open.\n\nOne bulb over the door throws a hard pool of light. The wet cobbles break it into points, and the rim of it finds the glasses at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO12",
    title: "젠인 마키 원작 12 · 여행 재킷 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken concrete, the debris at her sneakers carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black travel jacket with a bone white zip over the school skirt. She steps over the debris with one arm out for balance.\n\nHer mouth loosens after the breath, chin presses into her fingers, eyes narrow at the outside corner.\n\nA street of broken storefronts where the glass lies across the walk and the dust hangs. A twisted sign standing in the rubble, at the frame edge near her; the far depth drops away.\n\nGrey light falls through the dust in long shafts; the glass on the walk carries a thin shine. The glow settles on the lens edge of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO13",
    title: "젠인 마키 원작 13 · 작업 셔츠 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the records floor; the shelf edge at her waist fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA bone white work shirt with the sleeves rolled and a black waistcoat. She reaches for a box on the high shelf with one arm lifted.\n\nHer mouth stays soft at the centre, chin tips back slightly, eyes settle low and firm.\n\nA records room where the shelves run to the ceiling and the aisles are narrow, a stack of folders left open on a crate by her rear foot. The far depth drops away.\n\nA hanging lamp runs the aisle in a narrow band, and the folder covers hold a faint shine. The rim of it finds the lens edge of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO14",
    title: "젠인 마키 원작 14 · 정장 재킷 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the meeting carpet, the board frame above carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black tailored jacket over a bone white shirt and straight black trousers. She stands at the table head with one hand on the chair back.\n\nHer mouth stays level and shut, chin turns toward her shoulder, eyes lift toward the light.\n\nA meeting room with a long table and a board of pinned reports along one wall. A document wallet squared at the table head, at her forward edge. Headroom opens wide.\n\nDaylight comes through the high window in a grey wash, and the tabletop keeps a long pale line. A bright line runs along the frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO15",
    title: "젠인 마키 원작 15 · 마을 원피스 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cobbles, the stall board at her waist carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA dark green festival dress with a bone white sash and black ribbon at the waist. She pauses at a stall with a fan held up to look at.\n\nHer mouth stays quietly closed and her chin stays proud and high; her eyes stay fixed and sure.\n\nA street of stalls with the lanterns lit and the paper flags strung between the poles, a paper lantern propped on a stall post beyond the frame corner. The frame holds its air.\n\nLantern light warms the street from above. The stall boards keep a warm tone, and a bright line runs along the thin glasses on her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIO16",
    title: "젠인 마키 원작 16 · 학생복 차림 · LoRA 0.5",
    category: "젠인 마키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the arch above carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA bone white blouse with a black ribbon tie and a dark pleated skirt. She stands on the step with her hands folded in front.\n\nHer mouth thins toward the edge while her chin presses into her fingers and her eyes settle into a stare.\n\nA small mission church where the doors stand open and the pews show in the dim beyond, a folded pamphlet left on the step in the soft foreground. The upper frame stays clear.\n\nSoft daylight comes through the open doors in a pale sheet, and the polished pews hold a faint shine. The highlight rests on the lens edge of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V112-MAKIB01",
    title: "젠인 마키 전투 01 · 창 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stone at the bottom, with the frame base at her waist giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nHer black jacket with the sleeves pushed back and the blade belt drawn tight. She levels the spear and drives it through the frame.\n\nHer mouth settles into a quiet set while her chin turns half toward the frame and her eyes soften at the rim.\n\nA courtyard of swept stone with the school wall rising behind and a wooden target frame set up. A scatter of straw left at the frame foot, beyond the frame corner; the backdrop holds its distance.\n\nClean daylight falls into the courtyard in a wide square, while the stone keeps a pale band. The rim of it finds the frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB02",
    title: "젠인 마키 전투 02 · 삼절곤 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the broken front above giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black combat jacket with bone white wraps at both hands. She spins the three section staff and it opens across the alley.\n\nHer mouth curves and stays closed and her chin angles off the vertical; her eyes stay cool and level.\n\nAn alley where the shop fronts stand broken and the rubble spills across the way. A cracked tile lying in the rubble, by her rear foot; the frame keeps its margin.\n\nGrey daylight comes down the alley in a flat band; the wet rubble carries a thin shine. The light catches the thin glasses on her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB03",
    title: "젠인 마키 전투 03 · 검 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wet asphalt; the sign boxes above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black coat cut short with the collar high and the blade belt at her waist. She cuts across the crossing and the air rings on the blade.\n\nHer mouth holds an even line while her chin rises with a breath and her eyes settle into the shade.\n\nA street where the crossings stand empty and the shop signs hang crooked. A fallen sign panel lying in the gutter, at her forward edge; the upper frame keeps its air.\n\nSignal light washes the crossing in slow red turns; the wet asphalt keeps a long red band. A bright line runs along the lens edge of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB04",
    title: "젠인 마키 전투 04 · 격투 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken concrete, the open floor above carrying the lens height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nHer black jacket torn at one shoulder and the shirt grey with dust. She catches the blow on her forearm and drives an elbow back.\n\nHer mouth tips up at one side, her chin sets with her jaw, and her eyes hold a steady line.\n\nA half fallen building where the floors stand open and the stair rail twists away. A length of pipe lying across the landing, within reach of her hand. The top edge stays calm.\n\nGrey daylight falls through the open wall in one band; the wet rail carries a pale line. The glow settles on the glasses at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB05",
    title: "젠인 마키 전투 05 · 회피 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the torn road; the spear shaft at her hip fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black field jacket with the blade belt swung to her back and the wraps tight. She spins past the strike and comes up behind the door frame.\n\nHer mouth stays quiet through the moment, chin keeps its own height, eyes hold a long watch.\n\nA gate yard where the doors hang broken and the road beyond is torn up, a broken spear lying across the road beyond the frame corner. A still band sits overhead.\n\nGrey daylight comes through the broken arch; the wet road carries a dull band. The highlight rests on the thin glasses on her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB06",
    title: "젠인 마키 전투 06 · 결계 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the road dirt; the gate base at her hip fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black field coat with the collar turned up and the blade belt at her hip. She sets a paper charm down and the barrier stands across the gate.\n\nHer mouth stays wide and easy, chin eases down a touch, eyes fix on the far line.\n\nA school gate where the posts stand tall and the road runs on beyond it. A broken broom lying by the gate post, at her forward edge. The distance stays pale.\n\nLate daylight comes down the road in a long wash, and the gate iron holds a thin line. The glow settles on the frame of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB07",
    title: "젠인 마키 전투 07 · 피격 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken paving; the dust above fixes the camera height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nHer jacket grey with dust and the wrap torn from one hand. A blow throws her against the wall and she comes up on one knee.\n\nHer mouth eases into a small curve, chin keeps a slight angle, eyes hold a dry amusement.\n\nAn alley where the walls have come down and the dust hangs thick in the air. A twisted sign standing in the rubble, past her near arm; the upper frame keeps its air.\n\nDust dims the daylight to a flat grey; the broken wall carries a dull band. The shine gathers at the thin frame at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V112-MAKIB08",
    title: "젠인 마키 전투 08 · 필살 · LoRA 0.5",
    category: "젠인 마키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠인 마키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zen'in maki, jujutsu kaisen, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet asphalt at the bottom, with the signal frame above giving the lens its height.\n\nAn anime illustration of Zen'in Maki, a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow. A compact athletic frame with straight shoulders. The thin glasses on her nose are her own signature pieces on every card. She is Zen'in Maki from Jujutsu Kaisen. Her palette stays dark green, black and bone white. 1.2::a long narrow face, sharp eyes behind thin glasses and a dark green ponytail stay exactly the same::\n\nA black uniform jacket with the sleeves rolled and the blade belt bright at her waist. She takes the spear in both hands and drives it down the crossing line.\n\nHer mouth stays firm and forward; her chin stays gently back; her eyes settle into the shade.\n\nA crossing where the lights hang dead and the road runs wide between the buildings. A dropped bag lying on the paint, at the frame edge near her. Depth thins out behind her.\n\nOne signal still burns and throws red across the crossing. The wet paint holds a long red line. The shine gathers at the thin glasses on her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
