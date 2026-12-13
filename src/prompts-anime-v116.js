// 카라 애니메(v116) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v116.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 9배치 — 캐릭터 6명 × 24장 = 144장.
// 리오(블루 아카이브, A 16+8) · 유우카(블루 아카이브)·바이올렛(바이올렛 에버가든)·고토 히토리(봇치 더 록!)·
// 마오마오(약사의 혼잣말)·아카네(최애의 아이) C형 24장씩. 전투 8장.
// 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 14에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V116_WORKS = [
  {
    title: "바이올렛 에버가든",
    anime: [
  {
    id: "KA-V116-VIOLETO01",
    title: "바이올렛 원작 01 · 우편 제복 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the crown of her head to a point just above her knees; the pigeonhole frame at her shoulder fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white blouse with a red ribbon at the throat and a black skirt, white gloves. She stamps a letter and sets it on the stack with both hands.\n\nHer mouth spreads into an open smile, her chin eases into straight, and her eyes narrow and release.\n\nA post office counter where the pigeonholes climb the wall and the brass rail runs the length. A small ink pad set on the scale, a half pace behind her. The upper frame stays open.\n\nThe counter lamps lay a warm band. The brass rail keeps a soft glow, and the rim of it finds the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO02",
    title: "바이올렛 원작 02 · 여행 코트 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the platform stone beneath them at the bottom, with the bench back at her hip giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA cream travelling coat buttoned to the throat over a white dress and brown boots. She waits at the platform edge with her case at her feet.\n\nHer mouth draws up at one corner, her chin rests low a moment, and her eyes sharpen briefly.\n\nA station platform where the iron roof arches over and the rails run out of sight. A folded shawl set down at the bench end, just within the border; the far plane pales.\n\nPale daylight comes through the roof glass. The rails keep a thin cold line, and the brightest edge falls on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO03",
    title: "바이올렛 원작 03 · 흰 원피스 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the balcony stone at the bottom, with the vine line at her shoulder giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA plain white dress with a round collar and a red ribbon at the waist. She stands at the rail with the letter held against her chest.\n\nHer mouth holds a stubborn set and her chin sinks into her scarf; her eyes brighten a degree.\n\nA balcony where the stone balustrade looks over the garden and the vines hang from the rail. A loose petal under the balustrade cap, just past her shoulder line; the upper band sits empty.\n\nLate afternoon light lies along the balustrade; the garden keeps a soft gold sheet. The light catches the red ribbon at the end of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO04",
    title: "바이올렛 원작 04 · 검은 원피스 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the chandelier overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA black dress with long sleeves and a white lace collar, black shoes. She stands by the mantel with her hands folded in front.\n\nHer mouth tightens into a thin seam and her chin settles with a nod; her eyes widen at the corners.\n\nA drawing room where the chairs stand in pairs and the chandelier hangs unlit. A single rose set in a glass at the sideboard, beside her forward hip; the far field softens.\n\nOne lamp burns at the far end of the room, while the parquet keeps a long warm streak. The light catches the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO05",
    title: "바이올렛 원작 05 · 회색 망토 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the wet cobbles beneath them at the bottom, with the doorframe at her shoulder giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA grey travelling cloak clasped at the throat over a white dress, brown boots. She waits under the eave with the cloak drawn close.\n\nHer mouth curves before she means it while her chin rises on a breath and her eyes keep a soft focus.\n\nA town street where the rain runs off the eaves and the cobbles hold the water, a folded umbrella leaned at the doorframe in the open at her side. The open band keeps.\n\nRain softens the town to one grey tone, and the standing water carries the lamp light. The light pools on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO06",
    title: "바이올렛 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the bare branch overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA red wool coat with a white scarf and a grey skirt, lined boots. She crosses the garden path with her scarf held at her chin.\n\nHer mouth stays small and set, chin turns past her shoulder, eyes stay clear and open.\n\nA garden under snow where the hedges stand clipped and the fountain is still. A frozen watering can left by the path, within easy reach; the upper reach lies wide.\n\nThe sky hangs pale over the garden. The snow returns a faint even glow, and the highlight rests on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO07",
    title: "바이올렛 원작 07 · 장미 정원 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the wall cap at her hip carrying the lens height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white cotton blouse with the sleeves at the elbow and a grey skirt, a wide straw hat. She cuts a single bloom and lays it in the basket at her arm.\n\nHer mouth lifts with a small shrug, chin eases into straight, eyes ease off and return.\n\nA walled garden where the rose beds run in rows and the stone wall holds the heat. A pair of shears set on the wall cap, a half pace behind her. The air above stays open.\n\nThe sun lies warm across the beds. The stone wall keeps a dry warmth. The glow settles on the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO08",
    title: "바이올렛 원작 08 · 편지 쓰는 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens, framing from the crown of her head to a point just above her knees; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA tucked white blouse with a thin black ribbon and a grey skirt, the sleeves buttoned at the wrist. She writes a line and pauses with the pen above the page.\n\nHer mouth loosens by a degree while her chin tips at the point and her eyes glint with mischief.\n\nA study where the desk stands under the window and the shelves hold bound volumes, an inkwell set at the desk corner in the open at her side. Depth gathers beyond her.\n\nDaylight falls across the page. The ink keeps a small dark gleam. The glow settles on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO09",
    title: "바이올렛 원작 09 · 증기 기차 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to a point just above her knees; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA cream blouse with a red ribbon under a grey travelling jacket and skirt. She sits by the window with the timetable open on her knee.\n\nHer mouth falls into a tired line, her chin settles back to rest, and her eyes carry a mild question.\n\nA train carriage where the seats face each other and the window frames the fields. A folded shawl left on the opposite seat, just within the border. The back plane fades.\n\nThe fields slide past in a green blur, while the window glass keeps a pale reflection. The rim of it finds the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO10",
    title: "바이올렛 원작 10 · 호숫가 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the lakeside gravel at the bottom, with the hill line overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA pale grey day dress with a white collar and a red sash at the waist. She walks the path with her hands loose at her sides.\n\nHer mouth catches on a word, chin settles with a nod, eyes lift on a slow breath.\n\nA lake path where the water lies still and the far hills stand in haze. A small boat tied at the jetty post, behind her near sleeve. The backdrop lies plain.\n\nMorning light spreads across the water, while the lake holds it in one pale sheet. The shine gathers at the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO11",
    title: "바이올렛 원작 11 · 재봉실 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the lamp arm overhead carrying the lens height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white work blouse with the sleeves rolled and a dark skirt, a measure about her neck. She pins a hem with the measure still looped at her neck.\n\nHer mouth keeps a flat calm and her chin holds a quiet line; her eyes brighten a little.\n\nA work room where the fabric bolts lean at the wall and the sewing table holds a lamp, a spool left on the table edge at her near hand. The backdrop thins out.\n\nThe work lamp throws one warm cone. The fabric keeps a soft sheen. The shine gathers at the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO12",
    title: "바이올렛 원작 12 · 시장 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet paving at the bottom, with the awning line overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA cream blouse under a grey vest and a long dark skirt, a woven basket on one arm. She turns from a stall with the basket held at her elbow.\n\nHer mouth opens on a short laugh; her chin holds a still poise; her eyes turn at a sound.\n\nA market lane where the awnings stand out and the crates wait by the doors. A paper cone left on a crate, near her right elbow. The far field softens.\n\nMidday light falls between the awnings; the puddles keep a white glare. A bright line runs along the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO13",
    title: "바이올렛 원작 13 · 도서관 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the window head overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA grey wool dress with a narrow white collar and a red ribbon at the throat. She stands at the shelf with one finger on a spine.\n\nHer mouth stays level and small, chin settles with a nod, eyes slide away and back.\n\nA library where the shelves climb and the long tables run under the windows, a bookmark left across a closed book a half pace behind her. The upper reach breathes.\n\nDaylight comes down the tables in a wide band; the shelf glass keeps a dim sheen. The light pools on the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO14",
    title: "바이올렛 원작 14 · 다과회 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, an 85mm lens, framing from the top of her hair to the middle of her thigh; the rail top at her shoulder fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white dress with a red sash and a small hat set back on her head. She sets the teapot down with both hands steady.\n\nHer mouth pulls back to neutral and her chin holds its height; her eyes flicker with a thought.\n\nA terrace where the table is laid and the garden stands quiet beyond the rail. A teacup set at the table corner, near her right elbow. The upper frame stays open.\n\nAfternoon light falls through the parasol; the porcelain keeps a pale shine. The light catches the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO15",
    title: "바이올렛 원작 15 · 마차 앞 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the swept gravel at the bottom, with the step canopy overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA grey travelling dress with a white collar and a short cape at the shoulders. She stands at the carriage door with a case in one hand.\n\nHer mouth tightens with resolve, her chin turns a half step, and her eyes warm by a degree.\n\nA courtyard where the carriage stands at the steps and the gravel runs to the gate. A folded blanket set on the mounting step, in the open at her side. The backdrop thins out.\n\nMorning light lies across the courtyard, and the carriage glass keeps a dark gleam. The brightest edge falls on the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO16",
    title: "바이올렛 원작 16 · 등대 길 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the cliff grass beneath them at the bottom, with the lighthouse band overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA cream coat buttoned over a grey dress with brown boots and a wool scarf. She climbs the path with one hand holding her scarf against the wind.\n\nHer mouth settles into a wry tilt; her chin lifts as she hears; her eyes drift toward her left.\n\nA cliff path where the grass runs to the edge and the lighthouse stands white above. A coil of rope left at the path post, in the open at her side. The top of the frame keeps.\n\nThe wind carries a salt haze across the path, and the white tower keeps the sun. The highlight rests on the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO17",
    title: "바이올렛 원작 17 · 우산 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet gravel; the branch line overhead fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA black umbrella over a grey dress and a short cape, brown shoes. She walks the path with the umbrella held at a slant.\n\nHer mouth holds a nervous line; her chin swings to the side; her eyes sit quiet and bright.\n\nA garden path where the rain runs off the leaves and the stone urns stand in a row, a fallen leaf drifting in an urn beyond her far sleeve. The open band keeps.\n\nRain greys the garden to soft tones. The urn water keeps a pale face, and a bright line runs along the ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO18",
    title: "바이올렛 원작 18 · 부엌 앞치마 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 28mm lens, framing from the top of her hair to a point just above her knees; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white apron over a grey dress with the sleeves turned at the wrist. She kneads a loaf with both hands and a dusting of flour on her cuff.\n\nHer mouth gathers into a pout and her chin turns from the centre; her eyes hold the far line.\n\nA kitchen where the pans hang in a row and the long table runs under the window. A folded cloth on the table end, just within the border; the far line stays faint.\n\nDaylight falls on the work table; the copper pans keep a warm curve. The rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO19",
    title: "바이올렛 원작 19 · 들판 차림 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the dry grass; the sky band overhead fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA white cotton dress with a red ribbon at the waist and a light shawl at her arms. She walks the field edge with the shawl loose at her elbows.\n\nHer mouth tightens with a wince while her chin angles down and waits and her eyes keep their counsel.\n\nA field where the grass runs to the hedgerow and the sky stands wide. A straw hat set on a fence post, a half pace behind her; depth gathers beyond her.\n\nThe sun stands high over the field, while the grass keeps a pale gold sheet. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO20",
    title: "바이올렛 원작 20 · 오르골 가게 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the shelf row at her shoulder carrying the lens height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA soft grey dress with a white lace collar and a narrow red belt. She lifts an ornament from the case with both hands.\n\nHer mouth hardens for a heartbeat, her chin dips toward her collar, and her eyes lift in answer.\n\nA shop where the shelves hold small boxes and the counter glass stands bright. A tiny key left on the counter mat, a half pace behind her; a wide breath opens up.\n\nThe counter lamp lays a warm circle; the glass case keeps a thin glow. The rim of it finds the braid wound at her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO21",
    title: "바이올렛 원작 21 · 겨울 마을 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the roof line overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA red coat with a white hood and a grey skirt, dark boots. She walks the street with her hands tucked into her sleeves.\n\nHer mouth curves at the near corner, chin sinks into her scarf, eyes turn with attention.\n\nA village street where the roofs hold snow and the lamps stand in a line. A sled leaned at the wall corner, near her right elbow; the upper reach breathes.\n\nThe lamps come on down the street, while the snow keeps a warm tone. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO22",
    title: "바이올렛 원작 22 · 정원 벤치 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the gravel walk, the wall line at her shoulder carrying the lens height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA plain white blouse with a grey skirt and a red ribbon at the collar. She sits on the bench with her hands folded in her lap.\n\nHer mouth presses out a slow sigh; her chin eases into straight; her eyes settle on the air before her.\n\nA garden corner where the bench faces the rose beds and the wall stands high. A pair of gloves left on the bench arm, at the low border; the backdrop holds its hush.\n\nThe evening light turns the beds to gold, while the wall keeps the last warmth. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO23",
    title: "바이올렛 원작 23 · 우체국 창구 · LoRA 0.5",
    category: "바이올렛",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the hall lamp overhead giving the lens its height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA high-collared white blouse with a black ribbon and a black skirt, white gloves at the wrist. She sorts a bundle of letters with both hands.\n\nHer mouth quirks with private doubt; her chin rests low a moment; her eyes brighten a little.\n\nA post hall where the counters run in a long row and the clock stands above the doors. A sheaf of forms tied with string, beside her forward hip; the margin above stays wide.\n\nThe hall lamps run a warm line, while the counter brass keeps a soft glow. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-VIOLETO24",
    title: "바이올렛 원작 24 · 저녁 산책 · LoRA 0.5",
    category: "바이올렛",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "바이올렛",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, violet evergarden, violet evergarden, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the path stones; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Violet Evergarden, a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid. A small slim frame with a long neck. The red ribbon tied at the end of her braid is her own signature piece on every card. She is Violet Evergarden from Violet Evergarden. Her palette stays blonde, white and red. 1.2::an oval face, blue eyes and a blonde braid wound at the back with a red ribbon stay exactly the same::\n\nA grey coat over a white dress with a red ribbon at her braid. She walks the path with her hands folded behind her.\n\nHer mouth opens on a caught breath, her chin settles into a tilt, and her eyes hold a private thought.\n\nA path along the river where the lamps are lit and the bridge stands far off. A folded letter dropped at the path edge, behind her near sleeve. Headroom keeps its calm.\n\nThe lamps lay small pools along the path. The river carries them in pieces, and the rim of it finds the ends of her blonde hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "최애의 아이",
    anime: [
  {
    id: "KA-V116-AKANEO01",
    title: "아카네 원작 01 · 교복 차림 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy blazer over a white blouse with an amber ribbon and a navy skirt. She stands at the window with the script held against her chest.\n\nHer mouth hardens for a heartbeat and her chin sinks into her scarf; her eyes narrow into study.\n\nA classroom where the desks face the board and the window looks on the yard. A folded flyer left at the desk corner, at the frame edge; the top of the frame keeps.\n\nMorning light comes in across the desks, while the board keeps a pale face. The brightest edge falls on the gleam at her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO02",
    title: "아카네 원작 02 · 교복 가디건 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the lamp shade at her shoulder giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA cream cardigan over her navy blazer with the amber ribbon straight and a navy skirt. She reads at the shelf with a play held open in one hand.\n\nHer mouth holds a stubborn set while her chin dips toward her collar and her eyes narrow at a notion.\n\nA library room where the shelves run high and the table sits under the lamp, a bookmark left on the table just within the border. Headroom keeps its calm.\n\nThe reading lamp throws one warm cone; the shelf glass keeps a dim sheen. A bright line runs along the star-shaped light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO03",
    title: "아카네 원작 03 · 여름 교복 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA white short-sleeved blouse with an amber ribbon and a pleated navy skirt. She lingers at the window with one hand shading her eyes.\n\nHer mouth settles into a smirk while her chin swings to the side and her eyes turn at a sound.\n\nA classroom where the fans turn slow and the yard lies bright past the window, a folded worksheet set on the sill at the low border. Depth gathers beyond her.\n\nHigh summer light lies in a wide pane; the glass throws a pale bar across the desks. The shine gathers at the gleam at her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO04",
    title: "아카네 원작 04 · 체육복 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gym boards at the bottom, with the pad top at her shoulder giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy track jacket zipped to the collar over white trousers and white gym shoes. She stands at the sideline with a score sheet in one hand.\n\nHer mouth holds a nervous line, her chin holds a quiet line, and her eyes warm at the corners.\n\nA gym where the court lines are fresh and the wall pads run the length. A spare ball resting by the line, within easy reach; the air overhead lies open.\n\nThe high windows drop an even white light. The finish keeps a thin shine. The light pools on the ends of her navy hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO05",
    title: "아카네 원작 05 · 겨울 코트 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the sign arm overhead carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy wool coat with an amber scarf wound once and dark boots. She walks the street with the scarf held at her chin.\n\nHer mouth presses to a narrow line and her chin keeps a steady set; her eyes hold a long look.\n\nA street where the snow sits on the awnings and the lamps stand in a line. A snow covered crate by the step, at her near hand; the margin above stays wide.\n\nFlat winter light lies across the street. The snow keeps a pale amber tone. The highlight rests on the star-shaped light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO06",
    title: "아카네 원작 06 · 드라마 의상 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the set floor at the bottom, with the light stand at her shoulder giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA grey tailored dress with a white collar and low dark shoes. She stands at the mark with a folder held at her side.\n\nHer mouth opens on a held note, her chin rests low a moment, and her eyes keep a steady watch.\n\nA television set where the walls of a staged room stand under the lights and the cables run at the edge. A clapperboard set on a crate, at the frame edge. The far plane pales.\n\nThe softbox lays a clean white wash, while the painted wall keeps a flat tone. The shine gathers at the star-shaped light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO07",
    title: "아카네 원작 07 · 연습 차림 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the ceiling panel overhead carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA white tee with a small amber mark and navy track trousers. She faces the mirror with one hand lifted as she speaks a line.\n\nHer mouth rests in a quiet line; her chin holds its height; her eyes settle on the air before her.\n\nA rehearsal room where the mirrors run along one wall and the chairs stand stacked. A script left on a chair seat, beside her forward hip; the depth keeps its calm.\n\nThe ceiling panel lays a flat white band. The mirror keeps a pale copy, and the rim of it finds the star-shaped light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO08",
    title: "아카네 원작 08 · 무대 의상 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stage boards; the light bar overhead fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA floor-length navy stage dress with an amber sash at the waist and white gloves. She turns at the table with the prop letter in one hand.\n\nHer mouth softens as she thinks, chin rises on a breath, eyes sit quiet and bright.\n\nA theatre stage where the curtain hangs back and the footlights stand in a row. A dried flower set on a small table, a half pace behind her; depth gathers beyond her.\n\nThe footlights come up in a warm rise. The polished floor carries a long streak, and the shine gathers at the star-shaped gleam in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO09",
    title: "아카네 원작 09 · 사복 니트 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA soft amber knit over a white collar and a navy skirt. She sits at the sill with a cup between her hands.\n\nHer mouth stays parted a moment and her chin holds a quiet line; her eyes rest under the lids.\n\nA cafe window where the sill holds a row of plants and the street runs beyond. A folded menu on the sill, beside her forward hip; the upper band sits empty.\n\nAfternoon light comes through the glass in a soft sheet. The glass holds a pale haze, and the brightest edge falls on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO10",
    title: "아카네 원작 10 · 후드 차림 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the path gravel; the branch above fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA white hooded jacket over an amber tee and navy jeans. She walks the path with her hands pushed into her hood pocket.\n\nHer mouth stays level and small, her chin draws up by inches, and her eyes stay cool and level.\n\nA park path where the hedge runs low and the bench faces the pond, a folded flyer set on the bench in the open at her side. The top of the frame keeps.\n\nLate daylight comes through the hedge in pieces; the pond keeps a pale sheet. The light catches the star-shaped light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO11",
    title: "아카네 원작 11 · 대본 읽기 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the ceiling track overhead carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy cardigan over a white blouse with the sleeves at the wrist. She sits with the script squared under one hand and a pencil in the other.\n\nHer mouth opens on a caught breath, her chin settles with a nod, and her eyes soften with patience.\n\nA cafe corner where the lamp burns over the table and the window stands dark. A paper cup left at the table edge, at the low border; the far plane pales.\n\nThe table lamp throws one warm circle; the window keeps a dark sheen. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO12",
    title: "아카네 원작 12 · 오디션 대기 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 28mm lens, framing from the top of her hair to mid-thigh, above the knee; the ceiling light overhead fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA white blouse tucked into a navy skirt with a thin amber belt. She sits at the chair edge with her hands folded over her knees.\n\nHer mouth lifts with a small shrug; her chin turns past her shoulder; her eyes brighten a degree.\n\nA waiting room where the chairs run along the wall and the door stands closed. A number tag set on a chair seat, at her near hand; depth gathers beyond her.\n\nThe ceiling light lays a flat white band, and the door glass keeps a pale copy. The highlight rests on the star-shaped gleam in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO13",
    title: "아카네 원작 13 · 촬영장 차림 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the studio floor; the case edge at her hip fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy jumper over a white shirt with the collar turned out and grey trousers. She stands before the backdrop with one hand raised in a small gesture.\n\nHer mouth lifts into a question; her chin keeps a level set; her eyes keep a calm watch.\n\nA studio where the backdrop stands white and the lights run on a rail above, a spare lens set on a case lid at her near hand. The air overhead lies open.\n\nThe key light lays a bright wash across the set, and the backdrop keeps a clean white face. The shine gathers at the ends of her navy hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO14",
    title: "아카네 원작 14 · 봄 교복 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the swept path, the tree trunk at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nHer navy blazer worn open over a white blouse, the amber ribbon loose, and a navy skirt. She walks the path with a script held against her chest.\n\nHer mouth draws up at one corner, chin keeps a steady set, eyes keep their counsel.\n\nA school path where the cherry trees meet overhead and the petals lie along the kerb. A fallen petal caught on the gate rail, just past her shoulder line. The far field softens.\n\nLate spring light comes down through the blossom. The petals keep a pale glow. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO15",
    title: "아카네 원작 15 · 비 오는 날 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the running water, the shutter edge at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA clear raincoat with the hood up over her uniform and a bag under one arm. She steps through the gutter with one hand holding the hood at her chin.\n\nHer mouth opens on a short laugh and her chin tips at the point; her eyes brighten a degree.\n\nA street where the rain sheets across the shutters and the gutter runs full. A flyer pasted flat to the kerb, at the frame edge. Clear room rests overhead.\n\nRain greys the street to a single tone. The standing water breaks the sign light into pieces, and the brightest edge falls on the ends of her navy hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO16",
    title: "아카네 원작 16 · 축제 유카타 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cobbles, the eave line at her shoulder carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy yukata with white flowers and an amber obi at her waist, wooden sandals. She turns from a stall with a small bag in one hand.\n\nHer mouth tightens with a wince; her chin stays softly low; her eyes ease into stillness.\n\nA festival lane where the lanterns hang in rows and the stalls stand close together. A paper fan left on a stall board, at her near hand. The backdrop holds its hush.\n\nLantern light warms the lane from above. The wet cobbles keep a warm shine, and the light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO17",
    title: "아카네 원작 17 · 마트 차림 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the aisle tiles; the shelf lip at her hip fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nAn amber tee under an open white shirt with navy trousers and white trainers. She stands at the shelf with a basket in one hand.\n\nHer mouth turns down at the far end; her chin settles with a nod; her eyes narrow into study.\n\nA supermarket aisle where the shelves run long and the cooler hums at the end, a price tag curled at the shelf lip within easy reach. The far side stays quiet.\n\nThe ceiling strips run a clean white line, and the cooler glass keeps a cold sheen. The light catches the ends of her navy hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO18",
    title: "아카네 원작 18 · 눈 내린 길 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, an 85mm lens, framing from the crown of her head to both boots with the packed snow beneath them; the light wire above her fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy padded coat with a white scarf and dark boots. She stands under the light with her hands in her pockets.\n\nHer mouth breaks into a half laugh, chin lifts at a thought, eyes rest in lazy humour.\n\nA lane under snow where the lights hang over the walk and the walls stand close. A snow covered pot by the step, beyond her far sleeve; the far field softens.\n\nLantern light warms the snow in a soft band, while the snow keeps a warm tone. A bright line runs along the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO19",
    title: "아카네 원작 19 · 아침 등굣길 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the swept path at the bottom, with the gate post at her shoulder giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy blazer buttoned over a white blouse with the amber ribbon tied neat and a navy skirt. She walks through the gate with her bag swinging at her side.\n\nHer mouth keeps a flat calm; her chin drops a touch; her eyes brighten a little.\n\nA school gate where the path runs between low hedges and the clock shows above. A lost mitten on the gate step, within easy reach; the far depth lies quiet.\n\nEarly sun comes down the path at a slant. The gate iron holds a thin bright line, and the brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO20",
    title: "아카네 원작 20 · 방과 후 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 28mm lens, framing from the crown of her head to a point just above her knees; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy vest over her white blouse with the ribbon loose and a navy skirt. She sits on a desk edge with a script open on her knees.\n\nHer mouth pulls into a quick grin, her chin angles at her ear, and her eyes hold the far line.\n\nA classroom where the desks stand in rows and the evening light slants in. A note left folded on a desk top, a half pace behind her; the upper reach lies wide.\n\nEvening light slants across the empty desks. The board keeps a faint glow. The highlight rests on the ends of her navy hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO21",
    title: "아카네 원작 21 · 영화관 차림 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the armrest at her hip fixes the camera height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA navy turtleneck tucked into grey trousers with a thin amber belt. She sits with one ankle crossed over the other and her hands folded in her lap.\n\nHer mouth trembles and firms and her chin comes up on a laugh; her eyes brighten a little.\n\nA small cinema where the seats stand in rows and the screen glows at the front. A half-finished bag of popcorn on the armrest, beside her forward hip; the back plane fades.\n\nThe screen spills a soft white light down the rows. The aisle light beads along the seat backs. The rim of it finds the gleam at her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO22",
    title: "아카네 원작 22 · 인터뷰 차림 · LoRA 0.5",
    category: "아카네",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA white blouse with an amber ribbon under a navy jacket and a navy skirt. She sits with her knees together and her hands resting on one knee.\n\nHer mouth rolls inward and back while her chin settles back to rest and her eyes stay half lidded.\n\nA small studio where the chairs face a camera and the backdrop stands pale, a microphone set on a low table at the low border. The depth keeps its calm.\n\nThe panel light lays a soft even wash; the backdrop keeps a clean pale face. The glow settles on the gleam at her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO23",
    title: "아카네 원작 23 · 주말 차림 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the window bay at her shoulder giving the lens its height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nAn amber cardigan over a white dress with a thin belt at the waist. She walks the street with a bag in each hand.\n\nHer mouth tightens with resolve, her chin tips toward the frame, and her eyes keep a calm watch.\n\nA shopping street where the signs hang over the walk and the benches stand at the edge, a folded flyer set on the bench just past her shoulder line. The far line stays faint.\n\nDaylight comes down between the buildings, and the shop glass returns a white glare. The highlight rests on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-AKANEO24",
    title: "아카네 원작 24 · 야간 촬영 · LoRA 0.5",
    category: "아카네",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아카네",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kurokawa akane, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the paved set, the rig arm overhead carrying the lens height.\n\nAn anime illustration of Kurokawa Akane, a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple. A slim light frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Kurokawa Akane from Oshi no Ko. Her palette stays navy, white and amber. 1.2::a slim oval face and blue eyes with star-shaped pupils stay exactly the same::\n\nA long navy coat over a white blouse with the collar out and dark trousers. She stands at the mark with her hands in her coat pockets.\n\nHer mouth eases into a plain line, chin draws back a hair, eyes glint with mischief.\n\nA street set where the lights stand on stands and the cables run across the paving. A spare battery set on a case lid, within easy reach; the backdrop holds its hush.\n\nThe stands throw a cold white column. The wet paving keeps a bright streak, and the highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "블루 아카이브",
    anime: [
  {
    id: "KA-V116-RIOO01",
    title: "리오 원작 01 · 밀레니엄 교복 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the pillar edge at her shoulder giving the lens its height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA white blazer with a red ribbon at the collar over a black skirt and low black shoes. She stands at the pillar with a tablet held flat in both hands.\n\nHer mouth stays parted a moment, chin lifts at a thought, eyes rest under the lids.\n\nA school hall where the pillars stand white and the glass wall runs the length of the room. A printed schedule taped at the pillar base, within easy reach. The distance reads pale.\n\nMorning light comes clean through the glass wall, and the stone floor gives it back in a soft sheet. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO02",
    title: "리오 원작 02 · 검은 정장 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the chair back at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black suit jacket over a white blouse with a thin red tie and a black skirt below. She sets both palms on the table and leans into the map laid out there.\n\nHer mouth rests in a quiet line while her chin turns from the centre and her eyes turn with attention.\n\nA meeting room where the long table faces a blank screen and the chairs stand squared. A folder left open at the table end, just past her shoulder line; the upper reach breathes.\n\nThe track lights lie in one clean band; the screen keeps a pale rectangle. The shine gathers at the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO03",
    title: "리오 원작 03 · 연구 가운 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the bench lip at her hip fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA white lab coat over a navy blouse and black trousers, a red pen clipped at the pocket. She logs a reading on the pad with the pen held in one hand.\n\nHer mouth trembles and firms; her chin settles back to rest; her eyes keep a steady watch.\n\nA lab bench where the glassware stands in rows and the hood light burns steady, a pipette left across a steel rack at the frame edge. The far side stays quiet.\n\nThe hood light runs a cold white line. The glassware keeps a thin shine. A bright line runs along the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO04",
    title: "리오 원작 04 · 사령부 코트 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both boots with the rooftop gravel beneath them; the mast line overhead fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA long black coat with the collar up over a navy suit and black boots. She looks out over the parapet with her hands in her coat pockets.\n\nHer mouth turns down and holds; her chin keeps a level set; her eyes warm by a degree.\n\nA rooftop where the antenna array stands against the sky and the parapet runs the edge. A loose cable coiled at the vent base, beside her forward hip. Depth gathers beyond her.\n\nGrey daylight lies flat across the roof. The antenna metal keeps a cold gleam. The rim of it finds the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO05",
    title: "리오 원작 05 · 체육복 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the gym boards, the court line at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA navy track jacket zipped to the collar over white trousers and white gym shoes. She stands at the centre line with a scoreboard remote in one hand.\n\nHer mouth holds a flat edge; her chin lifts at a thought; her eyes settle into distance.\n\nA gym where the court lines are fresh and the wall pads run the length of the room. A stray shuttlecock lying by the line, near her right elbow. The backdrop holds its hush.\n\nHigh windows drop an even white light. The floor finish keeps a thin shine. The shine gathers at the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO06",
    title: "리오 원작 06 · 여름 교복 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the curtain rod overhead carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA short-sleeved white blouse with a red ribbon and a black pleated skirt. She stands at the window with an exam paper held against her chest.\n\nHer mouth lifts into a question while her chin hangs at a lazy angle and her eyes warm by a degree.\n\nA classroom where the window stands open and the courtyard lies still beyond. A stack of returned essays squared on the sill, at the low border. The back plane fades.\n\nHigh summer light comes through the window in a wide pane. The glass throws a pale bar on the desks. The shine gathers at the ends of her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO07",
    title: "리오 원작 07 · 정비 작업복 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the oily concrete, the hoist rail overhead carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nNavy overalls over a white tee with the sleeves tied at her waist. She wipes a wrench with a rag and sets it back on the bench.\n\nHer mouth stays small and set, her chin rises like a question, and her eyes brighten a little.\n\nA workshop where the tool wall runs bright and a bike frame hangs from the hoist. An oil can tipped at the bench leg, at the low border; the far line stays faint.\n\nA work lamp throws a hard white cone. The chrome frame catches a point of it. A bright line runs along the red halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO08",
    title: "리오 원작 08 · 겨울 코트 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the thin snow beneath them, the bare bough overhead carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black duffle coat with the collar up over a white scarf and navy trousers, black boots. She crosses the yard with both hands pushed deep into her pockets.\n\nHer mouth settles into a smirk and her chin comes up on a laugh; her eyes sharpen briefly.\n\nA campus yard where the fountain is frozen and the benches wear even snow. A lost glove resting on the fountain rim, just past her shoulder line. Depth gathers beyond her.\n\nFlat winter light lies on the yard, while the ice answers in a pale tone. The light pools on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO09",
    title: "리오 원작 09 · 우비 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the running water; the shutter edge at her shoulder fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black rain slicker with the hood up over her uniform and a clear cover over her bag. She steps through the gutter with one hand holding the hood at her chin.\n\nHer mouth keeps a flat calm and her chin holds a still poise; her eyes hold a measuring line.\n\nA street where the rain sheets across the shutters and the gutter runs full. A flyer pasted flat to the kerb, just within the border. The backdrop lies plain.\n\nRain greys the street to a single tone, while the standing water breaks the sign light into pieces. The glow settles on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO10",
    title: "리오 원작 10 · 축제 유카타 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the stall frame at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA white yukata robe with red morning glories and a black obi at her waist, wooden sandals. She turns from a stall with one hand lifted to her obi.\n\nHer mouth rolls into a dry smile, chin holds a quiet line, eyes turn at a sound.\n\nA festival lane where the lanterns hang in rows and the stalls stand close together. A paper fan left on a stall board, within easy reach; depth gathers beyond her.\n\nLantern light warms the lane from above, while the wet cobbles keep a warm shine. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO11",
    title: "리오 원작 11 · 교복 가디건 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the lamp head overhead giving the lens its height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA navy cardigan over her white blouse with the red ribbon straight and a black skirt. She sits with the report squared before her and one finger marking a line.\n\nHer mouth pulls back to neutral while her chin turns past her shoulder and her eyes hold a quiet challenge.\n\nA reading room where the shelves climb the wall and the lamps stand green. A returned volume left open on the desk, beside her forward hip. The upper reach lies wide.\n\nGreen lamp light pools on the desk. The shelf glass keeps a dim sheen. The shine gathers at the red halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO12",
    title: "리오 원작 12 · 사복 티 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry paving, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA white tee with a small red print, black trousers and red sneakers. She waits at the kerb with a cold bottle in one hand.\n\nHer mouth quirks with private doubt while her chin keeps a level set and her eyes fix on the near air.\n\nA store front where the automatic doors stand open and the crates wait by the kerb. A price card taped at the crate, at her near hand; the depth keeps its calm.\n\nThe sign above spills a cool white wash, while the door glass carries a pale copy. The rim of it finds the ends of her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO13",
    title: "리오 원작 13 · 트레이닝복 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet paving at the bottom, with the rail top at her hip giving the lens its height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nMatching navy track top and trousers with a white stripe at the seam, white trainers. She walks the rail with her hands in her pockets and her shoulders loose.\n\nHer mouth breaks into a half laugh; her chin eases into straight; her eyes stay clear and steady.\n\nA riverside walk where the railing runs long and the far bank fades to haze, a tangled fishing line left at the rail at her near hand. Depth gathers beyond her.\n\nLow evening light stretches along the water. The river carries it in one long sheet. The light catches the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO14",
    title: "리오 원작 14 · 세미나 조끼 · LoRA 0.5",
    category: "리오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the ceiling panel overhead carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA navy vest over a white blouse with the red ribbon neat and a black skirt. She pins a sheet of figures to the board with both hands.\n\nHer mouth rolls inward and back, her chin lifts as she hears, and her eyes keep a level stare.\n\nA club room where the whiteboard stands clean and the shelves hold neat boxes. A marker left in the tray, near her right elbow. The far field softens.\n\nThe ceiling panel lays a flat white band. The whiteboard keeps a faint glow, and the rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO15",
    title: "리오 원작 15 · 겨울 교복 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the swept path; the hedge line at her hip fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA white blazer over a black knit with a red scarf wound once and a black skirt. She walks through the gate with her bag swinging at her side.\n\nHer mouth falls into a tired line and her chin tips at the point; her eyes carry a mild question.\n\nA school gate where the path runs between low hedges and the clock shows above. A lost mitten on the gate step, at her near hand; the upper reach lies wide.\n\nEarly sun comes down the path at a slant; the gate iron holds a thin bright line. The light pools on the red halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOO16",
    title: "리오 원작 16 · 실습 정장 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the stage lip at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black suit with a white blouse and a narrow red pin at the lapel. She stands at the lectern with the pages squared under one palm.\n\nHer mouth holds a nervous line, her chin drops a touch, and her eyes brighten a degree.\n\nAn auditorium where the seats rise in rows and the stage stands empty. A coiled cable left at the stage edge, near her right elbow. The top edge holds still.\n\nThe rig lights come up in a slow warm rise, and the polished floor carries a long streak. The light catches the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-RIOB01",
    title: "리오 전투 01 · 지휘 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken paving; the tower line overhead fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black command coat with the red band at the sleeve and a headset over one ear. She lifts one hand and the drone line swings into position.\n\nHer mouth opens on a short laugh while her chin rests low a moment and her eyes keep their counsel.\n\nA plaza where the paving is cracked and the hall front stands dark. A fallen sign lying across the paving, within easy reach. The top border stays bare.\n\nDust turns the light to a warm haze, and the wet stone keeps a red point. The brightest edge falls on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB02",
    title: "리오 전투 02 · 드론 강습 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the rooftop gravel; the vent stack at her shoulder fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black combat jacket with the collar high and a red strap across the chest. She launches a drone from the rail and watches it bank away.\n\nHer mouth eases into a plain line and her chin angles down and waits; her eyes lift on a slow breath.\n\nA rooftop where the drone rails run in a row and the city stands far below. A spent battery cell on the rail, behind her near sleeve; a still margin holds above.\n\nCold light comes up off the street; the rail metal keeps a thin shine. The light catches the ends of her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB03",
    title: "리오 전투 03 · 권총 사격 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stair stone, the stair soffit overhead carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black field jacket over a white shirt with the tie pulled loose and a black skirt. She braces her pistol on the rail and fires down the stairwell.\n\nHer mouth curves at the centre; her chin sits easy forward; her eyes settle with a blink.\n\nA stair where the landing opens to the hall and the rail runs down both sides. A fallen folder lying on the landing, a half pace behind her. The back plane fades.\n\nThe hall light reaches up the stair in a pale wash. The step edge catches a cold line. The light catches the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB04",
    title: "리오 전투 04 · 엄호 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the crumbled concrete, the broken beam at her shoulder carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nHer black blazer with the sleeves pushed back over a white shirt and a red tie. She kneels behind an overturned desk and covers the corridor mouth.\n\nHer mouth tightens with a wince while her chin draws back a hair and her eyes brighten a degree.\n\nA ruined classroom where the ceiling has opened and the desks lie broken in the dust. A bent chair leg sticking from the rubble, within easy reach; the back plane fades.\n\nSun cuts a hard shaft through the broken roof, and the fallen tiles carry its glare. A bright line runs along the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB05",
    title: "리오 전투 05 · 통신 차단 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the tunnel floor; the pipe run overhead fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black tactical vest over a white shirt with the sleeves rolled and a headset round her neck. She presses a palm to the wall panel and cuts the signal line.\n\nHer mouth spreads into an open smile; her chin turns past her shoulder; her eyes narrow and hold.\n\nAn underground passage where the tiled walls run on and a dead lamp hangs at the turn, a fallen bucket rolling at the drain beside her forward hip. The air overhead lies open.\n\nOne emergency lamp burns red at the far turn. The wet tiles carry it in a long smear, and the glow settles on the ends of her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB06",
    title: "리오 전투 06 · 측면 기동 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the loose rubble at the bottom, with the pillar base at her hip giving the lens its height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA black combat coat with the red band at the arm and black gloves drawn tight. She breaks from the pillar line and cuts across the open span.\n\nHer mouth hardens for a heartbeat, chin draws back a hair, eyes keep a level stare.\n\nA broken overpass where the span has fallen and the support pillars lean. A snapped cable hanging from the rebar, beyond her far sleeve. The top border stays bare.\n\nGrey light falls through the gap in the span. The wet concrete keeps a dull sheen. The brightest edge falls on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB07",
    title: "리오 전투 07 · 피격 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken paving; the shutter rail at her shoulder fixes the camera height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nHer black coat torn at one shoulder and the white shirt grey with dust, the red band still at her arm. A blast throws her back a step and she catches herself against the wall.\n\nHer mouth softens as she thinks while her chin lowers a degree and her eyes glint with mischief.\n\nA narrow lane filled with low smoke where the shutters hang loose. A broken crate spilling sand across the lane, behind her near sleeve. The top of the frame keeps.\n\nSmoke dims the lane to a brown half light, and the broken glass catches a red point. The rim of it finds the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-RIOB08",
    title: "리오 전투 08 · 필살 · LoRA 0.5",
    category: "리오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "리오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukatsuki rio (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wide steps, the door track at her hip carrying the lens height.\n\nAn anime illustration of Tsukatsuki Rio, a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head. A slim light frame with narrow shoulders. The red geometric halo above her head is her own signature piece on every card. She is Tsukatsuki Rio from Blue Archive. Her palette stays black white, red and navy. 1.2::an oval face, red eyes and long straight black hair stay exactly the same::\n\nA sealed black command suit with every seam lit and the red band locked at the arm. She raises one hand and the whole drone line answers at once.\n\nHer mouth presses to a narrow line, chin angles at her ear, eyes keep a soft focus.\n\nA hall front where the great doors stand open and the steps run wide. A wheel chock lying at the door track, just past her shoulder line; the backdrop lies plain.\n\nThe open doors pour daylight across the steps. The floor plates keep a bright line. The brightest edge falls on the ends of her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V116-YUUKAO01",
    title: "유우카 원작 01 · 세미나 교복 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the shelf edge at her shoulder giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white blazer with a blue ribbon at the collar over an indigo skirt. She stands at the desk with a ledger held open in both hands.\n\nHer mouth widens a fraction, her chin turns past her shoulder, and her eyes keep their counsel.\n\nA club office where the ledgers stand in a rank and the window looks on the quad, a calculator left face up on the blotter just within the border. Clear room rests overhead.\n\nMorning light comes in over the quad, while the desk glass keeps a pale band. The light catches the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO02",
    title: "유우카 원작 02 · 교복 가디건 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the lamp head overhead giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA cream cardigan over her white blouse with the blue ribbon straight and an indigo skirt. She sits with a notebook squared before her and a pencil in one hand.\n\nHer mouth tightens with a wince, chin hangs at a lazy angle, eyes flicker with a thought.\n\nA reading room where the shelves run to the ceiling and the lamps stand low, a trolley of returned books left at the shelf end behind her near sleeve. The far plane pales.\n\nThe reading lamps throw one warm pool, while the shelf glass keeps a dim sheen. The highlight rests on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO03",
    title: "유우카 원작 03 · 여름 교복 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the sill at her hip giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA short-sleeved white blouse with a blue ribbon and an indigo pleated skirt. She lingers at the window with one hand shading her eyes.\n\nHer mouth softens as she thinks and her chin rests low a moment; her eyes flicker with a thought.\n\nA classroom where the fans turn slow and the yard lies bright past the window, a folded worksheet set on the sill at the frame edge. The backdrop holds its hush.\n\nHigh summer light lies in a wide pane; the glass throws a pale bar across the desks. The rim of it finds the blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO04",
    title: "유우카 원작 04 · 체육복 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the gym boards; the court line at her hip fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nAn indigo track jacket zipped to the collar over white trousers and white gym shoes. She stands at the free-throw line with the ball balanced on one palm.\n\nHer mouth settles into a quiet square and her chin rises on a breath; her eyes turn at a sound.\n\nA gym where the court lines are fresh and the wall pads run the length. A spare whistle resting by the line, a half pace behind her; the air overhead lies open.\n\nThe high windows drop an even white light. The floor finish keeps a thin shine. The shine gathers at the blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO05",
    title: "유우카 원작 05 · 겨울 코트 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at both boots with the thin snow beneath them, the fountain rim at her hip carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA blue wool coat with the collar up over a white scarf and grey trousers, black boots. She crosses the yard with her hands pushed deep into her coat pockets.\n\nHer mouth breaks into a half laugh, chin angles at her ear, eyes keep a soft focus.\n\nA campus yard where the fountain is frozen and the benches wear even snow. A lost mitten resting on the fountain rim, within easy reach. The top edge holds still.\n\nFlat winter light lies on the yard. The ice answers in a pale tone, and a bright line runs along the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO06",
    title: "유우카 원작 06 · 사복 니트 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the path gravel, the hedge line at her hip carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA soft indigo knit over a white collared shirt and a grey skirt. She sits on the bench with her hands folded over one knee.\n\nHer mouth holds a flat edge while her chin stays softly low and her eyes rest under the lids.\n\nA park path where the hedge runs low and the bench faces the pond, a folded blanket left on the bench a half pace behind her. The top edge holds still.\n\nLate daylight comes through the hedge in pieces. The pond keeps a pale sheet, and the shine gathers at the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO07",
    title: "유우카 원작 07 · 세미나 정장 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA blue suit jacket over a white blouse with a thin indigo tie and a matching skirt. She sets one hand on the table and reads the summary aloud.\n\nHer mouth eases into a plain line, her chin settles with a nod, and her eyes drift toward her left.\n\nA meeting room where the long table faces a blank screen and the chairs stand squared. A folder left open at the table end, just within the border. The upper frame stays open.\n\nThe track lights lie in one clean band, while the screen keeps a pale rectangle. The rim of it finds the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO08",
    title: "유우카 원작 08 · 도서관 교복 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the library carpet, the aisle end at her shoulder carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white blazer buttoned over her blouse with the blue ribbon neat and an indigo skirt. She reaches for a volume at the top shelf with one hand.\n\nHer mouth turns down and holds; her chin dips toward her collar; her eyes keep a steady watch.\n\nA library where the shelves run high and the aisle ends at a tall window, a reading card left on the aisle shelf at the low border. The backdrop thins out.\n\nDaylight falls down the aisle in one slab, and the shelf glass keeps a dim face. The brightest edge falls on the blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO09",
    title: "유우카 원작 09 · 장보기 차림 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the aisle tiles at the bottom, with the shelf lip at her hip giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white tee under an open blue shirt with grey trousers and white trainers. She holds a basket at her hip and checks a receipt in one hand.\n\nHer mouth gathers into a pout, her chin sits easy forward, and her eyes keep their counsel.\n\nA supermarket aisle where the shelves run long and the cooler hums at the end, a price tag curled at the shelf lip behind her near sleeve. The backdrop lies plain.\n\nThe ceiling strips run a clean white line, while the cooler glass keeps a cold sheen. The brightest edge falls on the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO10",
    title: "유우카 원작 10 · 축제 유카타 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the eave line at her shoulder giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nAn indigo yukata with white morning glories and a blue obi at her waist, wooden sandals. She turns from a stall with a small paper bag in one hand.\n\nHer mouth keeps a flat calm, her chin settles into a tilt, and her eyes brighten a little.\n\nA festival lane where the lanterns hang in rows and the stalls stand close together. A paper fan left on a stall board, beyond her far sleeve. The distance settles soft.\n\nLantern light warms the lane from above; the wet cobbles keep a warm shine. The light catches the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO11",
    title: "유우카 원작 11 · 우비 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the running water; the step riser at her hip fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA clear raincoat with the hood up over her uniform and a blue bag held under one arm. She steps through the gutter with one hand holding the hood at her chin.\n\nHer mouth tightens with resolve and her chin sinks into her scarf; her eyes drift toward her left.\n\nA street where the rain sheets across the shutters and the gutter runs full. A flyer pasted flat to the kerb, just within the border; the backdrop thins out.\n\nRain greys the street to a single tone. The standing water breaks the sign light into pieces. The light catches the ends of her indigo twintails. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO12",
    title: "유우카 원작 12 · 트레이닝복 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wet paving; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nMatching blue track top and trousers with a white stripe at the seam, white trainers. She walks the rail with her hands in her pockets and her shoulders loose.\n\nHer mouth lifts with a small shrug and her chin lifts at a thought; her eyes hold the far line.\n\nA riverside walk where the railing runs long and the far bank fades to haze. A tangled fishing line left at the rail, near her right elbow. Clear room rests overhead.\n\nLow evening light stretches along the water. The river carries it in one long sheet. A bright line runs along the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO13",
    title: "유우카 원작 13 · 카페 앞치마 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the counter lip at her hip giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA blue apron over a white blouse with the sleeves turned back and an indigo skirt. She sets a cup on its saucer with exact care.\n\nHer mouth settles into a wry tilt while her chin holds a still poise and her eyes stay clear and steady.\n\nA cafe where the counter faces the street and the cups stand in ranks. A folded napkin left at the counter lip, a half pace behind her; the top border stays bare.\n\nA lamp cone falls warm on the counter. The machine steel keeps a bright curve. The highlight rests on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO14",
    title: "유우카 원작 14 · 봄 교복 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the swept path, the gate rail at her hip carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white blazer worn open over her blouse with the blue ribbon loose and an indigo skirt. She walks the path with a book held against her chest.\n\nHer mouth drops at one edge and her chin keeps a steady set; her eyes hold a long look.\n\nA school path where the cherry trees meet overhead and the petals lie along the kerb. A fallen petal caught on the gate rail, near her right elbow. The distance settles soft.\n\nLate spring light comes down through the blossom; the petals keep a pale glow. The shine gathers at the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO15",
    title: "유우카 원작 15 · 비 오는 창가 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA cream knit sweater with a blue scarf wound once at her throat. She sits at the sill with the cup in both hands.\n\nHer mouth holds a stubborn set while her chin holds a quiet line and her eyes flicker with a thought.\n\nA cafe window where the rain runs down the glass and the street blurs beyond. A small plate set on the sill, near her right elbow. The far plane pales.\n\nGrey light comes through the wet glass, while the glass keeps the street in soft pieces. A bright line runs along the blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO16",
    title: "유우카 원작 16 · 야간 공부 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the ceiling lamp overhead carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA grey cardigan over her white blouse with the ribbon untied and an indigo skirt. She leans over a workbook with a calculator at her elbow.\n\nHer mouth lifts into a question and her chin drops a touch; her eyes hold a private thought.\n\nA classroom at night where the desks stand in rows and one lamp burns at the front. A pencil case unzipped at the desk corner, a half pace behind her; the depth keeps its calm.\n\nThe single lamp lays a yellow circle on the desks. The window keeps a cold grey square. The glow settles on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO17",
    title: "유우카 원작 17 · 회계 작업 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the shelf top overhead fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA blue shirt tucked into a grey skirt with the sleeves rolled at the wrist. She taps a column of figures into the machine and checks the tape.\n\nHer mouth falls into a tired line, chin lifts at a thought, eyes sit quiet and bright.\n\nA small office where the files stand in towers and the adding machine hums. A rubber band left loose on the tray, behind her near sleeve; the far side stays quiet.\n\nThe desk lamp lays one warm cone; the adding machine glass keeps a thin glow. The glow settles on the blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO18",
    title: "유우카 원작 18 · 방과 후 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stair stone; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nAn indigo cardigan over her uniform blouse with the skirt hem at the knee. She sits on the landing with a notebook open on her knees.\n\nHer mouth rolls into a dry smile, chin turns a half step, eyes glint with mischief.\n\nA stairwell where the steps run down to the yard and the rail turns at the landing. A dropped eraser resting on a step, at her near hand. The far field softens.\n\nAfternoon light falls down the stairwell. The rail keeps a thin bright line, and the highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO19",
    title: "유우카 원작 19 · 겨울 스웨터 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the pole bracket at her shoulder giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA thick cream sweater over a collared shirt and blue trousers, lined boots. She picks her way along the drift with both arms out for balance.\n\nHer mouth stays level and small while her chin draws back a hair and her eyes keep a level stare.\n\nA lane under snow where the power lines sag and the drifts pile at the doors, a frozen bicycle buried to the axle in the open at her side. Depth gathers beyond her.\n\nThe sky hangs pale and even over the lane, and the snow returns a faint pale glow. The brightest edge falls on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO20",
    title: "유우카 원작 20 · 여름 강변 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dry grass; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA pale blue cotton dress with a white sash and flat sandals. She walks the path with the dress moving at her knee.\n\nHer mouth pulls back to neutral while her chin holds its height and her eyes lift on a slow breath.\n\nA river path where the grass runs to the water and the far bank lies flat. A folded mat left under the rail, behind her near sleeve; the upper frame stays open.\n\nThe sun stands high and flattens the water. The river keeps a white glare, and the light pools on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO21",
    title: "유우카 원작 21 · 아침 등굣길 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the swept path, the gate post at her shoulder carrying the lens height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white blazer over a blue knit with a white scarf wound once and an indigo skirt. She walks through the gate with her bag swinging at her side.\n\nHer mouth curves at the near corner, chin settles into a tilt, eyes stay clear and steady.\n\nA school gate where the path runs between low hedges and the clock shows above. A lost mitten on the gate step, at her near hand; a still margin holds above.\n\nEarly sun comes down the path at a slant, while the gate iron holds a thin bright line. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO22",
    title: "유우카 원작 22 · 주말 차림 · LoRA 0.5",
    category: "유우카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the window bay at her shoulder giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nAn indigo wrap cardigan belted over a white dress. She walks the street with a paper bag in each hand.\n\nHer mouth hardens for a heartbeat and her chin swings to the side; her eyes drift toward her left.\n\nA shopping street where the signs hang over the walk and the benches stand at the edge. A folded flyer set on the bench, within easy reach. The upper reach breathes.\n\nDaylight comes down between the buildings, while the shop glass returns a white glare. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO23",
    title: "유우카 원작 23 · 세미나 야근 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the ceiling lamp overhead giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA blue shawl cardigan over a white blouse with the ribbon pulled loose and an indigo skirt. She leans back from the ledger with a pen still in her hand.\n\nHer mouth stays closed and steady; her chin draws up by inches; her eyes settle on the air before her.\n\nThe club office at night where the ledgers stack beside the lamp and the blinds stand shut, a cold cup set at the desk corner behind her near sleeve. The backdrop holds its hush.\n\nThe desk lamp throws one warm cone into the dark, and the blind slats keep a thin grey line. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-YUUKAO24",
    title: "유우카 원작 24 · 서점 차림 · LoRA 0.5",
    category: "유우카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "유우카",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hayase yuuka (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the sign rail at her shoulder giving the lens its height.\n\nAn anime illustration of Hayase Yuuka, a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head. A small slim frame with narrow shoulders. The blue geometric halo above her head is her own signature piece on every card. She is Hayase Yuuka from Blue Archive. Her palette stays indigo, white and blue. 1.2::a slim oval face, blue-violet eyes and dark indigo twintails stay exactly the same::\n\nA white blouse under a blue jumper with grey trousers and low brown shoes. She reads the back of a book with one hand on the shelf.\n\nHer mouth draws up at one corner and her chin angles down and waits; her eyes drift toward her left.\n\nA bookshop aisle where the shelves stand tall and the daylight reaches the floor, a price card left on the shelf edge at her near hand. The back plane fades.\n\nThe daylight lies in a long pale band; the shelf glass keeps a soft shine. The rim of it finds the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "봇치 더 록!",
    anime: [
  {
    id: "KA-V116-HITORIO01",
    title: "고토 히토리 원작 01 · 교복 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the ceiling lamp overhead giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA navy blazer over a white blouse with a pink ribbon and a navy skirt. She stands at the window with her notebook held against her chest.\n\nHer mouth pulls back to neutral while her chin sits easy forward and her eyes keep a soft focus.\n\nA classroom where the desks face the board and the window looks on the yard. A folded flyer left at the desk corner, at her near hand. The top border stays bare.\n\nMorning light comes in across the desks. The board keeps a pale face. The highlight rests on the ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO02",
    title: "고토 히토리 원작 02 · 핑크 저지 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the hall boards; the hall light overhead fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink track jacket zipped to the collar over white trousers and pink sneakers. She sits on the step with the guitar case held between her knees.\n\nHer mouth falls into a tired line; her chin draws back a hair; her eyes rest under the lids.\n\nA hallway where the doors stand closed and the shoe rack runs along the wall. A folded umbrella leaned at the wall, within easy reach; the depth keeps its calm.\n\nThe hall light lays a flat warm band. The case shell keeps a dull gleam. The brightest edge falls on the blue-and-yellow cube at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO03",
    title: "고토 히토리 원작 03 · 교복 가디건 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the shelf top above her giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA cream cardigan over her navy blazer with the pink ribbon straight and a navy skirt. She reads at the shelf with a volume held to her chest.\n\nHer mouth holds a flat edge, her chin swings to the side, and her eyes lift in answer.\n\nA library room where the shelves run high and the table sits under the lamp. A bookmark left on the table, within easy reach. A wide breath opens up.\n\nThe reading lamp throws one warm cone; the shelf glass keeps a dim sheen. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO04",
    title: "고토 히토리 원작 04 · 후드 집업 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the path gravel; the hedge line at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA white hooded jacket over a pastel tee and navy jeans, white sneakers. She walks the path with her hands pushed into her hood pocket.\n\nHer mouth turns down and holds and her chin angles down and waits; her eyes ease into stillness.\n\nA park path where the hedge runs low and the bench faces the pond. A folded flyer set on the bench, at her near hand. A wide breath opens up.\n\nLate daylight comes through the hedge in pieces. The pond keeps a pale sheet. The shine gathers at the ends of her pastel pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO05",
    title: "고토 히토리 원작 05 · 여름 교복 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA white short-sleeved blouse with a pink ribbon and a pleated navy skirt. She lingers at the window with one hand shading her eyes.\n\nHer mouth breaks into a half laugh while her chin keeps a level set and her eyes keep a steady watch.\n\nA classroom where the fans turn slow and the yard lies bright past the window. A folded worksheet set on the sill, just past her shoulder line; the far field softens.\n\nHigh summer light lies in a wide pane; the glass throws a pale bar across the desks. The light pools on the ends of her pastel pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO06",
    title: "고토 히토리 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the thin snow beneath them at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA navy duffle coat with the collar up over a pink scarf and navy trousers, dark boots. She crosses the yard with her arms folded tight.\n\nHer mouth catches on a word while her chin dips toward her collar and her eyes keep their counsel.\n\nA campus yard where the fountain is frozen and the benches wear even snow. A lost mitten resting on the fountain rim, beside her forward hip; the depth keeps its calm.\n\nFlat winter light lies on the yard; the ice answers in a pale tone. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO07",
    title: "고토 히토리 원작 07 · 등교 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the swept path at the bottom, with the gate post at her shoulder giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nHer navy blazer over a white blouse with the tie loose, a pink scarf and a navy skirt, the guitar case on her back. She walks through the gate with her shoulders drawn in.\n\nHer mouth tightens into a thin seam while her chin turns a half step and her eyes settle with a blink.\n\nA school gate where the path runs between low hedges and the clock shows above. A lost slipper left at the gate post, just within the border; depth gathers beyond her.\n\nEarly sun comes down the path at a slant; the gate iron holds a thin bright line. The shine gathers at the ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO08",
    title: "고토 히토리 원작 08 · 무대 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 35mm lens, framing from the crown of her head to the middle of her thigh; the truss overhead fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink tee with a white print under an open navy shirt and a dark skirt. She stands at the mic stand with the guitar held at her chest.\n\nHer mouth eases into a shy curve; her chin hangs at a lazy angle; her eyes sharpen briefly.\n\nA small stage where the lights hang low and the amps stand in a row, a set list taped at the monitor edge just past her shoulder line. Headroom keeps its calm.\n\nThe stage lights come up in a warm wash; the guitar body keeps a bright curve. The brightest edge falls on the ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO09",
    title: "고토 히토리 원작 09 · 연습실 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the amp edge at her hip giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA white tee with a small pink mark and navy track trousers. She sits on the amp with the guitar across her knee.\n\nHer mouth curves at the near corner; her chin eases into straight; her eyes hold a private thought.\n\nA rehearsal room where the mirrors run along one wall and the cable coils on the floor. A spare pick left on the stool seat, behind her near sleeve. The upper reach lies wide.\n\nThe ceiling panel lays a flat white band. The mirror keeps a pale copy. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO10",
    title: "고토 히토리 원작 10 · 옥상 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rooftop concrete, the tank rim at her shoulder carrying the lens height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pastel hoodie over her uniform blouse and a navy skirt. She sits against the fence with the guitar case at her side.\n\nHer mouth turns down at the far end while her chin rests low a moment and her eyes narrow and hold.\n\nA rooftop where the water tank stands against the sky and the fence runs the edge. A paper cup set on the tank rim, just past her shoulder line; clear room rests overhead.\n\nThe sun stands high over the roof. The tank metal keeps a white glare, and the brightest edge falls on the cube ornament at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO11",
    title: "고토 히토리 원작 11 · 편의점 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink hoodie over a white tee and navy shorts, pink sneakers. She waits at the kerb with a cold bottle in one hand.\n\nHer mouth opens on a caught breath, chin turns past her shoulder, eyes keep a calm watch.\n\nA store front where the automatic doors stand open and the crates wait by the kerb. A price card taped at the crate, near her right elbow. The top of the frame keeps.\n\nThe sign above spills a cool white wash, and the door glass carries a pale copy. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO12",
    title: "고토 히토리 원작 12 · 공원 벤치 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gravel path at the bottom, with the tree trunk at her shoulder giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA white cardigan over a pastel top and a navy skirt. She sits on the bench with her knees drawn together and a phone in both hands.\n\nHer mouth softens as she thinks, chin turns past her shoulder, eyes hold a quiet challenge.\n\nA park where the benches face the pond and the trees stand in a line. A paper cup left on the bench arm, at her near hand; the upper frame stays open.\n\nLate daylight comes through the bare branches, and the pond keeps a pale face. The brightest edge falls on the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO13",
    title: "고토 히토리 원작 13 · 봄 교복 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the swept path; the branch overhead fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nHer navy blazer worn open over a white blouse with the pink ribbon loose and a navy skirt. She walks the path with a book held against her chest.\n\nHer mouth presses out a slow sigh, chin settles back to rest, eyes glint with mischief.\n\nA school path where the cherry trees meet overhead and the petals lie along the kerb. A fallen petal caught on the gate rail, at her near hand; the backdrop thins out.\n\nLate spring light comes down through the blossom, and the petals keep a pale glow. The light catches the cube ornament at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO14",
    title: "고토 히토리 원작 14 · 비 오는 날 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the running water; the step riser at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA clear raincoat with the hood up over her uniform and the guitar case under a cover. She steps through the gutter with one hand holding the hood at her chin.\n\nHer mouth gathers into a pout; her chin lifts as she hears; her eyes fix on the near air.\n\nA street where the rain sheets across the shutters and the gutter runs full. A flyer pasted flat to the kerb, just past her shoulder line. The distance settles soft.\n\nRain greys the street to a single tone, and the standing water breaks the sign light into pieces. The light pools on the ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO15",
    title: "고토 히토리 원작 15 · 악기점 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the counter edge at her hip carrying the lens height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink cardigan over a white tee and navy jeans. She lifts a guitar from the wall with both hands.\n\nHer mouth spreads into an open smile; her chin holds a quiet line; her eyes narrow and release.\n\nA shop where the guitars hang in rows and the counter glass stands bright. A spare string packet left on the counter mat, at the frame edge. Clear room rests overhead.\n\nThe track lights run a warm band, and the guitar bodies keep a soft sheen. A bright line runs along the cube ornament at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO16",
    title: "고토 히토리 원작 16 · 방과 후 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stair stone, the landing wall at her shoulder carrying the lens height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA navy cardigan over her uniform blouse with the skirt hem at the knee. She sits on the landing with her knees pulled up and a notebook in her lap.\n\nHer mouth holds a stubborn set while her chin settles with a nod and her eyes open with quiet interest.\n\nA stairwell where the steps run down to the yard and the rail turns at the landing. A dropped eraser resting on a step, beyond her far sleeve; the top border stays bare.\n\nAfternoon light falls down the stairwell. The rail keeps a thin bright line. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO17",
    title: "고토 히토리 원작 17 · 카페 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA cream knit over a white collar and a navy skirt. She sits at the sill with a cup between her hands.\n\nHer mouth draws up at one corner, her chin angles down and waits, and her eyes glint with mischief.\n\nA cafe window where the sill holds a row of plants and the street runs beyond. A folded menu on the sill, a half pace behind her; the distance settles soft.\n\nAfternoon light comes through the glass in a soft sheet. The glass holds a pale haze, and a bright line runs along the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO18",
    title: "고토 히토리 원작 18 · 축제 유카타 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the stall frame at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pale pink yukata with white flowers and a navy obi at her waist, wooden sandals. She stands at a stall with her hands clasped in front of her.\n\nHer mouth keeps a flat calm; her chin tips toward the frame; her eyes stay clear and steady.\n\nA festival lane where the lanterns hang in rows and the stalls stand close together, a paper fan left on a stall board at the low border. The top of the frame keeps.\n\nLantern light warms the lane from above; the wet cobbles keep a warm shine. The glow settles on the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO19",
    title: "고토 히토리 원작 19 · 마트 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the aisle tiles at the bottom, with the ceiling strip overhead giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pastel tee under an open navy shirt with white trousers and white trainers. She stands at the shelf with a basket in one hand.\n\nHer mouth pulls into a quick grin while her chin tips at the point and her eyes stay even and cool.\n\nA supermarket aisle where the shelves run long and the cooler hums at the end. A price tag curled at the shelf lip, just past her shoulder line. The backdrop thins out.\n\nThe ceiling strips run a clean white line; the cooler glass keeps a cold sheen. The highlight rests on the cube ornament at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO20",
    title: "고토 히토리 원작 20 · 눈 내린 길 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both boots with the packed snow beneath them; the eave line at her shoulder fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink padded coat with a white scarf and navy boots. She stands under the light with her hands in her pockets.\n\nHer mouth melts into a tired smile, chin lowers a degree, eyes hold the far line.\n\nA lane under snow where the lights hang over the walk and the walls stand close, a snow covered pot by the step at her near hand. The far field softens.\n\nLantern light warms the snow in a soft band. The snow keeps a warm tone, and the shine gathers at the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO21",
    title: "고토 히토리 원작 21 · 아침 등굣길 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the dry paving; the crate top at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink overshirt over a white tee and a navy skirt. She walks the street with her bag held in both arms.\n\nHer mouth stays parted a moment; her chin drops a touch; her eyes rest under the lids.\n\nA shopping street in the early morning where the shutters are going up and the walk stands quiet, a delivery crate by the door just past her shoulder line. The top of the frame keeps.\n\nFirst light comes down the street in a long band, and the shutters keep a pale face. The shine gathers at the cube ornament at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO22",
    title: "고토 히토리 원작 22 · 클럽 공연 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, an 85mm lens, framing from the top of her hair to a point just above her knees; the stage lip at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA white tank over a black cardigan tied at the waist and a dark skirt. She leans into the mic with both hands on the stand.\n\nHer mouth lifts with a small shrug while her chin angles at her ear and her eyes stay cool and level.\n\nA basement club where the stage sits low and the speakers stand in a dark wall. A coiled cable left at the stage lip, behind her near sleeve; the far field softens.\n\nThe rig throws one hard white column, and the speaker grille keeps a dull shine. The light catches the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO23",
    title: "고토 히토리 원작 23 · 주말 차림 · LoRA 0.5",
    category: "고토 히토리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the sign box above her giving the lens its height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nA pink knit cardigan over a white dress with a thin belt. She walks the street with a bag in each hand.\n\nHer mouth presses to a narrow line while her chin sinks into her scarf and her eyes hold a quiet challenge.\n\nA shopping street where the signs hang over the walk and the benches stand at the edge. A folded flyer tucked at the bench arm, behind her near sleeve; the far line stays faint.\n\nDaylight comes down between the buildings. The shop glass returns a white glare. A bright line runs along the ends of her pastel pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-HITORIO24",
    title: "고토 히토리 원작 24 · 방과 후 교실 · LoRA 0.5",
    category: "고토 히토리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "고토 히토리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, gotoh hitori, bocchi the rock!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 35mm lens, framing from the top of her hair to a point just above her knees; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Gotoh Hitori, a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head. A small light frame with rounded shoulders. The blue-and-yellow cube hair ornament is her own signature piece on every card. She is Gotoh Hitori from Bocchi the Rock!. Her palette stays pastel pink, white and navy. 1.2::a round face, aqua eyes and pastel pink hair with a heavy fringe stay exactly the same::\n\nHer navy blazer buttoned over a white blouse with the ribbon loose and a navy skirt. She stands at a desk with a guitar pick turned over in her fingers.\n\nHer mouth rolls inward and back, chin turns a half step, eyes stay even and cool.\n\nA classroom where the desks stand in rows and the evening light slants in. A note left folded on a desk top, at the low border; the backdrop thins out.\n\nEvening light slants across the empty desks, and the board keeps a faint glow. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "약사의 혼잣말",
    anime: [
  {
    id: "KA-V116-MAOMAOO01",
    title: "마오마오 원작 01 · 시녀 복 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the corridor stone; the pillar edge at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA pale green palace robe with a dark green sash and bone white sleeves. She walks the corridor with a tray held level in both hands.\n\nHer mouth softens as she thinks, her chin stays softly low, and her eyes warm by a degree.\n\nA palace corridor where the pillars stand in a long row and the courtyard opens beyond. A stack of folded cloth set at the pillar base, just past her shoulder line; the far plane pales.\n\nMorning light falls down the corridor in one long band, and the polished stone keeps a pale glow. The glow settles on the light freckles across her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO02",
    title: "마오마오 원작 02 · 약사 앞치마 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the bench edge at her hip giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green compound robe with the sleeves tied back and a bone white apron. She grinds a measure of leaves with both hands on the pestle.\n\nHer mouth breaks into a half laugh and her chin keeps a steady set; her eyes open with quiet interest.\n\nA work room where the herb bundles hang from the beam and the stone mortar stands at the bench. A bundle of dried stems laid at the bench end, at the frame edge; the backdrop lies plain.\n\nThe shuttered light comes in thin strips. The stone mortar keeps a dull sheen, and the brightest edge falls on the ends of her dark green hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO03",
    title: "마오마오 원작 03 · 하오리 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the bridge stone at the bottom, with the reed line at her shoulder giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white haori over a dark green robe with a jade cord at the waist. She stands on the bridge with a small jar held in one hand.\n\nHer mouth falls into a tired line and her chin settles back to rest; her eyes narrow into study.\n\nA rear garden where the pond lies still and the stone bridge curves over it, a reed mat set on the bridge step at the frame edge. The depth keeps its calm.\n\nLate light spreads across the water; the pond keeps the willow in a long reflection. The light pools on the scatter of freckles at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO04",
    title: "마오마오 원작 04 · 초약 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 35mm lens, framing from the crown of her head to a point just above her knees; the drawer wall at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA jade apron over her dark green robe with the cuffs at the elbow. She tips a measure onto the scale and watches the beam settle.\n\nHer mouth opens and closes once and her chin keeps a level set; her eyes flicker with a thought.\n\nA shop where the drawers climb the wall and the counter holds a brass scale. A paper packet left open on the counter, near her right elbow; the upper band sits empty.\n\nThe hanging lamp lays a warm circle; the brass scale keeps a bright curve. The glow settles on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO05",
    title: "마오마오 원작 05 · 출행 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet paving at the bottom, with the awning stay at her shoulder giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green travelling robe with a bone white scarf and a cloth bag at her side. She checks a bundle of roots with both hands and a keen eye.\n\nHer mouth presses out a slow sigh and her chin holds a quiet line; her eyes lift on a slow breath.\n\nA market lane where the awnings stand out and the carts block the walk. A woven basket set by a cart wheel, at the frame edge; the margin above stays wide.\n\nMidday light falls between the awnings. The puddles keep a white glare. A bright line runs along the scatter of freckles at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO06",
    title: "마오마오 원작 06 · 서재 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, a 28mm lens, framing from the top of her hair to the middle of her thigh; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white scholar robe with a dark green collar and a jade pin at her bun. She holds a scroll open with one finger tracking the lines.\n\nHer mouth tightens with a wince, chin keeps a steady set, eyes settle into distance.\n\nA library hall where the scroll shelves climb and the reading desk stands under the window, a brush left across the inkstone at the frame edge. The top of the frame keeps.\n\nDaylight falls across the open scroll; the shelf wood keeps a warm tone. The shine gathers at the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO07",
    title: "마오마오 원작 07 · 진찰 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the chest top at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green physician coat over a bone white under robe with short sleeves. She kneels at the table with one hand feeling a pulse at the wrist.\n\nHer mouth rests in a quiet line while her chin holds a still poise and her eyes stay clear and steady.\n\nA room where the low table stands by the window and the medicine chest sits against the wall. A folded bandage set on the table corner, at the frame edge; headroom keeps its calm.\n\nThe daylight lies soft on the mats. The chest brass keeps a faint glow. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO08",
    title: "마오마오 원작 08 · 정원 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the raked gravel; the rake line at her hip fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA pale green jacket over a bone white robe with a dark green obi. She stands on the path with a small pot held at her side.\n\nHer mouth opens on a caught breath, chin sits easy forward, eyes stay half lidded.\n\nA palace garden where the gravel rakes in lines and the pines stand in pairs, a watering can set on the gravel behind her near sleeve. The top of the frame keeps.\n\nThe morning sun lies even on the gravel, and the pine needles keep a dark shine. The rim of it finds the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO09",
    title: "마오마오 원작 09 · 계단 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the smooth steps at the bottom, with the hall roof overhead giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA layered bone white robe, a dark green sash at the waist, and wide sleeves bound at the wrist. She climbs the steps with the hem gathered in one hand.\n\nHer mouth opens on a short laugh, her chin tips at the point, and her eyes open with quiet interest.\n\nA great stair where the steps run wide and the hall doors stand at the top. A folded fan left on a step, in the open at her side. The upper reach lies wide.\n\nThe sun lies on the upper steps, while the polished stone keeps a white band. A bright line runs along the ends of her dark green hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO10",
    title: "마오마오 원작 10 · 창고 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 50mm lens, framing from the crown of her head to a point just above her knees; the ladder rail at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green store coat over a bone white robe with the sleeves rolled at the wrist. She lifts a jar from the top shelf with both arms raised.\n\nHer mouth melts into a tired smile, her chin comes up on a laugh, and her eyes sit quiet and bright.\n\nA storage room where the jars stack to the ceiling and the ladder leans at the shelf. A chalk mark left on the shelf edge, at the frame edge. The air overhead lies open.\n\nOne lamp at the door reaches into the room. The jar glaze keeps a soft shine, and the shine gathers at the ends of her dark green hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO11",
    title: "마오마오 원작 11 · 부엌 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 35mm lens, framing from the crown of her head to a point just above her knees; the pot rail at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white cooking apron over a dark green robe with the sleeves tied at the elbow. She stirs a pot and tests the steam with one hand.\n\nHer mouth rolls into a dry smile, chin rests low a moment, eyes hold the far line.\n\nA kitchen where the great pots hang and the fire stands low under the range. A wooden ladle set on the bench end, behind her near sleeve. The backdrop holds its hush.\n\nFirelight warms the room from below. The copper pots keep a red curve, and the light catches the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO12",
    title: "마오마오 원작 12 · 연못 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the bank stone; the lily line at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA light pale green robe with a bone white collar and a dark sash. She crouches at the bank with the net held low.\n\nHer mouth draws up at one corner, her chin tips toward the frame, and her eyes stay half lidded.\n\nA pond edge where the lilies fill the bank and the stone lantern stands at the turn, a folded mat left by the lantern base just past her shoulder line. The backdrop thins out.\n\nAfternoon light dapples the water, while the lily pads keep a green glow. The brightest edge falls on the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO13",
    title: "마오마오 원작 13 · 여행 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dusty road, the gate post at her shoulder carrying the lens height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green travel coat over a bone white layered robe with bound sleeves. She walks the road with the pack high on her shoulders.\n\nHer mouth gathers into a pout, chin lifts at a thought, eyes drift toward her left.\n\nA road outside the city gate where the dust lies thick and the fields open wide. A rolled mat tied to the fence post, near her right elbow. The top of the frame keeps.\n\nThe sun stands high and the dust hangs, and the gate stone keeps a pale face. The light catches the scatter of freckles at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO14",
    title: "마오마오 원작 14 · 약초밭 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the slope line overhead giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white field robe with a dark green apron and the sleeves tied back. She kneels at a row and lifts a root with a small trowel.\n\nHer mouth widens a fraction, her chin hangs at a lazy angle, and her eyes turn with attention.\n\nA terrace field where the herb rows climb the slope and the stone wall holds each step. A basket set on the wall cap, behind her near sleeve; the air above stays open.\n\nMorning light lies along the rows, and the wet leaves keep a bright edge. The rim of it finds the scatter of freckles at her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO15",
    title: "마오마오 원작 15 · 시험 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, an 85mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the shelf edge at her hip carrying the lens height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green assay coat with a bone white collar and the sleeves bound at the wrist. She holds a vial to the light and watches the colour turn.\n\nHer mouth drops at one edge, her chin lifts as she hears, and her eyes turn at a sound.\n\nA small room where the shelves hold labelled vials and the brazier burns low. A stoppered flask left on the shelf lip, at the low border; the top of the frame keeps.\n\nThe brazier lays a low red glow; the vial glass keeps a thin shine. The highlight rests on the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO16",
    title: "마오마오 원작 16 · 등불 아래 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the corridor stone; the rail line at her hip fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA pale bone white robe, dark green sash at the waist, light shawl over her arms. She walks the corridor with a lamp held at her side.\n\nHer mouth pulls back to neutral while her chin keeps a steady set and her eyes keep a steady watch.\n\nA corridor at night where the lanterns hang in a row and the courtyard lies dark beyond. A burnt wick left in a dish, just past her shoulder line; clear room rests overhead.\n\nThe lanterns lay small pools along the stone, and the polished floor carries them in a line. The light pools on the light freckles across her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO17",
    title: "마오마오 원작 17 · 비 오는 처마 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet stones at the bottom, with the rain line overhead giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green rain cape over a bone white robe with the hood set back. She waits under the eaves with her hands folded in her sleeves.\n\nHer mouth eases into a shy curve while her chin turns a half step and her eyes ease off and return.\n\nA rear court where the rain runs off the eaves and the stepping stones stand in a line. A folded umbrella leaned at the pillar, in the open at her side; depth gathers beyond her.\n\nRain softens the court to one grey tone. The standing water keeps the lantern light, and the rim of it finds the ends of her dark green hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO18",
    title: "마오마오 원작 18 · 겨울 마당 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the roof line overhead fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA thick bone white coat over a dark green robe with a fur collar at the neck. She crosses the court with her hands tucked into her sleeves.\n\nHer mouth lifts with a small shrug while her chin holds a careful height and her eyes sharpen briefly.\n\nA rear court under snow where the pines hold white and the well stands at the corner. A frozen bucket left at the well base, a half pace behind her. The distance reads pale.\n\nThe sky hangs pale over the court. The snow returns a faint glow, and the light catches the light freckles across her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO19",
    title: "마오마오 원작 19 · 서고 정리 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the ladder rail at her shoulder fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green cataloguing robe with the sleeves tied and a bone white cloth at the waist. She slides a box onto the top shelf with both hands.\n\nHer mouth loosens by a degree, chin lifts at a thought, eyes brighten a degree.\n\nA store room where the scroll boxes stand in ranks and the ladder reaches the top shelf, a tag left loose on the shelf edge at her near hand. The upper reach lies wide.\n\nThe high window lays a narrow band on the floor; the box lacquer keeps a soft shine. The glow settles on the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO20",
    title: "마오마오 원작 20 · 주방 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the pot handle at her shoulder carrying the lens height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white brewing apron over a dark green robe, the sleeves rolled to the elbow. She pours the decoction through the strainer with both hands steady.\n\nHer mouth settles into a quiet square, chin rises like a question, eyes settle on the air before her.\n\nA small kitchen where the medicine pot sits on the brazier and the cups stand in a row. A folded cloth left across a bowl, behind her near sleeve; the distance reads pale.\n\nThe brazier keeps a low warm light. The pot glaze keeps a dull shine. A bright line runs along the light freckles across her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO21",
    title: "마오마오 원작 21 · 별채 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wooden floor, the post at her shoulder carrying the lens height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA soft pale green robe with a bone white under layer and a dark sash. She sits on the step with her feet set side by side.\n\nHer mouth holds a stubborn set while her chin drops a touch and her eyes hold an open look.\n\nA side pavilion where the wooden floor runs out to the garden and the posts stand bare. A pair of sandals set at the step, at the low border; headroom keeps its calm.\n\nThe afternoon light lies warm on the boards. The floor keeps a soft sheen. A bright line runs along the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO22",
    title: "마오마오 원작 22 · 담장길 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed path, the wall top overhead carrying the lens height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA worn bone white robe with a dark green sash and a wide straw hat slung at her back. She walks the lane with a bundle of herbs under one arm.\n\nHer mouth stays small and set, chin holds its height, eyes hold the far line.\n\nA wall lane where the tiles cap the wall and the bamboo leans over the path. A fallen tile left by the wall base, at the low border; the depth keeps its calm.\n\nThe light comes down between the bamboo, while the wall tiles keep a pale face. The highlight rests on the hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO23",
    title: "마오마오 원작 23 · 마구간 차림 · LoRA 0.5",
    category: "마오마오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stable floor at the bottom, with the hay stack at her shoulder giving the lens its height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA dark green riding coat over a bone white inner robe with the cuffs bound tight. She stands at the stall rail with a comb in one hand.\n\nHer mouth settles into a wry tilt; her chin dips toward her collar; her eyes fix on the near air.\n\nA stable yard where the stalls run in a row and the hay stacks at the end. A coil of rope left on a rail, a half pace behind her; the top edge holds still.\n\nThe yard light falls in a wide band, while the trough water keeps a pale face. The shine gathers at the buns at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V116-MAOMAOO24",
    title: "마오마오 원작 24 · 약초 건조 · LoRA 0.5",
    category: "마오마오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마오마오",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, maomao, kusuriya no hitorigoto, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the beam end at her hip fixes the camera height.\n\nAn anime illustration of Maomao, a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose. A small slim frame. The light freckles across her nose are her own signature pieces on every card. She is Maomao from Kusuriya no Hitorigoto. Her palette stays dark green, jade and bone white. 1.2::a narrow oval face, jade blue eyes and half-up twin buns stay exactly the same::\n\nA bone white drying robe with a dark green apron, sleeves tied back. She ties a fresh bundle to the beam with both hands raised.\n\nHer mouth quirks with private doubt, her chin rises on a breath, and her eyes keep a level stare.\n\nA loft where the herb bundles hang from the rafters and the light comes through a single vent. A sheaf of stems left tied at the rafter end, near her right elbow; the distance settles soft.\n\nOne shaft of light falls through the vent, while the hanging stems keep a dry glow. The highlight rests on the light freckles across her nose. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  }
];
