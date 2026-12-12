// 카라 애니메(v105) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v105.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 4배치(인기 6명) — 캐릭터 6명 × 24장 = 144장.
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 4에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V105_WORKS = [
  {
    title: "체인소 맨",
    anime: [
  {
    id: "KA-V105-HIMENOO03",
    title: "히메노 원작 03 · 공안 정장 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the office carpet at the bottom, with the filing wall at her shoulder giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nHer black public-safety suit with the jacket buttoned over a white shirt and a loose black tie, plain shoes. She stands between the desks with a folder under one arm.\n\nHer mouth holds through the pause while her chin stays tucked at her neck and her one visible eye holds its line.\n\nA public-safety office with steel desks in rows and a filing wall behind them. A stamped report lying open on the blotter, along her shoulder line. The top of the picture stays bare.\n\nGrey daylight comes in flat through the blinds, and the desk lamp lays a warm pool on the blotter. The light catches the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO04",
    title: "히메노 원작 04 · 야근 셔츠 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the desk edge at her hip carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit jacket hung on the chair back, the shirt open at the collar with the cuffs turned back. She leans over the blotter with a pen marking a line of a report.\n\nHer mouth settles into a smirk while her chin rests low and easy and her one visible eye comes back to the viewer.\n\nThe corner of the office where the lamp burns over a stack of reports. A pen left uncapped beside the blotter, a pace to her right. The distance stays pale and wide.\n\nThe desk lamp throws one warm cone into the dark, and the window behind her keeps a cold grey square. The light catches her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO05",
    title: "히메노 원작 05 · 코트 차림 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet asphalt at the bottom, with the van door at her hip giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA long grey coat worn open over the black suit with the tie straight, dark shoes. She walks the barrier line with both hands in her coat pockets.\n\nHer mouth loosens by degrees, her chin rises on the inhale, and her one visible eye keeps a cool level.\n\nA broad avenue where the lane is closed with barriers and a van parked at an angle, a dropped radio lying in the gutter behind her heel. Depth thins behind her.\n\nGrey overcast light lies flat across the asphalt. The van glass holds the sky in one grey sheet. The brightest edge falls on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO06",
    title: "히메노 원작 06 · 사복 스웨터 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the rug at her feet carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA loose grey sweater over a dark shirt and worn jeans, bare feet on the rug. She stands by the couch with a mug held in both hands.\n\nHer mouth holds firm and closed while her chin presses down and her one visible eye eases into calm.\n\nA small living room with a low couch and a rug worn at the edge. A folded newspaper on the cushion, within her reach. Depth thins behind her.\n\nA warm lamp stands in the corner of the room. The television screen keeps a pale cold square. The brightest edge falls on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO07",
    title: "히메노 원작 07 · 탱크톱 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to a point just above her knees; the cabinet doors above fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA black tank top with a thin cardigan hanging open over it and loose shorts, bare feet on the tile. She turns from the stove with the spoon still raised.\n\nHer mouth turns up on its own, her chin is drawn back, and her one visible eye settles on the frame edge.\n\nA compact kitchen with a kettle steaming and dishes stacked on the rack. A wooden spoon resting on the board, at her near hip; the top of the picture stays bare.\n\nWarm light comes off the stove hood, while the kettle keeps a bright curve of it. The highlight rests on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO08",
    title: "히메노 원작 08 · 편의점 앞 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the pavement, the pavement at her shoes carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA dark hoodie under a short jacket with the hood down, jeans and worn sneakers. She leans on the door frame with a can in one hand.\n\nHer mouth stays level and still, her chin holds a stubborn tilt, and her one visible eye keeps a tired watch.\n\nA convenience store front with the shutters up and the light spilling onto the pavement, a bicycle propped against the window behind her heel. Headroom stays wide.\n\nThe store light pours out flat and white over the pavement. The window glass holds the shelves in a bright strip. The brightest edge falls on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO09",
    title: "히메노 원작 09 · 강변 산책 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the path stones at the bottom, with the lamp heads above giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA grey coat with a dark scarf wound once at her throat and dark trousers, worn shoes. She walks the riverside path with one hand in her pocket.\n\nHer mouth falls open in surprise, her chin falls as she breathes out, and her one visible eye hardens a moment.\n\nA riverside path with a low wall and lamps coming on along the bank. A bicycle propped against the wall, within her reach; the backdrop reads soft and plain.\n\nThe last light lies long on the water, and the river returns the lamps in broken lines. The light catches the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO10",
    title: "히메노 원작 10 · 지하철 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the car floor, the curved handrail above carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nHer black suit worn open at the jacket with the tie gone, a shoulder bag across her body. She holds the grab rail with one hand and looks down the car.\n\nHer mouth sets with plain resolve while her chin is carried high and her one visible eye eases open.\n\nAn empty subway car with orange seats and the windows black. A dropped ticket on the floor, a pace to her right. A clean margin sits overhead.\n\nThe ceiling lamps burn in a row down the carriage. The black windows mirror the carriage back. The brightest edge falls on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO11",
    title: "히메노 원작 11 · 주차장 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the concrete floor, the pillar at her hip carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA black coat over the suit with her hands in the pockets, low heels at the ankle. She stands between two bays with her head turned.\n\nHer mouth curves with private irony, her chin sits with ease, and her one visible eye dips toward the ground.\n\nA basement car park with the pillars painted and the lights in a row, a lone cart parked against a pillar between her and the sill. The distance stays pale and wide.\n\nThe strip lights run the ceiling in a hard white line. The wet concrete carries a dull sheet of it. The brightest edge falls on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO12",
    title: "히메노 원작 12 · 공원 벤치 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the gravel path beneath them at the bottom, with the bare branches above giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA dark sweater over a collared shirt and a straight skirt, ankle boots. She sits on the bench rail with one leg crossed over the other.\n\nHer mouth keeps a dry smile; her chin sits with ease; her one visible eye softens at the corner.\n\nA city park with a low iron fence and a bench of grey slats under bare plane trees, a stray dog sitting at a polite distance between her and the sill. The air clears overhead.\n\nLate daylight comes through the plane trees in pieces. The iron fence holds a thin bright line. The brightest edge falls on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO13",
    title: "히메노 원작 13 · 식당 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 24mm lens, framing from the top of her hair to the middle of her thigh; the stool leg at her heel fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit jacket on the stool beside her, the shirt worn open at the neck, the sleeves pushed up. She sits at the counter with one elbow on the top.\n\nHer mouth warms into a grin; her chin lifts a touch; her one visible eye follows a slow arc.\n\nA narrow diner with a counter of stools and the griddle still warm. A chipped mug beside the register, between her and the sill. The upper band reads quiet.\n\nThe counter lamps light the row of stools in warm pools. The countertop keeps a soft sheen. The brightest edge falls on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO14",
    title: "히메노 원작 14 · 세탁실 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the machine top at her waist carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nAn oversized white shirt with the sleeves pushed up and soft shorts, bare feet on the tile. She stands at the machine with the lid raised.\n\nHer mouth rises into a challenge while her chin leans into the light and her one visible eye narrows with interest.\n\nA basement laundry with machines in a row and the floor slightly wet, a basket left on a machine lid between her and the sill. The edges stay calm.\n\nA tube light hums overhead and flattens the room, and the wet tile holds a pale even sheet. The light catches her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO15",
    title: "히메노 원작 15 · 훈련장 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the hall floor at the bottom, with the floor seam at her feet giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA black training jacket over a dark shirt with the sleeves pushed back and soft shoes. She sets her feet on the floor and lifts one hand.\n\nHer mouth stays softly sealed, her chin tips off the line, and her one visible eye holds a dry amusement.\n\nA practice hall with a wooden floor and a rack of padded poles, a practice pole left across the bench at the frame edge. The backdrop reads soft and plain.\n\nA high window lets in a grey even light, while the polished floor keeps a long soft sheen. The highlight rests on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO16",
    title: "히메노 원작 16 · 창고 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 50mm lens, framing from the crown of her head to both boots with the concrete floor beneath them; the roof truss above fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA dark coat over the suit with the tie loosened, work boots on the concrete. She crouches by an open crate with one hand on its lid.\n\nHer mouth stays parted and still; her chin drops toward her collar; her one visible eye rests where the shade falls.\n\nA warehouse with a loading door open to the dark and steel shelving to the ceiling. A crowbar left on a crate, at her near hip; open air fills the upper frame.\n\nOne work lamp throws a hard cone across the floor, while the steel shelving catches a thin edge of it. The highlight rests on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO17",
    title: "히메노 원작 17 · 겨울 거리 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, an 85mm lens, framing from the crown of her head to both boots with the packed snow beneath them; the snow at her boots fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA heavy duffel coat with a dark scarf and fur-lined boots, gloves on both hands. She walks the street with her collar up against the wind.\n\nHer mouth draws back from a laugh, her chin settles a shade lower, and her one visible eye drifts to one side.\n\nA city street in first snow with the lamps lit and the pavements empty. A newspaper box half buried in the drift, a pace to her right; the backdrop reads soft and plain.\n\nThe street lamps spill warm light across the snow. The snow keeps a soft blue in the hollows. The brightest edge falls on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOO18",
    title: "히메노 원작 18 · 아침 침실 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens, framing from the top of her hair to the middle of her thigh; the sill above fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA loose white shirt hanging open over a dark undershirt and soft shorts, bare feet on the boards. She sits on the bed edge with one knee drawn up.\n\nHer mouth relaxes at the corners; her chin draws toward her throat; her one visible eye softens with the breath.\n\nA small bedroom with the curtain half drawn and the bed made. A book left open on the sill, within her reach. A clean margin sits overhead.\n\nMorning light comes through the curtain in a narrow band, and the window glass keeps the street in a pale blur. The light catches her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-HIMENOB01",
    title: "히메노 전투 01 · 악마의 팔 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken concrete at the bottom, with the rubble at her boots giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nHer black suit torn at one shoulder and the tie gone, the sleeve torn at the arm. She holds out her arm and a pale ghost limb unfolds from the elbow.\n\nHer mouth keeps a thoughtful stillness; her chin stays level with the frame; her one visible eye stays calm and unreadable.\n\nA gutted building with the floors fallen through and the walls open to the sky. A broken beam lying across the floor, past her far shoulder; open air fills the upper frame.\n\nGrey light comes through the open walls from every side, and the wet concrete keeps a pale band. The light catches the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB02",
    title: "히메노 전투 02 · 권총 사격 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet brick; the wet brick at her heels fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit jacket gone and the white shirt grey with dust, the holster at her hip. She fires from the hip and the muzzle flash cuts across the alley.\n\nHer mouth opens on a held note; her chin tilts back a little; her one visible eye rests on the middle distance.\n\nA narrow alley with the walls close and a fire escape above, a shell casing spinning on the wet brick at the frame edge. The top third stays open.\n\nOne lamp at the alley mouth throws a hard yellow field, while the wet brick answers with a thin line. The highlight rests on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB03",
    title: "히메노 전투 03 · 담배 불씨 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the rooftop gravel, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe black suit with the collar open and the tie loose, a lit cigarette at her lip. She flicks the cigarette away and the ember bursts into a line of flame.\n\nHer mouth holds a patient line while her chin angles away and her one visible eye turns half away.\n\nA rooftop with a water tank on steel legs and the city spread beyond the parapet. A bent antenna lying along the parapet, behind her heel. The upper band reads quiet.\n\nCity light rises from below in an orange wash, and the antenna wire keeps one white glint. The light catches the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB04",
    title: "히메노 전투 04 · 사슬 팔 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the tunnel concrete beneath them at the bottom, with the pipe run at her boots giving the lens its height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe white shirt with the sleeves pushed back and the eyepatch cord tight, boots soft on the concrete. She drives the ghost arm forward and pale fingers close around the pipe run.\n\nHer mouth keeps a steady calm; her chin eases to centre; her one visible eye rests on the foreground.\n\nA service tunnel with pipes along the wall and a red lamp at the far end. A pressure valve spinning loose, at the frame edge. Depth thins behind her.\n\nThe red lamp lights the passage in a long dim wash, while the wet pipes keep a red line each. The highlight rests on her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB05",
    title: "히메노 전투 05 · 방어 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the office carpet; the blind housing above fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit with the jacket buttoned and the tie straight, both hands raised. She pulls the ghost arm across the room and takes the blow on its forearm.\n\nHer mouth stays shut under her breath while her chin swings to the left and her one visible eye rests beyond the frame.\n\nThe office with the desks pushed back and the blinds drawn. A toppled chair lying on its side, at the frame edge; the frame leaves room above.\n\nGrey light comes through the drawn blinds in thin bars, while the desk top keeps a dull sheen. The highlight rests on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB06",
    title: "히메노 전투 06 · 일격 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet brick; the water line at her boots fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit soaked to the knee and the shirt clinging, the eyepatch dark with water. She swings the ghost arm down and the water sheet breaks apart.\n\nHer mouth stays certain and set while her chin is held with care and her one visible eye narrows a fraction.\n\nA storm drain of wet brick with the water running black at the centre. A rusted grate lifted half out of its frame, at her near hip; the background rests plain.\n\nA single caged bulb lights the passage in a low yellow, and the black water keeps a thin gold edge. The light catches her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB07",
    title: "히메노 전투 07 · 전투 종료 · LoRA 0.5",
    category: "히메노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the brick corner at her hip carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nThe suit torn at the cuff and the tie lost, the holster empty at her hip. She stands at the turn with the pistol lowered and her breath slow.\n\nHer mouth holds a wry set while her chin turns to one side and her one visible eye travels slowly aside.\n\nThe far end of the alley where the wall turns and the light stops. A spent casing lying in the gutter, at the frame edge; the upper band reads quiet.\n\nThe lamp stops short of the turn and the wall goes black. The wet cobbles keep a last thin line. The brightest edge falls on the eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-HIMENOB08",
    title: "히메노 전투 08 · 재정비 · LoRA 0.5",
    category: "히메노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the lamp above carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA fresh white shirt with the tie knotted and the jacket over the chair back. She presses fresh rounds into the magazine with her thumb.\n\nHer mouth opens on a quiet breath; her chin tips toward her shoulder; her one visible eye stays fixed and quiet.\n\nThe office with the blinds open and the reports squared on the desk. A fresh box of rounds open on the blotter, within her reach; headroom stays wide.\n\nDaylight comes in flat across the desks, and the polished desk keeps a soft white band. The light catches her eyepatch. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V105-BURNICEO01",
    title: "버니스 원작 01 · 캘리돈 재킷 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the oil-stained concrete beneath them, the lift rail at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nHer short orange jacket over a black crop top with black shorts, thigh boots laced high. She leans on the bike lift with one boot propped on the rail.\n\nHer mouth turns down at the edge; her chin turns half aside; her eyes hold steady and clear.\n\nA wide garage of oil-stained concrete with a stripped bike up on the lift. A wrench left across the tool bench, at the frame edge. The backdrop keeps its distance.\n\nWork lamps hang from the girder and pool on the floor. The bike frame keeps a hard white streak. The brightest edge falls on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO02",
    title: "버니스 원작 02 · 정비 작업복 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the workshop floor beneath them, the tyre stack at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nNavy overalls with the top half folded at her waist over a black tee, boots dark with oil. She wipes her hands on a rag with one boot on the tyre stack.\n\nHer mouth keeps a steady calm, her chin sits with ease, and her eyes follow a slow arc.\n\nA repair bay with the roll door half up and tyres stacked along the wall. An oil can tipped on its side, along her shoulder line; the backdrop reads soft and plain.\n\nDaylight comes under the roll door in a wide band, and the wet floor carries a grey sheet of it. The light catches her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO03",
    title: "버니스 원작 03 · 바 카운터 · LoRA 0.5",
    category: "버니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the counter edge at her waist carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe orange jacket hung on the stool, a black tank top and a wide belt with the shorts. She sits at the bar with one elbow on the counter and a glass in her hand.\n\nHer mouth opens on a held note, chin turns half aside, eyes keep their own counsel.\n\nA dim bar with a long counter of dark wood and bottles backlit on the shelf, a folded napkin under a glass behind her heel. Headroom stays wide.\n\nAmber light comes from the bottle shelf behind her. The counter keeps a long amber mirror. The brightest edge falls on the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO04",
    title: "버니스 원작 04 · 옥상 휴식 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the rooftop gravel beneath them, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe orange jacket open over the crop top with the shorts and boots, gloves pushed into her pocket. She sits on the parapet with her heels knocking the wall.\n\nHer mouth stays parted and still and her chin turns half aside; her eyes rest on the lens.\n\nA rooftop with a water tank and the city spread out beyond the parapet, a folding chair left open by the tank within her reach. The edges stay calm.\n\nCity light rises from below in an orange wash. The tank keeps a dull grey curve of it. The brightest edge falls on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO05",
    title: "버니스 원작 05 · 폐차장 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 35mm lens, framing from the crown of her head to both boots with the gravel yard beneath them; the crane arm above fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA faded work jacket zipped high over the black top and shorts, boots scuffed at the toe. She stands on a car roof with one hand shading her eyes.\n\nHer mouth stays level and still, her chin rises on the inhale, and her eyes come back to the viewer.\n\nA scrapyard of stacked car bodies with the crane arm standing over them. A crushed door panel leaning on a stack, a pace to her right; the distance stays pale and wide.\n\nHard sun comes down and throws short black shadows. The stacked steel keeps a hot white edge. The brightest edge falls on her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO06",
    title: "버니스 원작 06 · 시장 골목 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the wet cobbles beneath them, the wet stones at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe orange jacket zipped to the chest over the crop top and shorts, boots splashed at the toe. She walks the lane with a paper bag in one hand.\n\nHer mouth tightens briefly and her chin falls as she breathes out; her eyes settle on the near edge.\n\nA market lane of hanging bulbs and stacked crates with the stones wet underfoot, a crate lid propped against a post between her and the sill. The backdrop keeps its distance.\n\nBare bulbs swing and throw moving shadows, and the wet cobbles carry them in pieces. The light catches the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO07",
    title: "버니스 원작 07 · 라운지 · LoRA 0.5",
    category: "버니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to the middle of her thigh; the side table at her waist fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA short black dress under the open jacket with a wide belt and heeled boots. She stands by the record player with one hand on the arm.\n\nHer mouth shapes a word she keeps and her chin keeps a straight line; her eyes rest on the foreground.\n\nA back lounge of low couches and a record player turning on the side table, a record slipped half out of its sleeve along her shoulder line. The top of the picture stays bare.\n\nTwo lamps burn low at either end of the room. The record keeps a small bright ring. The brightest edge falls on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO08",
    title: "버니스 원작 08 · 지하 통로 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 35mm lens; the frame opens on the crown of her head and closes at both boots with the tunnel concrete beneath them, the valve wheel at her hip carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket knotted at her waist above the black top and shorts, boots laced, a tool roll at her shoulder. She walks the tunnel with a torch held low.\n\nHer mouth relaxes at the corners, chin is carried high, eyes settle on the near edge.\n\nA service tunnel with pipes along the wall and a red lamp at the far end. A pressure valve spinning loose, between her and the sill. Open air fills the upper frame.\n\nThe red lamp lights the passage in a long dim wash. The wet pipes keep a red line each. The brightest edge falls on her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO09",
    title: "버니스 원작 09 · 광장 축제 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens, framing from the crown of her head to both boots with the paving stones beneath them; the paving at her boots fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA short festival jacket in burnt orange, the sleeves pushed up, with the shorts and laced boots. She stands by the fountain with a paper fan tucked at her belt.\n\nHer mouth settles into a wry set, chin is held with care, eyes turn away and return.\n\nA city square with paper lanterns strung between the poles and the fountain running. A paper streamer caught on the fountain rim, between her and the sill; depth thins behind her.\n\nLantern light comes down warm and even, while the wet paving carries it in colours. The highlight rests on the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO10",
    title: "버니스 원작 10 · 해변 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the rock at her hip giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA black one-piece swimsuit under a thin orange wrap tied at the waist, flat sandals and the choker at her throat. She stands at the waterline with one hand on the wrap.\n\nHer mouth keeps a dry smile, her chin settles into place, and her eyes stay fixed and quiet.\n\nA grey beach where the surf comes in long and flat. A torn fishing net caught on a rock, between her and the sill; the air clears overhead.\n\nGrey light lies flat across the whole water. The wet sand holds the sky in a dull sheet. The brightest edge falls on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO11",
    title: "버니스 원작 11 · 기차 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the car floor, the floor at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe orange jacket worn loose above the black top and shorts, a canvas bag at her feet. She sits with one boot up on the opposite seat and her arm along the back.\n\nHer mouth stays certain and set, her chin stays level with the frame, and her eyes rest in the shade.\n\nA carriage of worn seats with the windows open and the fields running past. A ticket punched and left on the seat, a pace to her right. Depth thins behind her.\n\nLate sun comes in flat through the open windows, and the window frame keeps a warm line. The light catches her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO12",
    title: "버니스 원작 12 · 호텔 로비 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens, framing from the top of her hair to both boots with the marble floor beneath them; the marble at her heels fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA black evening jacket over a short dress with heeled boots, the choker bright at her neck. She pauses by the desk with a key card between two fingers.\n\nHer mouth stays parted and easy, chin is carried high, eyes keep their own counsel.\n\nA hotel lobby of pale marble with a long desk and a chandelier above. A key card left on the desk, at the frame edge. Depth thins behind her.\n\nThe chandelier floods the lobby in a clean gold, while the marble keeps the whole chandelier in one sheet. The highlight rests on the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO13",
    title: "버니스 원작 13 · 창고 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the concrete floor beneath them at the bottom, with the concrete at her boots giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nOveralls with the sleeves tied at her waist over the crop top, boots on the concrete. She sits on a crate with a can of fuel between her boots.\n\nHer mouth holds a patient line, chin eases to centre, eyes turn away and return.\n\nA warehouse with a loading door open to the dark and steel shelving to the ceiling, a crowbar left on a crate a pace to her right. The air clears overhead.\n\nOne work lamp throws a hard cone across the floor, while the steel shelving catches a thin edge of it. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO14",
    title: "버니스 원작 14 · 강당 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the stage boards beneath them at the bottom, with the light bar above giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA cropped orange stage jacket with silver studs over the crop top and shorts, boots to the knee. She takes the centre of the stage with the mic stand tipped back.\n\nHer mouth thins and releases; her chin squares to the frame; her eyes soften at the corners.\n\nA hall with a low stage and rows of folding chairs pushed back. A microphone stand left at the stage edge, between her and the sill. The upper band reads quiet.\n\nA row of work lights throws a hard white field on the stage, and the dusty boards shine in a long stripe. The light catches her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO15",
    title: "버니스 원작 15 · 겨울 거리 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA short puffer coat in burnt orange over the crop top and shorts, fur-lined boots. She walks the street with her hands pushed into her pockets.\n\nHer mouth softens on the exhale and her chin rises on the inhale; her eyes fix a point beyond.\n\nA city street in first snow with the lamps lit and the pavements empty, a newspaper box half buried in the drift at the frame edge. Open air fills the upper frame.\n\nThe street lamps spill warm light across the snow, and the snow keeps a soft blue in the hollows. The light catches the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEO16",
    title: "버니스 원작 16 · 침실 · LoRA 0.5",
    category: "버니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, an 85mm lens, framing from the crown of her head to a point just above her knees; the bed edge at her knee fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA black tank top and soft shorts with the choker at her throat, bare feet on the boards. She sits on the bed edge with one knee drawn up.\n\nHer mouth stays softly sealed; her chin is held with care; her eyes drift downward.\n\nA small bedroom with the curtain half drawn and the bed made. A book left open on the sill, behind her heel; the backdrop keeps its distance.\n\nMorning light comes through the curtain in a narrow band, while the window glass keeps the street in a pale blur. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BURNICEB01",
    title: "버니스 전투 01 · 화염방사 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to both boots with the oil-stained concrete beneath them; the bench edge at her hip fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket cinched at her waist over the black top and shorts, boots planted, the nozzle up. She opens the valve and a long flame cuts across the garage floor.\n\nHer mouth draws back from a laugh and her chin swings to the left; her eyes drift a little left.\n\nThe garage with the roll door up and the night beyond the threshold. A fuel can kicked over on the floor, along her shoulder line; the air clears overhead.\n\nThe work lamps throw a hard white field across the floor. The bike frame flashes with each burst. The brightest edge falls on her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB02",
    title: "버니스 전투 02 · 불꽃 병 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wet brick; the fire escape at her hip fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe orange jacket hanging open above the black top and shorts, gloves dark with soot. She throws a burning bottle and the alley mouth blooms orange.\n\nHer mouth opens on a quiet breath, chin stays tucked at her neck, eyes settle low and steady.\n\nA narrow alley with the walls close and a fire escape above, a bottle rolling in the gutter a pace to her right. Open air fills the upper frame.\n\nOne lamp at the alley mouth throws a hard yellow field, and the wet brick answers with a thin line. The light catches the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB03",
    title: "버니스 전투 03 · 연료 폭발 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the gravel yard beneath them at the bottom, with the drum rim at her hip giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket gone and the crop top dark with soot, the shorts and boots grey with ash. She snaps the igniter and the drum goes up in a rolling ball of flame.\n\nHer mouth closes slowly while her chin lifts a touch and her eyes turn away and return.\n\nThe scrapyard with the crane arm hanging over a stack of car bodies, a fuel drum lying on its side at her near hip. The backdrop keeps its distance.\n\nThe burst lights the stacked steel in one orange flash, while the crushed panels throw it back whole. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB04",
    title: "버니스 전투 04 · 불꽃 돌진 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the broken paving beneath them at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket streaming and the boots pounding the paving, the nozzle held low. She charges through a wall of flame with the nozzle wide open.\n\nHer mouth purses slightly, her chin swings to the left, and her eyes soften at the corners.\n\nThe city square with the fountain dry and the paving split across. A cracked slab turned on its edge, at the frame edge; the distance stays pale and wide.\n\nFire behind the ruin lights the dust orange, and the wet stone keeps small red points. The light catches her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB05",
    title: "버니스 전투 05 · 방어 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens, framing from the top of her hair to both boots with the concrete floor beneath them; the girder above fixes the camera height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket wrapped round one arm and the nozzle in her other hand, boots set. She throws up a curtain of flame and takes the blow behind it.\n\nHer mouth warms into a grin and her chin drops toward her collar; her eyes drift downward.\n\nThe garage with the tool bench on its side and the lift lowered. A spilled tray of bolts across the floor, at her near hip. The backdrop reads soft and plain.\n\nThe work lamps swing and throw moving shadows, and the fallen bench keeps a bright edge. The light catches the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB06",
    title: "버니스 전투 06 · 일격 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the tunnel concrete beneath them, the pipe run at her boots carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe crop top dark with soot and the boots wet, the nozzle held two-handed. She drives the flame down the tunnel and the passage fills with light.\n\nHer mouth eases into a small smile; her chin draws toward her throat; her eyes settle into the hush.\n\nThe service tunnel with the pipes along the wall and the red lamp burning, a pressure valve spinning loose at her near hip. The upper frame breathes.\n\nThe red lamp burns over the pipes in a low steady glow, while the wet pipes take a thin red thread. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB07",
    title: "버니스 전투 07 · 전투 종료 · LoRA 0.5",
    category: "버니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the ashen concrete at the bottom, with the buckled door at her hip giving the lens its height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nThe jacket torn at one sleeve and the shorts stained, the choker still bright at her throat. She stands among the wreck with the nozzle hanging at her side.\n\nHer mouth stays gently shut, her chin holds a stubborn tilt, and her eyes settle on the near edge.\n\nThe garage after the blast with the roll door buckled and soot on every wall. A spent canister lying in the ash, behind her heel; the air clears overhead.\n\nThe last flame burns low at the back of the bay, and the wet floor holds a small orange point. The light catches her choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BURNICEB08",
    title: "버니스 전투 08 · 재정비 · LoRA 0.5",
    category: "버니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "버니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, burnice white, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the lamp above carrying the lens height.\n\nAn anime illustration of Burnice White, an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek. A compact frame with quick shoulders. The black choker at her throat is her own signature piece on every card. She is Burnice White from Zenless Zone Zero. Her palette stays orange, black and crimson. 1.2::a round face, red eyes and blonde twintails stay exactly the same::\n\nA fresh crop top and shorts with the jacket over the bench, the boots oiled and laced. She fits a fresh canister and locks it with both hands.\n\nHer mouth flickers with amusement, chin sits with ease, eyes narrow a fraction.\n\nThe repair bay with a fresh canister on the bench and the tools squared, a clean rag folded by the nozzle between her and the sill. The background rests plain.\n\nA bench lamp lights the tools in a tight gold pool, while the canister keeps a bright white band. The highlight rests on the ash smudge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "붕괴: 스타레일",
    anime: [
  {
    id: "KA-V105-BLACKSWANO02",
    title: "블랙 스완 원작 02 · 점성가의 옷 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the black stone floor at the bottom, with the plinth base at her hip giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nHer violet tarot gown with wide sleeves and a silver star chart worked down the front, the pointed shoes soft on the stone. She turns a card over between two fingers above the plinth.\n\nHer mouth softens on the exhale, her chin stays level with the frame, and her eyes stay wide and watchful.\n\nA vaulted archive of black stone where the shelves climb into the dark, a brass orrery turning slowly on a plinth past her far shoulder. The air clears overhead.\n\nCold blue light rises from the orrery and climbs the shelves. The polished plinth holds a small turning sky. The brightest edge falls on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO03",
    title: "블랙 스완 원작 03 · 무대 드레스 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the bare stage boards; the fly rail above fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA black velvet gown with a gold lace collar and long gloves, the heels thin under the hem. She stands at the centre mark with both arms opened wide.\n\nHer mouth keeps a thoughtful stillness and her chin swings to the left; her eyes keep their own counsel.\n\nAn old theatre where the curtains hang grey and the boards are scuffed bare, a fallen playbill lying face up in the wings past her far shoulder. The edges stay calm.\n\nA single work lamp throws one long cone down the boards. The dusty boards carry it back in a dull gold. The brightest edge falls on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO04",
    title: "블랙 스완 원작 04 · 카지노 이브닝 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the red carpet; the carpet at her heels fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA black satin evening dress with a draped neckline and a thin gold belt, heeled shoes and a small clutch. She rests one hand on the table rail and looks across the empty floor.\n\nHer mouth stays gently shut, her chin rests low and easy, and her eyes turn away and return.\n\nA casino floor of red carpet and glass chandeliers with the tables cleared. A stack of chips left at the rail, within her reach; the backdrop keeps its distance.\n\nChandelier light comes down in warm scattered points, while the polished table keeps a long amber streak. The highlight rests on the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO05",
    title: "블랙 스완 원작 05 · 여행 망토 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the steel deck beneath them at the bottom, with the mast light above giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA deep violet travelling cloak clasped at the throat over the gown, leather boots laced to the calf. She stands at the rail with the cloak lifted by the wind.\n\nHer mouth relaxes at the corners, chin keeps a straight line, eyes stay level and cool.\n\nThe deck of a star ferry with the rail lit along its length and the void beyond. A coiled mooring line by the capstan, past her far shoulder. Headroom stays wide.\n\nViolet deck light runs along the rail into the dark. The wet rail keeps a thin bright line. The brightest edge falls on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO06",
    title: "블랙 스완 원작 06 · 호텔 로브 · LoRA 0.5",
    category: "블랙 스완",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA long silk robe in deep violet over the gown, the sash loose at her waist and soft slippers on her feet. She stands at the tall window with one hand on the frame.\n\nHer mouth stays shut under her breath, her chin leans into the light, and her eyes flick to the side.\n\nA hotel suite with tall windows and a low table of untouched fruit. A key card lying beside the tray, within her reach; the edges stay calm.\n\nCity light comes up through the tall window. The window glass holds the whole skyline. The brightest edge falls on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO07",
    title: "블랙 스완 원작 07 · 정원 가운 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the pale gravel; the gravel at her feet fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA lavender garden gown with a high waist and a trailing sash, flat slippers beneath the hem. She walks the path with one hand brushing the hedge tops.\n\nHer mouth warms into a grin while her chin draws toward her throat and her eyes settle low and steady.\n\nA garden of pale flowers where the paths curve between hedges of silver leaf. A stone bench with moss in its joints, within her reach. The top of the picture stays bare.\n\nSoft afternoon light comes through the silver leaves, and the gravel holds a warm even glow. The light catches the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO08",
    title: "블랙 스완 원작 08 · 항구 외투 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the wet planks beneath them at the bottom, with the bollard at her hip giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA dark wool coat buttoned high over the gown with a wide collar, boots wet to the ankle. She stands at the bollard with the wind pulling at her hair.\n\nHer mouth tightens briefly, her chin tips toward her shoulder, and her eyes stay calm and unreadable.\n\nA harbour pier of wet planks with a freighter standing at anchor beyond, a rope end frayed on the bollard within her reach. The background rests plain.\n\nSea light lies flat and wide across the water, while the wet planks carry it in long bands. The highlight rests on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO09",
    title: "블랙 스완 원작 09 · 다과회 드레스 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the parquet floor, the table skirt at her knees carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA pale tea dress with a lace collar and a narrow ribbon at the waist, low shoes to match. She stands behind the table with a cup held level.\n\nHer mouth narrows with doubt and her chin squares to the frame; her eyes rest on the lens.\n\nA long hall set with a tea table and tiers of small cakes under a glass roof, a teaspoon balanced on a saucer rim along her shoulder line. The upper band reads quiet.\n\nDaylight comes down through the glass roof in a clean wash, and the silver tiers answer with small white points. The light catches her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO10",
    title: "블랙 스완 원작 10 · 비 젖은 골목 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the wet brick beneath them, the wet brick at her boots carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA long dark coat drawn close over the gown with the collar up, boots laced high and a plain umbrella. She stands under the eaves with the umbrella tilted back.\n\nHer mouth stays pursed in thought and her chin tips toward her shoulder; her eyes come back to the viewer.\n\nA narrow brick alley where the rain runs off the eaves in strings. A wet newspaper plastered to the wall, behind her heel; the upper frame breathes.\n\nA window above throws a yellow square into the rain. The puddle breaks it into pieces. The brightest edge falls on the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO11",
    title: "블랙 스완 원작 11 · 오페라 가운 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the red carpet, the painted ceiling above carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA deep red gown with a boned bodice and a long train, heeled shoes and long gloves. She stands at the head of the aisle with her train gathered behind her.\n\nHer mouth flickers with amusement and her chin draws toward her throat; her eyes hold steady and clear.\n\nAn opera house with the seats empty and the great curtain half raised. A program left folded on a seat arm, along her shoulder line; the backdrop keeps its distance.\n\nThe house lights burn low and the stage stays dim, while the gilt boxes keep a soft warm edge. The highlight rests on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO12",
    title: "블랙 스완 원작 12 · 야간 열차 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the corridor carpet; the luggage rack above fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA grey travelling suit with a high collar and a short cape over one shoulder, low shoes and a leather case. She stands in the corridor with one hand on the door.\n\nHer mouth settles into a smirk; her chin tilts back a little; her eyes settle into the hush.\n\nA sleeping car of dark wood and brass with the corridor lamps burning low, a folded schedule tucked in the door pocket within her reach. A clean margin sits overhead.\n\nThe corridor lamps burn in a warm row down the car. The window pane keeps the night in a black sheet. The brightest edge falls on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO13",
    title: "블랙 스완 원작 13 · 성당 가운 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the church stone; the broken roof above fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA white gown with a high lace collar and long sleeves, the hem pooling over her shoes. She stands in the shaft of light with her hands folded.\n\nHer mouth opens for a low answer, chin leans into the light, eyes settle low and steady.\n\nA church with the roof half gone and the pews pushed to the walls. A fallen bell lying in the aisle, past her far shoulder. The frame leaves room above.\n\nDaylight drops through the broken roof in one white shaft, and the wet flagstones carry a pale copy. The light catches the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO14",
    title: "블랙 스완 원작 14 · 야시장 옷 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet cobbles, the wet stones at her sandals carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA simple dark dress with a woven shawl over the shoulders, flat sandals and a small purse. She walks the lane with a paper bag held against her hip.\n\nHer mouth holds through the pause, chin angles away, eyes stay calm and unreadable.\n\nA night market lane of hanging bulbs and stacked crates with the stones wet underfoot. A crate lid propped against a post, between her and the sill; the upper band reads quiet.\n\nBare bulbs swing and throw moving shadows, while the wet cobbles carry them in pieces. The highlight rests on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO15",
    title: "블랙 스완 원작 15 · 겨울 외투 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the box top at her hip giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA long fur-collared coat over the gown with a dark scarf and fur-lined boots. She stands by the fountain with her hands in her pockets.\n\nHer mouth opens on a held note while her chin squares to the frame and her eyes settle on the near edge.\n\nA town square under first snow with the fountain frozen and the lamps lit, a newspaper box half buried in the drift behind her heel. A clean margin sits overhead.\n\nThe square lamps spill warm light across the snow. The snow keeps a soft blue in the hollows. The brightest edge falls on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO16",
    title: "블랙 스완 원작 16 · 등불 드레스 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stone street, the stall counter at her hip carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA violet festival dress with a gold sash and a short cape, flat slippers on her feet. She pauses under the lanterns with a closed fan at her hip.\n\nHer mouth lifts at one corner while her chin holds a stubborn tilt and her eyes rest on the foreground.\n\nA festival street with paper lanterns strung overhead and the stalls shuttered for the night. A paper fan dropped on the stones, at her near hip; headroom stays wide.\n\nLantern light comes down warm and uneven, and the lanterns repeat in the puddles. The light catches the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANO17",
    title: "블랙 스완 원작 17 · 서재 옷 · LoRA 0.5",
    category: "블랙 스완",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 28mm lens, framing from the crown of her head to the middle of her thigh; the shelf base at her slippers fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA cream blouse with a ribbon at the throat and a long dark skirt, soft house slippers. She stands at the shelf with one finger on a spine.\n\nHer mouth turns up on its own; her chin turns to one side; her eyes hold the far distance.\n\nA private library with tall shelves and a ladder resting on its rail. An open book left face down on the desk, between her and the sill; the top of the picture stays bare.\n\nThe desk lamp lights the shelves in a warm band, and the book spines shine where the band touches. The light catches the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-BLACKSWANB01",
    title: "블랙 스완 전투 01 · 카드 투척 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the rooftop gravel beneath them, the fence rail at her waist carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nHer violet gown with the sleeves pushed back and the veil bright at her crown, boots braced wide. She flicks her wrist and a fan of cards cuts the air toward the parapet.\n\nHer mouth shapes a word she keeps; her chin stays tucked at her neck; her eyes rest on the lens.\n\nA rooftop parapet with the wind pulling at the fence and the city laid out flat. A torn card stuck under the rail bracket, between her and the sill; the edges stay calm.\n\nCity light rises from below and the sky stays ink dark. The fence wire keeps a cold silver edge. The brightest edge falls on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB02",
    title: "블랙 스완 전투 02 · 기억의 실 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken pavement, the awning edge at her hip carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe gown torn at one hem and the gloves gone. The veil stays fixed at her crown. She opens both hands and silver threads snap taut across the street.\n\nHer mouth holds a wry set; her chin drops toward her collar; her eyes drift a little left.\n\nA street of broken shop fronts with the sign boxes hanging loose. A fallen awning frame across the kerb, past her far shoulder. Headroom stays wide.\n\nOne shop sign still burns green over the ruin, while the wet pavement holds it in pieces. The highlight rests on the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB03",
    title: "블랙 스완 전투 03 · 타란튤라 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both boots with the wet brick beneath them; the grate edge at her hip fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe gown sleeves bound back with cord and the skirt caught at one hip, boots wet through. She lifts one arm and a spider of shadow unfolds across the arch.\n\nHer mouth stays certain and set; her chin presses down; her eyes lift slightly.\n\nA storm drain of wet brick with the water running black at the centre. A rusted grate lifted half out of its frame, between her and the sill; the background rests plain.\n\nA single caged bulb lights the passage in a low yellow, and the black water keeps a thin gold edge. The light catches the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB04",
    title: "블랙 스완 전투 04 · 검은 파도 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel deck, the deck plate at her heels carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe cloak gone and the gown dark with dust. The veil catches the violet glow. She sweeps one hand and a tide of black light rolls out over the deck.\n\nHer mouth lifts into a smile and her chin lifts a touch; her eyes lift slightly.\n\nThe star ferry deck with the rail lights out and the void pressing close, a snapped mooring line whipping at the capstan at her near hip. Headroom stays wide.\n\nThe deck lights dim to a violet shimmer, while the rail glass holds a drifting field of stars. The highlight rests on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB05",
    title: "블랙 스완 전투 05 · 방어 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the black stone floor, the plinth base at her hip carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe gown gathered in one hand and the other lifted, the veil bright against the shelves. She holds a lattice of glowing cards across the aisle and takes the blow.\n\nHer mouth settles into a wry set and her chin is carried high; her eyes stay still and dark.\n\nThe vaulted archive with the shelves lit and the orrery stopped, a card box spilled open on the plinth within her reach. Depth thins behind her.\n\nBlue light flares from the plinth and holds steady, while the polished stone throws it back in a wide ring. The highlight rests on the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB06",
    title: "블랙 스완 전투 06 · 카드 폭풍 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the bare boards at the bottom, with the torn curtain above giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe black gown with the collar open and the gloves back on, the veil pulled low. She raises both arms and a storm of cards whirls out over the seats.\n\nHer mouth stays level and still and her chin eases to centre; her eyes rest on the lens.\n\nThe theatre seats torn out and the stage still standing beyond. A broken music stand on the boards, behind her heel; the upper band reads quiet.\n\nOne work lamp on the floor throws everything upward, while the dusty boards shine in a long stripe. The highlight rests on the veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB07",
    title: "블랙 스완 전투 07 · 전투 종료 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the ash-strewn stone; the ash at her heels fixes the camera height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nThe white gown smoke-stained at the hem and one glove lost. The veil stays pinned. She stands in the aisle with her hands lowered and her breath slow.\n\nHer mouth sets with plain resolve and her chin settles into place; her eyes stay wide and watchful.\n\nThe church after the fight with the bell on its side and ash across the aisle, a snapped candlestick lying in the ash behind her heel. The top third stays open.\n\nThe last light through the roof burns low and gold, while the wet flagstones keep one small gold point. The highlight rests on her veil. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-BLACKSWANB08",
    title: "블랙 스완 전투 08 · 재정비 · LoRA 0.5",
    category: "블랙 스완",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "블랙 스완",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the velvet floor at the bottom, with the chair leg at her heel giving the lens its height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nA fresh gown with the high collar and the veil re-pinned, soft slippers on her feet. She squares the deck with both hands and sets it down.\n\nHer mouth closes slowly; her chin holds a stubborn tilt; her eyes hold the far distance.\n\nA small room of velvet curtains with a round table and the cards laid in a ring, a fresh deck squared on the cloth behind her heel. The edges stay calm.\n\nA single lamp burns above the table in a soft gold, while the lacquer table holds a long warm pool. The highlight rests on the gold thread. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "Fate/Grand Order",
    anime: [
  {
    id: "KA-V105-SCATHACHO03",
    title: "스카사하 원작 03 · 그림자 요새 의상 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the black stone floor beneath them at the bottom, with the hearth kerb at her boots giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nHer purple bodysuit with the black shoulder guard and the silver chain across it, boots to the knee. She stands at the hearth with the spear planted beside her.\n\nHer mouth opens on a quiet breath while her chin tips off the line and her eyes travel aside and back.\n\nA fortress hall of black stone with narrow windows and a long hearth. A spear rack standing by the door, between her and the sill. The far depth falls away.\n\nHearth light reaches across the floor in a low red wash, and the wet stone keeps a warm edge. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO04",
    title: "스카사하 원작 04 · 훈련장 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the packed earth beneath them, the roof eave above carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA close training suit in dark violet with the sleeves cut back and light boots. She sets her feet between the posts with the practice spear low.\n\nHer mouth settles into a smirk; her chin lifts with pride; her eyes drift a little left.\n\nA training yard of packed earth with the posts driven in a row. A wooden practice spear leaning on a post, within her reach. Open air fills the upper frame.\n\nAfternoon light comes over the eave in a long band, and the practice post keeps a dry shine. The light catches her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO05",
    title: "스카사하 원작 05 · 룬 섬 절벽 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the dry grass beneath them at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA long hooded cloak in plum over the bodysuit with the clasp at her throat, boots on the grass. She stands at the cliff edge with the cloak pulled wide.\n\nHer mouth holds a slow curve while her chin holds a stubborn tilt and her eyes settle on the near edge.\n\nA cliff on the rune island with the sea below and standing stones along the edge, a rune stone split down the middle along her shoulder line. A clean margin sits overhead.\n\nThe late sun lies along the water in one band. The wet rock keeps a hot edge. The brightest edge falls on the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO06",
    title: "스카사하 원작 06 · 성벽 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both boots with the walk stone beneath them at the bottom, with the tower above giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe bodysuit under a short black cuirass with the silver chain across the shoulder guard, boots laced high. She stands at the parapet with one hand on the stone.\n\nHer mouth softens on the exhale; her chin comes up level; her eyes rest on the foreground.\n\nA fortress wall walk with the parapet at the shoulder and the valley far below. A broken shield leaning on the parapet, within her reach; the background rests plain.\n\nCold wind carries a grey light along the wall, and the wet stone holds a pale band. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO07",
    title: "스카사하 원작 07 · 홀 예복 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both boots with the hall floor beneath them; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA formal gown in wine red with a silver girdle and a short fur mantle, heeled boots. She stands at the head of the table with one hand on the chair back.\n\nHer mouth holds a wry set, chin comes up level, eyes rest on the foreground.\n\nA great hall with a long table and banners hanging from the beams, a cup left at the head setting between her and the sill. The edges stay calm.\n\nTorchlight throws a warm field across the boards, while the tabletop keeps a long amber line. The highlight rests on her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO08",
    title: "스카사하 원작 08 · 무기고 · LoRA 0.5",
    category: "스카사하",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the rack base at her boots carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nHer bodysuit with the shoulder guard on and the gauntlets laced, the silver chain bright. She sets a fresh spear head on the bench and turns it to the light.\n\nHer mouth closes slowly while her chin angles away and her eyes stay fixed and quiet.\n\nAn armoury of racks and oiled steel with a bench under the high window, a spear head laid out on the bench at the frame edge. The distance stays pale and wide.\n\nThe high window drops a cold white shaft on the bench, and the oiled steel gives it back in lines. The light catches the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO09",
    title: "스카사하 원작 09 · 바닷가 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wet sand; the rock at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA dark one-piece swimsuit under a plum wrap tied at the waist, flat sandals and the chain still at her shoulder. She stands at the waterline with one hand on the wrap.\n\nHer mouth sets with plain resolve, chin is drawn back, eyes lift slightly.\n\nA grey beach where the surf comes in long and flat, a torn fishing net caught on a rock within her reach. A clean margin sits overhead.\n\nGrey light lies flat across the whole water, and the wet sand holds the sky in a dull sheet. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO10",
    title: "스카사하 원작 10 · 숲 사냥 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the mossy ground beneath them at the bottom, with the canopy above giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA hunter coat in dark leather over the bodysuit with the hood down, boots soft on the moss. She crouches by the snare with one hand on the line.\n\nHer mouth holds through the pause and her chin settles a shade lower; her eyes hold the far distance.\n\nA deep forest of tall trunks with the light coming down in shafts. A snare line strung between two trunks, along her shoulder line; headroom stays wide.\n\nGreen light comes down through the canopy in pieces. The wet moss keeps a soft glow. The brightest edge falls on her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO11",
    title: "스카사하 원작 11 · 제단 예복 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the altar stone; the altar edge at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA long ritual robe in dark plum with the sleeves wide and a silver chain at the waist, bare feet on the stone. She stands before the altar with both hands raised.\n\nHer mouth rises into a challenge and her chin tips toward her shoulder; her eyes settle into the hush.\n\nA stone altar under the open sky with runes cut into the slab. A bowl of ash on the altar step, behind her heel; open air fills the upper frame.\n\nA cold light gathers over the slab and steadies, while the wet stone holds a pale ring. The highlight rests on the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO12",
    title: "스카사하 원작 12 · 서재 · LoRA 0.5",
    category: "스카사하",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the shelf top above carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA cream blouse with the collar high and a dark skirt, low boots on the boards. She stands at the shelf with one finger on a spine.\n\nHer mouth purses slightly, chin rests low and easy, eyes stay level and cool.\n\nA study of tall shelves with a ladder on a rail and a lamp burning at the desk. An open book left face down on the desk, behind her heel; the upper band reads quiet.\n\nThe desk lamp lights the shelves in a warm band. The book spines shine where the band touches. The brightest edge falls on the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO13",
    title: "스카사하 원작 13 · 다실 · LoRA 0.5",
    category: "스카사하",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the table lip at her waist carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA plain dark robe with the sash tied at the front and the sleeves long, seated on the mat. She kneels at the table with both hands around the cup.\n\nHer mouth holds a patient line, chin falls as she breathes out, eyes drift a little left.\n\nA quiet tea room with a low table and a screen of dark wood, a cup left steaming on the tray along her shoulder line. The frame leaves room above.\n\nA lamp behind the screen lights the room in a soft gold, and the lacquer tray holds a small gold pool. The light catches her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO14",
    title: "스카사하 원작 14 · 눈 산 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA heavy fur coat in dark plum over the bodysuit with the hood up, fur-lined boots. She stands at the cairn with her back to the wind.\n\nHer mouth settles into a wry set and her chin rises on the inhale; her eyes hold steady and clear.\n\nA mountain shoulder under snow with the ridge running out into cloud. A cairn half buried in the drift, past her far shoulder; open air fills the upper frame.\n\nGrey light comes off the cloud and lies flat, and the snow keeps a soft blue in the hollows. The light catches the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO15",
    title: "스카사하 원작 15 · 항구 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the wet planks beneath them, the crane arm above carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA long travelling coat in wine-dark wool over the bodysuit, the collar high, boots wet at the ankle. She stands at the bollard with the wind pulling at her hair.\n\nHer mouth lifts into a smile and her chin is drawn back; her eyes stay calm and unreadable.\n\nA harbour pier of wet planks with a freighter standing at anchor beyond. A rope end frayed on the bollard, between her and the sill; the air clears overhead.\n\nSea light lies flat and wide across the water, and the wet planks carry it in long bands. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO16",
    title: "스카사하 원작 16 · 성문 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the road stone beneath them at the bottom, with the road at her boots giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe bodysuit under the cuirass with the long cloak hanging from the shoulders, boots laced. She stands in the gate with her back to the mist.\n\nHer mouth flickers with amusement while her chin leans into the light and her eyes stay open and wide.\n\nA fortress gate at first light with the road running out into mist, a broken cart wheel leaning on the gate between her and the sill. The backdrop reads soft and plain.\n\nThe first grey light comes up the road in a band, while the mist holds it flat and still. The highlight rests on her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO17",
    title: "스카사하 원작 17 · 마구간 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 28mm lens, framing from the crown of her head to both boots with the straw beneath them; the loft edge above fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA rough work shirt with the sleeves rolled and dark trousers, boots on the straw. She sets a saddle on the stall rail with both hands.\n\nHer mouth stays gently shut while her chin drops toward her collar and her eyes stay calm and unreadable.\n\nA stable of dark timber with stalls down one side and hay stacked at the end. A saddle left over the stall rail, at her near hip; open air fills the upper frame.\n\nOne lantern hangs at the stall post and burns low, and the polished leather keeps a warm sheen. The light catches the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHO18",
    title: "스카사하 원작 18 · 아침 방 · LoRA 0.5",
    category: "스카사하",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the sill at her hip carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA loose linen shirt with the collar open over the bodysuit, bare feet on the boards. She sits on the bed edge with one knee drawn up.\n\nHer mouth stays certain and set, chin is carried high, eyes fix a point beyond.\n\nA stone bedchamber with the shutter open and the morning coming in. A comb left on the sill, at the frame edge. A clean margin sits overhead.\n\nMorning light lies across the boards in a long band, and the shutter edge keeps a bright line. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-SCATHACHB01",
    title: "스카사하 전투 01 · 게이 볼그 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry grass at the bottom, with the grass at her boots giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe cloak gone and the bodysuit dark with dust, the red spear low at her side. She draws back and hurls the spear out over the water in a red arc.\n\nHer mouth shapes a word she keeps and her chin holds a stubborn tilt; her eyes rest quietly ahead.\n\nThe cliff edge with the standing stones and the sea breaking far below. A rune stone split down the middle, behind her heel. The distance stays pale and wide.\n\nThe red spear draws a line of light through the grey air, and the wet rock holds the glow. The light catches her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB02",
    title: "스카사하 전투 02 · 룬 마법 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the bare rock beneath them, the night sky above carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe fitted bodysuit with the gauntlets laced and the chain bright, boots set in the circle. She traces a rune in the air and the circle answers in violet fire.\n\nHer mouth lifts at one corner while her chin lifts with pride and her eyes stay open and wide.\n\nThe rune circle on the island with the stones standing in a ring. A chalk rune half rubbed out on the stone, along her shoulder line; the upper band reads quiet.\n\nViolet light climbs the standing stones one by one, and the wet stone keeps a cold ring. The light catches the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB03",
    title: "스카사하 전투 03 · 그림자 창 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the mossy ground at the bottom, with the moss at her boots giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe hunter coat torn at one shoulder and the hood back, the spear held flat. She steps out of a fold of shadow and the spear comes through it.\n\nHer mouth keeps a thoughtful stillness, chin rests low and easy, eyes keep their own counsel.\n\nThe deep forest with the light gone and the trunks closing in, a snare line snapped in two past her far shoulder. The edges stay calm.\n\nA cold glow drifts between the trunks, while the wet moss takes it in patches. The highlight rests on the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB04",
    title: "스카사하 전투 04 · 창 돌격 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the walk stone, the broken parapet at her hip carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe cuirass buckled at one strap and the cloak torn, the spear couched under her arm. She runs the wall and drives the spear through the broken parapet.\n\nHer mouth keeps a dry smile while her chin comes up level and her eyes come back to the viewer.\n\nThe wall walk with the parapet broken in one place and the valley below. A snapped banner pole jammed in the breach, a pace to her right; the upper band reads quiet.\n\nCold wind drags a grey light along the wall, while the wet walk carries a thin grey sheet. The highlight rests on her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB05",
    title: "스카사하 전투 05 · 방어 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the hall floor; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe gown gathered in one hand with the chain wound round her forearm, the other hand raised. She holds a rune ward across the hall and takes the blow on it.\n\nHer mouth stays parted and still and her chin angles away; her eyes travel aside and back.\n\nThe great hall with the table pushed back and the banners swinging. A toppled cup rolling on the boards, past her far shoulder; the top of the picture stays bare.\n\nTorchlight gutters and the shadows swing with it, and the tabletop keeps a moving amber line. The light catches the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB06",
    title: "스카사하 전투 06 · 일격 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the altar stone; the altar edge at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe ritual robe torn at the hem and the silver chain still bright, the spear in her hands. She drives the spear down and the runes flare across the stone.\n\nHer mouth loosens by degrees and her chin rests low and easy; her eyes stay fixed and quiet.\n\nThe altar under the open sky with the runes lit and the slab cracked, a bowl of ash spilled on the step along her shoulder line. The backdrop keeps its distance.\n\nViolet light gathers over the slab and burns white, and the wet stone holds a bright ring. The light catches the chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB07",
    title: "스카사하 전투 07 · 전투 종료 · LoRA 0.5",
    category: "스카사하",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nThe bodysuit smoke-stained and the shoulder guard cracked, the chain still bright. She stands among the broken stones with the spear lowered.\n\nHer mouth narrows with doubt and her chin is carried high; her eyes follow a slow arc.\n\nThe cliff after the fight with the standing stones cracked and dust in the air. A snapped spear shaft lying in the dust, at the frame edge. The frame leaves room above.\n\nThe last light burns low through the dust, while the wet rock keeps a dull red point. The highlight rests on her chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-SCATHACHB08",
    title: "스카사하 전투 08 · 재정비 · LoRA 0.5",
    category: "스카사하",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스카사하",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 35mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the bench edge at her waist giving the lens its height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nA fresh bodysuit with the shoulder guard re-strapped and the gauntlets clean, boots oiled. She runs the cloth down the new spear head and sets it on the rack.\n\nHer mouth turns up on its own, chin falls as she breathes out, eyes rest quietly ahead.\n\nThe armoury with a fresh spear on the rack and the bench cleared. An oiled cloth folded by the blade, at the frame edge; the backdrop reads soft and plain.\n\nThe tall window lays a pale band across the bench, while the polished steel answers in thin bars. The highlight rests on the shoulder guard. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "원신",
    anime: [
  {
    id: "KA-V105-ARLECCHINOO02",
    title: "아를레키노 원작 02 · 하스 의상 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both boots with the parquet floor beneath them, the mantel shelf at her waist carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nHer black tailored coat with crimson lining and a high collar over a white shirt, boots laced to the calf. She stands before the mantel with one gloved hand on the shelf.\n\nHer mouth stays level and still while her chin drops toward her collar and her eyes flick to the side.\n\nA drawing room of dark panelling with a marble mantel and a fire burning low. A silver tray left on the sideboard, a pace to her right. The backdrop reads soft and plain.\n\nFirelight reaches across the parquet in a low amber wash, while the marble mantel keeps a warm sheen. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO03",
    title: "아를레키노 원작 03 · 저택 예복 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, an 85mm lens, framing from the top of her hair to both shoes and a strip of the polished floor; the chandelier above fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA black evening coat with a crimson waistcoat beneath and a white cravat, heeled shoes. She stands at the head of the table with one hand on the chair back.\n\nHer mouth holds a patient line while her chin presses down and her eyes fix a point beyond.\n\nA banquet hall with a long table and the chandelier lit above it, a wine glass left at the head setting past her far shoulder. The frame leaves room above.\n\nChandelier light falls in a wide warm field, and the tabletop keeps a long bright streak. The light catches her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO04",
    title: "아를레키노 원작 04 · 정원 옷 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the raked gravel beneath them, the rose arbour above carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA dark garden dress with a fitted bodice and long sleeves, boots on the gravel. She stands by the rose bed with the shears held at her side.\n\nHer mouth eases into a yes and her chin is drawn back; her eyes settle on the near edge.\n\nA walled rose garden with the beds gone dark and the paths raked clean. A pair of shears left on the stone bench, along her shoulder line. The top of the picture stays bare.\n\nLate light comes over the wall in a warm band, while the wet gravel keeps a dull red glow. The highlight rests on the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO05",
    title: "아를레키노 원작 05 · 서재 옷 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the desk edge at her hip giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA white shirt with the sleeves rolled and a black waistcoat, dark trousers and house shoes. She stands at the desk with a ledger open under one hand.\n\nHer mouth holds a slow curve, chin squares to the frame, eyes hold the far distance.\n\nA study of tall bookcases with a ladder hooked on the rail and a fire in the grate. A ledger open with a pen across it, along her shoulder line; the far depth falls away.\n\nThe fire throws a low light across the rug, while the desk varnish keeps a narrow shine. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO06",
    title: "아를레키노 원작 06 · 부두 외투 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the wet stone beneath them, the quay stone at her boots carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA long black coat with the collar turned up over the coat, leather boots and a travel case. She walks the quay with the case in one hand.\n\nHer mouth warms into a grin; her chin rests low and easy; her eyes follow a slow arc.\n\nA harbour quay of pale stone with a steamer huffing at the far pier, a rope coil left at the bollard behind her heel. The top third stays open.\n\nHarbour light comes off the water in a wide sheet. The wet stone carries it up to her feet. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO07",
    title: "아를레키노 원작 07 · 오페라 예복 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the marble floor, the stair tread at her heel carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA black opera coat with a crimson sash, one long glove on her right hand and heeled shoes. She pauses on the stair with one glove on the rail.\n\nHer mouth opens on a held note; her chin lifts with pride; her eyes come back to the viewer.\n\nA grand foyer with marble stairs and the house doors standing open, a program left on the stair rail past her far shoulder. A clean margin sits overhead.\n\nThe chandelier floods the foyer in a clean gold. The marble keeps the whole chandelier in one sheet. The brightest edge falls on the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO08",
    title: "아를레키노 원작 08 · 재단 사무실 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the desk edge at her waist giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA black suit with a crimson cravat and a watch chain, the coat buttoned to the collar. She stands behind the desk with a pen held still over the page.\n\nHer mouth shapes a word she keeps; her chin angles away; her eyes rest on the foreground.\n\nAn office of dark walls with a wide desk and a wall of ledgers behind it. A signed page lying half out of its folder, between her and the sill. The edges stay calm.\n\nA green desk lamp throws a tight circle on the blotter. The brass lamp answers with a warm ring. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO09",
    title: "아를레키노 원작 09 · 온실 옷 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the wet tile beneath them at the bottom, with the bench edge at her hip giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA dark dress with a high neck and a thin crimson cord at the waist, boots on the wet tile. She stands among the planters with one glove touching a leaf.\n\nHer mouth opens for a low answer, chin stays level with the frame, eyes stay wide and watchful.\n\nA glasshouse of dark iron ribs with the plants grown tall and the panes fogged. A watering can left on the tile, along her shoulder line; the upper band reads quiet.\n\nGrey daylight comes through the fogged glass and flattens, while the wet tile holds a pale even sheen. The highlight rests on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO10",
    title: "아를레키노 원작 10 · 비 오는 거리 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at both boots with the wet stone beneath them, the lamp post at her shoulder carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA dark travelling cloak buttoned to the throat over the coat, boots dark with rain. She stands under the lamp with the cloak drawn close.\n\nHer mouth sets with plain resolve, her chin stays level with the frame, and her eyes stay open and wide.\n\nA street of pale stone with the rain coming down straight and the lamps lit early. A folded paper left under the lamp post, a pace to her right. The air clears overhead.\n\nThe street lamps burn through the rain in soft rings, and the wet stone returns them one by one. The light catches the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO11",
    title: "아를레키노 원작 11 · 호수 정자 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wooden deck; the rail at her hip fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA pale summer coat with wide sleeves over a dark dress, flat slippers on the boards. She stands at the rail with the fan held closed.\n\nHer mouth tightens over her teeth, chin drops toward her collar, eyes stay wide and watchful.\n\nA wooden pavilion on the lake with the water flat and the far shore in mist. A folded fan left on the rail, past her far shoulder. The distance stays pale and wide.\n\nLake light comes up flat and grey. The still water keeps a pale whole sky. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO12",
    title: "아를레키노 원작 12 · 지하실 옷 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 28mm lens, framing from the top of her hair to the middle of her thigh; the arch above fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA pale shirt with the sleeves pushed to the elbow and a black vest, braces at her shoulders and house shoes. She stands between the racks with one glove resting on a bottle.\n\nHer mouth closes slowly and her chin turns half aside; her eyes fix a point beyond.\n\nA cellar of stone arches with wine racks along both walls. A candle stub on a barrel head, behind her heel. The upper frame breathes.\n\nOne lamp on the barrel throws a small warm field, while the dusty bottles keep thin points of it. The highlight rests on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO13",
    title: "아를레키노 원작 13 · 기차역 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both boots with the platform stone beneath them; the platform edge at her boots fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA grey travelling coat with a crimson scarf and a leather case, boots to the ankle. She waits by the carriage door with the case at her feet.\n\nHer mouth purses slightly while her chin sits with ease and her eyes hold a level line.\n\nA station platform under a glass roof with the train waiting at the edge. A ticket stub on the platform edge, within her reach; the upper frame breathes.\n\nDaylight comes down through the glass in a long clean fall, while the train windows hold a grey sheet of it. The highlight rests on the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO14",
    title: "아를레키노 원작 14 · 성당 예복 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the church stone at the bottom, with the pew end at her knee giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA formal black coat with a high collar and a crimson sash, heeled shoes and one long glove on her right hand. She stands in the shaft of light with her hands at her sides.\n\nHer mouth closes against the cold, her chin presses down, and her eyes drift a little left.\n\nA church with the roof half gone and the pews pushed to the walls. A fallen bell lying in the aisle, at her near hip. The background rests plain.\n\nDaylight drops through the broken roof in one white shaft, while the wet flagstones carry a pale copy. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO15",
    title: "아를레키노 원작 15 · 아침 거실 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the rug at her feet carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA loose white shirt with the collar open and dark trousers, braces hanging at her hips. She stands at the table with a cup held in one hand.\n\nHer mouth settles into a wry set while her chin leans into the light and her eyes travel aside and back.\n\nA morning room with the curtains open and a tray set on the low table. A folded newspaper on the couch arm, at the frame edge. Depth thins behind her.\n\nMorning light comes in across the rug in a long band. The teapot keeps a small white point. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO16",
    title: "아를레키노 원작 16 · 겨울 광장 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the lamp glow above giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA heavy black coat with a fur collar and crimson lining, one glove and fur-lined boots. She stands by the fountain with her hands in her pockets.\n\nHer mouth holds through the pause and her chin swings to the left; her eyes fix a point beyond.\n\nA town square under first snow with the fountain frozen and the lamps lit, a newspaper box half buried in the drift a pace to her right. The background rests plain.\n\nThe square lamps spill warm light across the snow, while the snow keeps a soft blue in the hollows. The highlight rests on the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOO17",
    title: "아를레키노 원작 17 · 다락 옷 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the skylight above fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA plain shirt with the cuffs turned back and a dark vest, trousers and soft shoes. She kneels on the boards over the open case.\n\nHer mouth flickers with amusement, chin holds a stubborn tilt, eyes hold a level line.\n\nAn attic of sloped beams with crates stacked and a skylight grey with dust. A case of old letters open on a crate, at the frame edge. The backdrop keeps its distance.\n\nGrey light comes through the dusty skylight, and the dust hangs in it as a pale sheet. The light catches the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-ARLECCHINOB01",
    title: "아를레키노 전투 01 · 낫 참격 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the flagstones beneath them at the bottom, with the step edge at her hip giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nHer black coat with the sleeves pushed back and the crimson glove bright, boots planted wide. She sweeps the crimson scythe in a wide arc and the flagstones split along the line.\n\nHer mouth falls open in surprise; her chin rises on the inhale; her eyes stay still and dark.\n\nA courtyard of pale flagstones with the door standing open behind. A snapped chain lying across the step, past her far shoulder; the upper frame breathes.\n\nLow sun rakes across the courtyard from one side. The wet flagstones keep a red edge. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB02",
    title: "아를레키노 전투 02 · 붉은 실 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the stone corridor; the banner edge at her hip fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe coat open and the waistcoat dark with dust, the crimson glove bright at her wrist. She closes one fist and red threads snap tight between the columns.\n\nHer mouth holds firm and closed, chin is carried high, eyes turn away and return.\n\nA covered corridor of stone columns with the light falling between them, a torn banner caught on a column base a pace to her right. Headroom stays wide.\n\nLight falls between the columns in hard bars, and the polished stone takes each bar whole. The light catches the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB03",
    title: "아를레키노 전투 03 · 그림자 이동 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the antenna above giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe long coat streaming and the collar up, the crimson glove raised. She steps out of a fold of shadow and the scythe comes down behind her.\n\nHer mouth lifts into a smile, her chin stays very still, and her eyes settle into the hush.\n\nA rooftop parapet with the city below and the antenna throwing a long shadow. A loose tile rocking on the parapet, at the frame edge. The distance stays pale and wide.\n\nCity light rises from below in an orange wash, while the antenna wire keeps one white glint. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB04",
    title: "아를레키노 전투 04 · 혈염 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe coat torn at one shoulder and the shirt grey with dust, the glove still red. She draws a line in the air and crimson flame runs along it.\n\nHer mouth stays gently shut; her chin stays very still; her eyes flick to the side.\n\nA plaza with the fountain dry and the paving split across. A broken slab turned on its edge, at the frame edge; headroom stays wide.\n\nFire behind the ruin lights the dust orange, and the wet stone keeps small red points. The light catches her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB05",
    title: "아를레키노 전투 05 · 방어 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the ash-strewn stone; the pew end at her hip fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe coat wrapped round one arm and the collar high, the crimson glove spread. She holds a red lattice across the aisle and takes the blow.\n\nHer mouth stays parted and easy, chin angles away, eyes follow a slow arc.\n\nThe church aisle with the roof open and the bell on its side. A snapped candlestick in the ash, behind her heel. The edges stay calm.\n\nThe shaft of daylight holds steady through the roof, and the wet stone carries a thin white line. The light catches the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB06",
    title: "아를레키노 전투 06 · 일격 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the dry grass; the open sky above fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe coat gone and the shirt dark with dust. The glove stays bright against the sky. She brings the scythe down in one line and the cliff face shears away.\n\nHer mouth keeps a thoughtful stillness while her chin turns to one side and her eyes stay calm and unreadable.\n\nA cliff edge with the sea far below and the wind pulling at the grass. A broken post at the cliff lip, at the frame edge. The top third stays open.\n\nThe late sun lies along the water in one band, while the wet rock keeps a hot edge. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB07",
    title: "아를레키노 전투 07 · 전투 종료 · LoRA 0.5",
    category: "아를레키노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken stone; the dust at her boots fixes the camera height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nThe coat smoke-stained and one sleeve torn, the crimson glove dark with ash. She stands among the broken stones with the scythe lowered.\n\nHer mouth narrows with doubt; her chin settles into place; her eyes rest in the shade.\n\nThe courtyard after the fight with the flagstones cracked and dust in the air, a broken blade lying in the dust at her near hip. Headroom stays wide.\n\nThe last light burns low through the dust, and the wet stone holds a dull red point. The light catches her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-ARLECCHINOB08",
    title: "아를레키노 전투 08 · 재정비 · LoRA 0.5",
    category: "아를레키노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아를레키노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the sideboard at her waist giving the lens its height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nA fresh coat with the collar high and a clean white shirt, the crimson glove drawn on. She draws the new glove tight at the wrist and flexes her fingers.\n\nHer mouth relaxes at the corners; her chin is held with care; her eyes hold steady and clear.\n\nThe drawing room with the fire rebuilt and the tray set on the sideboard. A fresh glove laid out on a cloth, at her near hip. The upper frame breathes.\n\nThe fire throws a low amber wash across the room, while the silver tray keeps a warm ring. The highlight rests on the crimson cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "명조: 워더링 웨이브",
    anime: [
  {
    id: "KA-V105-CHANGLIO03",
    title: "장리 원작 03 · 원작 의상 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the temple stone; the censer base at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nHer red and black gown with phoenix embroidery and wide sleeves, a gold belt and heeled shoes. She stands before the censer with one sleeve lifted.\n\nHer mouth stays gently shut, chin stays very still, eyes come back to the viewer.\n\nA firelit temple hall of dark timber with a phoenix carved over the door, a bronze censer smoking on its stand along her shoulder line. The top third stays open.\n\nBrazier light climbs the carved timber in a warm wash. The polished floor holds a long flame. The brightest edge falls on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO04",
    title: "장리 원작 04 · 등불 시장 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the stone street; the stall counter at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown with a dark shawl over the shoulders and a thin gold comb in her hair, heeled shoes. She pauses under the lanterns with a closed fan at her hip.\n\nHer mouth keeps a steady calm, chin angles away, eyes rest on the foreground.\n\nA market street with paper lanterns strung overhead and the stalls lit for the evening. A paper fan dropped on the stones, at the frame edge. The backdrop keeps its distance.\n\nLantern light comes down warm and uneven. The lanterns repeat in the puddles. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO05",
    title: "장리 원작 05 · 절벽 정자 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wooden deck; the rail at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown with the sleeves bound back by a red cord and the skirt caught at one hip, heeled shoes. She stands at the rail with the wind pulling at her hair.\n\nHer mouth holds a patient line; her chin rises on the inhale; her eyes follow a slow arc.\n\nA pavilion on the cliff with the sea far below and the wind pulling at the beams, a tea set left on the rail at her near hip. The background rests plain.\n\nThe late sun lies along the water in one band, while the wet rail keeps a hot edge. The highlight rests on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO06",
    title: "장리 원작 06 · 서재 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the desk edge at her waist carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA pale blouse with a red cord at the collar and a long dark skirt, soft house slippers. She stands at the desk with one finger tracing a line of the scroll.\n\nHer mouth tightens briefly; her chin presses down; her eyes narrow a fraction.\n\nA study of dark shelves with a low desk and a scroll stand open, a brush resting across the ink stone along her shoulder line. The upper frame breathes.\n\nThe desk lamp throws a warm circle over the scroll, while the lacquer stand gives a narrow shine. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO07",
    title: "장리 원작 07 · 다실 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the cushion at her knee carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA light hanfu in crimson with a narrow gold sash, the sleeves long and the collar crossed. She kneels at the table with both hands around the cup.\n\nHer mouth opens on a quiet breath while her chin rises on the inhale and her eyes come back to the viewer.\n\nA tea room with tatami and a screen of dark wood behind the alcove. A cup left steaming on the tray, at her near hip; a clean margin sits overhead.\n\nA lamp behind the screen lights the room in a soft gold, while the lacquer tray holds a small gold pool. The highlight rests on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO08",
    title: "장리 원작 08 · 배 갑판 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the wet deck beneath them, the sail yard above carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA travelling coat in deep red over the gown with the hood back, boots on the wet boards. She stands at the bow with one hand on the mast.\n\nHer mouth stays pursed in thought; her chin rests low and easy; her eyes stay wide and watchful.\n\nA river boat deck of dark boards with the far bank going soft in haze. A coiled rope by the mast, behind her heel. The backdrop reads soft and plain.\n\nRiver light comes flat and wide off the water, while the wet boards carry a long pale band. The highlight rests on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO09",
    title: "장리 원작 09 · 바닷가 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the rock at her hip giving the lens its height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA sleeveless summer gown in deep red with a gold sash, flat sandals and a shell comb in her hair. She stands at the waterline with her hem gathered in one hand.\n\nHer mouth holds a wry set; her chin sits with ease; her eyes lower beneath the lashes.\n\nA black sand shore under a red sky with the surf breaking long and flat, a shell the size of her palm on the sand between her and the sill. The upper band reads quiet.\n\nThe setting sun lights the whole shore red, and the wet sand returns it as a dark mirror. The light catches the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO10",
    title: "장리 원작 10 · 사막 유적 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the drifted sand; the arch base at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA light travelling gown in pale red with the sleeves rolled and a wide hat at her back, flat sandals. She stands on a dune ridge with one hand shading her eyes.\n\nHer mouth turns down at the edge and her chin falls as she breathes out; her eyes fix a point beyond.\n\nA ruin of broken arches with the sand drifted against the stone, a cracked plate half buried in the sand past her far shoulder. The edges stay calm.\n\nHard sun cuts the arch into sharp halves. The sand throws light up under her chin. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO11",
    title: "장리 원작 11 · 온천 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the rock edge at her feet giving the lens its height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA plain robe in deep red tied at the waist with the sleeves pushed back, bare feet on the wet rock. She sits on the rock with her feet in the spring.\n\nHer mouth draws back from a laugh; her chin is carried high; her eyes travel aside and back.\n\nA hot spring pool of dark stone with steam rising into the pines. A wooden bucket floating by the rock, past her far shoulder. The top third stays open.\n\nA lantern at the path bends the steam gold. The still water holds the lantern as a coin. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO12",
    title: "장리 원작 12 · 광장 예복 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paving stones, the fountain rim at her hip carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA formal red gown with a gold collar and a long train, heeled shoes. She stands by the fountain with her train gathered behind her.\n\nHer mouth lifts at one corner while her chin turns to one side and her eyes settle on the near edge.\n\nA city square with the fountain running and the paving warm from the day. A paper lantern left on the fountain rim, at her near hip; the air clears overhead.\n\nThe last daylight sits low and gold on the paving, while the wet stone keeps a long amber band. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO13",
    title: "장리 원작 13 · 성문 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, an 85mm lens, framing from the crown of her head to both boots with the road stone beneath them; the road at her boots fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA long travelling cloak in wine red clasped at the throat over the gown, boots laced to the calf. She stands in the gate with her back to the mist.\n\nHer mouth sets with plain resolve; her chin tips off the line; her eyes travel slowly aside.\n\nA city gate at first light with the road running out into mist, a broken cart wheel leaning on the gate at the frame edge. The top third stays open.\n\nThe first grey light comes up the road in a band. The mist holds it flat and still. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO14",
    title: "장리 원작 14 · 겨울 정원 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, an 85mm lens, framing from the top of her hair to both boots with the packed snow beneath them; the snow at her boots fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA fur-collared coat in dark red over the gown with a gold pin at the throat, fur-lined boots. She stands at the pond edge with one hand on the lantern.\n\nHer mouth softens on the exhale; her chin stays level with the frame; her eyes stay wide and watchful.\n\nA garden under snow with the stone lantern capped and the pond frozen over. A bare branch caught on the lantern, at her near hip; open air fills the upper frame.\n\nGrey winter light comes over the wall and lies flat, and the ice keeps a pale even sheet. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO15",
    title: "장리 원작 15 · 무대 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the stage boards; the curtain weight at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA stage gown in crimson with gold phoenix embroidery and a long train, heeled shoes. She takes the centre of the stage with one arm raised.\n\nHer mouth loosens by degrees, chin keeps a straight line, eyes hold steady and clear.\n\nA hall with a low stage and the curtain half raised, a fan left open on the boards past her far shoulder. The upper band reads quiet.\n\nA row of work lights throws a hard white field on the stage, while the dusty boards shine in a long stripe. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO16",
    title: "장리 원작 16 · 시장 골목 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet cobbles; the crate top at her hip fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA simple red dress with a woven shawl over the shoulders, flat sandals and a small purse. She walks the lane with a paper bag in one hand.\n\nHer mouth stays certain and set and her chin tips toward her shoulder; her eyes soften at the corners.\n\nA market lane of hanging bulbs and stacked crates with the stones wet underfoot. A crate lid propped against a post, a pace to her right. The top third stays open.\n\nBare bulbs swing and throw moving shadows, and the wet cobbles carry them in pieces. The light catches her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO17",
    title: "장리 원작 17 · 다락 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, an 85mm lens, framing from the crown of her head to the middle of her thigh; the skylight above fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA loose robe in deep red worn over a pale inner layer, bare feet on the boards. She sits on a crate with the letters open on her knee.\n\nHer mouth stays parted and still and her chin presses down; her eyes settle into the hush.\n\nAn attic of sloped beams with crates stacked and a skylight grey with dust, a case of old letters open on a crate along her shoulder line. Headroom stays wide.\n\nGrey light comes through the dusty skylight, and the dust hangs in it as a pale sheet. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIO18",
    title: "장리 원작 18 · 아침 방 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to a point just above her knees; the mat at her knee fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA light inner robe in crimson with the sash loose and her hair down over one shoulder. She sits sideways on the mat with one arm on the table.\n\nHer mouth closes slowly, her chin stays level with the frame, and her eyes rest on the lens.\n\nAn inner room with a low bed and the shoji open to a small garden. A tray of sweets left untouched, at her near hip; the edges stay calm.\n\nThe garden light comes in green through the paper, and the lacquer tray holds a green pool. The light catches the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V105-CHANGLIB01",
    title: "장리 전투 01 · 염무 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the temple stone at the bottom, with the flagstone at her heels giving the lens its height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nHer red gown with the sleeves bound back and the gold belt cinched, heeled shoes planted. She sweeps the straight sword in a burning arc and the courtyard fills with light.\n\nHer mouth tightens over her teeth, chin tilts back a little, eyes travel slowly aside.\n\nThe temple courtyard with the censer burning and the carved door behind. A snapped chain lying on the flagstones, a pace to her right. The backdrop reads soft and plain.\n\nBrazier light throws a long warm field across the yard, while the wet stone keeps a red edge. The highlight rests on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB02",
    title: "장리 전투 02 · 불새 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dry grass, the post at her hip carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe cloak gone and the gown sleeves streaming, the sword held out to the side. She lifts the blade and a bird of flame rises out of it over the water.\n\nHer mouth rises into a challenge, chin falls as she breathes out, eyes drift a little left.\n\nThe cliff edge above the water with the grass bent flat and the drop sheer below. A broken post at the cliff lip, along her shoulder line; headroom stays wide.\n\nThe last light runs along the water in a single band. The wet rock keeps a hot edge. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB03",
    title: "장리 전투 03 · 검무 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the broken paving; the empty air above fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown torn at one hem and the gold belt bright, the sword low in her hand. She turns through the sword form and the paving cracks in a ring.\n\nHer mouth keeps a dry smile and her chin keeps a straight line; her eyes rest on the lens.\n\nThe square with the fountain dry and the paving split across. A cracked slab turned on its edge, along her shoulder line. The backdrop keeps its distance.\n\nFire behind the ruin lights the dust orange, and the wet stone keeps small red points. The light catches the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB04",
    title: "장리 전투 04 · 화염 참격 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 35mm lens, framing from the top of her hair to both boots with the packed sand beneath them; the sand at her boots fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown skirt caught at her hip and the sleeves bound back, boots on the sand. She brings the blade down and a wall of flame runs out along the sand.\n\nHer mouth holds through the pause and her chin presses down; her eyes rest in the shade.\n\nThe ruin with the sand drifted against the broken arches. A split shield lying on its face, past her far shoulder. The backdrop reads soft and plain.\n\nThe sun burns straight down and the sand throws it up. The stone keeps a white hot line. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB05",
    title: "장리 전투 05 · 방어 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the shrine boards, the beam above carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown gathered in one hand and the sword raised flat before her. She holds a burning ward across the corridor and takes the blow.\n\nHer mouth stays level and still, her chin is drawn back, and her eyes lift slightly.\n\nA covered corridor of dark timber with the paper doors shut. A fallen lantern still burning on its side, between her and the sill. Open air fills the upper frame.\n\nThe fallen lantern throws a low orange along the corridor, while the polished boards carry it long. The highlight rests on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB06",
    title: "장리 전투 06 · 일격 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the road stone at the bottom, with the gate base at her hip giving the lens its height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe travelling cloak scorched at one hem and the gown sleeves torn, the sword bright. She drives the blade forward and the flame runs the length of the gate.\n\nHer mouth opens for a low answer, chin sits with ease, eyes drift downward.\n\nThe city gate with the road running out into mist and the doors standing open. A split barrel lying against the gatepost, between her and the sill. Headroom stays wide.\n\nMorning light climbs the road out of the mist in a pale wash, while the mist keeps the light low and even. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB07",
    title: "장리 전투 07 · 전투 종료 · LoRA 0.5",
    category: "장리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ashen stone, the ash at her heels carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nThe gown smoke-stained and the gold belt lost, one sleeve torn to the elbow. She stands in the ash with the sword lowered and her breath slow.\n\nHer mouth eases into a small smile, her chin presses down, and her eyes stay still and dark.\n\nThe temple court after the fight with the censer tipped and ash on the stone. A snapped gohei lying in the ash, within her reach. Headroom stays wide.\n\nThe last flame burns low and gold, while the wet stone keeps a small gold point. The highlight rests on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V105-CHANGLIB08",
    title: "장리 전투 08 · 재정비 · LoRA 0.5",
    category: "장리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "장리",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens, framing from the crown of her head to the middle of her thigh; the scroll rail above fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nA clean gown with the collar crossed and the sleeves tied back, soft slippers on the boards. She draws the cloth down the blade and checks the edge.\n\nHer mouth eases into a yes and her chin settles into place; her eyes turn away and return.\n\nThe study with a fresh blade on the stand and the scroll laid flat, a whetstone resting by the blade past her far shoulder. The distance stays pale and wide.\n\nThe desk lamp lights the blade in one narrow line, and the polished steel gives it back whole. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
