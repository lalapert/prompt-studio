// 카라 애니메(v103) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v103.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 2배치(신규 6명) — 캐릭터 6명 × 24장 = 144장.
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 2에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V103_WORKS = [
  {
    title: "젠레스 존 제로",
    anime: [
  {
    id: "KA-V103-YANAGIO01",
    title: "츠키시로 야나기 원작 01 · 6과 사무실 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the chair back at her hip carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nHer white dress shirt buttoned high with the black ribbon at the collar, the leather chest straps over it, a black pencil skirt and heels. She sorts a dossier with one gloved hand.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nAn office of case files and a whiteboard of red string. A stack of dossiers squared at the corner, inside her reach; a clear margin sits overhead.\n\nThe ceiling panel lays flat light on the desks, and the window glass holds the city in grey. The light catches her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO02",
    title: "츠키시로 야나기 원작 02 · 황무지 검문 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the cracked asphalt; the warning light above fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nWhite shirt and chest straps under a black long coat, the shoulder plate on her right, heels on the road. She checks a tablet at the barrier with her weight on one hip.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA checkpoint at the edge of a Hollow with barriers in a row, a warning light spinning on its stand inside her reach. The top stays open and quiet.\n\nThe warning lamp washes the road in red pulses, while the wet asphalt throws each pulse back. The highlight rests on the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO03",
    title: "츠키시로 야나기 원작 03 · 회의실 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the board above giving the lens its height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe shirt cuffs turned back and the straps showing, the pencil skirt and heels. She taps a route on the board with the marker.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nA briefing room with a whiteboard of Hollow routes. A marker left uncapped on the tray, at the frame edge; air opens above her.\n\nThe board light is a cold white, while the table surface carries a long band of it. The highlight rests on her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO04",
    title: "츠키시로 야나기 원작 04 · 야근 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the desk edge at her waist carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nCollar open and the ribbon untied, the jacket over the chair and her heels off under the desk. She writes in a file with her glasses pushed up.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA desk at night with the office lights down to one, a cup of coffee gone cold at the frame edge. The top register stays plain.\n\nThe desk lamp makes one warm circle. The dark window behind her holds the room. The brightest edge falls on the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO05",
    title: "츠키시로 야나기 원작 05 · 거리 순찰 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet pavement, the pavement at her heels carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe black coat buttoned over the shirt and chest straps, a clear umbrella in one hand and heels in the water. She walks the pavement with the umbrella tilted back.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA New Eridu street in the rain with signs flickering. A dropped umbrella in the gutter, a half step behind; the edges go quiet.\n\nNeon runs down the wet signs, and the puddles carry the signs in colour. The light catches her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO06",
    title: "츠키시로 야나기 원작 06 · 훈련장 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the training mats; the rack at her hip fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nA fitted training top with the straps over it and dark shorts instead of the skirt, soft shoes. She sets her stance with a practice naginata held level.\n\nHer mouth moves as if counting; her chin presses forward; her eyes stay low and calm.\n\nA training hall with mats and a rack of practice weapons, a naginata resting on the rack inside her reach. The distance reads light and open.\n\nHigh windows drop daylight in squares, while the polished floor shows the squares. The highlight rests on the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO07",
    title: "츠키시로 야나기 원작 07 · 휴게실 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the sofa arm at her hip giving the lens its height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nSleeves pushed to the elbow and the ribbon loose, the skirt and heels, the straps off and hung on the chair. She pours tea with one hand and holds a file in the other.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nThe Section 6 common room with a low table and snacks, a paper bag of dumplings open on the table inside her reach. Empty air holds the upper third.\n\nA warm lamp burns over the table. The television screen keeps a pale square. The brightest edge falls on her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO08",
    title: "츠키시로 야나기 원작 08 · 옥상 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the gravel at her heels giving the lens its height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nCoat open over the shirt and chest straps, the wind in it, heels on the gravel. She stands at the parapet with her glasses in one hand.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nThe rooftop of the HSO building with the city below, an antenna mast humming in the wind by her far heel. The back reads soft and flat.\n\nThe city light comes up over the parapet, while the mast keeps a thin red light. The highlight rests on the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO09",
    title: "츠키시로 야나기 원작 09 · 지하철 승강장 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the platform tile at the bottom, with the route board above giving the lens its height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nWhite shirt and pencil skirt under a short trench, the straps showing at the collar and heels. She waits at the yellow line with her arms folded.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nA metro platform with a train waiting and its doors open, a dropped ticket under the yellow line off the centre line. The top reads open and airy.\n\nStrip lights run the platform in a hard white line, and the train glass mirrors the platform empty. The light catches her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO10",
    title: "츠키시로 야나기 원작 10 · 라멘집 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 35mm lens, framing from the top of her hair to a point just above her knees; the counter edge at her waist fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nTop button open and the sleeves rolled, the straps on the stool beside her and heels. She eats with her glasses fogged and one hand on the bowl.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nA late-night ramen counter with steam on the glass. A bowl set down with the chopsticks across it, past her shoulder line. The top reads open and airy.\n\nThe kitchen light comes over the counter warm, and the steam holds the light in a cloud. The light catches the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO11",
    title: "츠키시로 야나기 원작 11 · 서류 창고 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the records floor, the floor at her heels carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe shirt and skirt alone with the coat left behind and the straps over the shirt, heels on the concrete. She pulls a folder from a box with one gloved hand.\n\nHer mouth stays closed and flat and her chin tips down; her eyes cut aside and return.\n\nA records room of boxes stacked to the ceiling, a box lid open with folders fanned out inside her reach. The far depth drops away.\n\nOne bare bulb hangs from a cord, while the plastic folders catch it flatly. The highlight rests on her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO12",
    title: "츠키시로 야나기 원작 12 · 겨울 거리 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the salted pavement beneath them, the shop window at her hip carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nA long black coat over the shirt with a dark scarf, the shoulder plate hidden under the coat and boots. She waits at the crossing with a folder under one arm.\n\nHer mouth warms into an answer, her chin presses forward, and her eyes settle low.\n\nA winter street with the shop windows fogged, a string of lights half unplugged off the centre line. The back reads soft and flat.\n\nThe shop light comes out yellow through the fog, and the wet salt shines between the tiles. The light catches the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO13",
    title: "츠키시로 야나기 원작 13 · 축제 거리 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stone street, the stall counter at her hip carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nA dark yukata worn open over the shirt and chest straps, her hair pinned up and flat shoes. She walks the stalls with a skewer in one hand.\n\nHer mouth draws into a thin line; her chin dips a fraction; her eyes flick aside.\n\nA festival street with paper lanterns and food stalls. A paper fan dropped on the stones, off the centre line; the top register stays plain.\n\nLantern light comes down warm and uneven. The wet stones repeat the lanterns. The brightest edge falls on her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO14",
    title: "츠키시로 야나기 원작 14 · 정비실 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the crown of her head to a point just above her knees; the hanging lamp above fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nSleeves rolled high and the straps off, the skirt and heels dusty. She turns a driver into the engine with both hands.\n\nHer mouth settles into stillness and her chin settles lower; her eyes drift aside.\n\nA maintenance bay with a W-Engine on the bench. A tool tray laid out in order, between her and the lamp; depth thins out behind her.\n\nA work lamp is angled into the engine, while the engine casing shows the lamp. The highlight rests on the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO15",
    title: "츠키시로 야나기 원작 15 · 새벽 사무실 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the office floor, the blind rail above carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe shirt untucked and the ribbon off, the skirt creased and her heels by the desk. She stands at the window with her jacket over one arm.\n\nHer mouth draws back from the teeth, chin angles over her shoulder, eyes wander a little.\n\nThe office at dawn with the blinds half up. A single desk lamp still burning, at the frame edge; the top reads open and airy.\n\nDawn comes in grey under the blinds, while the desk glass holds a pale band. The highlight rests on her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIO16",
    title: "츠키시로 야나기 원작 16 · 결전 후 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the smoke above fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nShirt torn at one cuff and the straps cut through, her hair down and her glasses cracked. She sits on the barricade with a bandage round her hand.\n\nHer mouth holds a faint disbelief, chin is held easily, eyes stay unreadable.\n\nA street after the fight with a barricade knocked flat. A snapped naginata shaft on the ground, off the centre line; the far depth drops away.\n\nOne street lamp still burns through the smoke, while the wet ground carries the lamp. The highlight rests on the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YANAGIB01",
    title: "츠키시로 야나기 전투 01 · 장창 전개 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cracked pavement, the pavement at her heels carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nShirt and chest straps with the coat gone, the pencil skirt slit for the work and heels. She extends the naginata and its blade crackles with current.\n\nHer mouth firms at the jaw line while her chin tips down and her eyes move slowly.\n\nA Hollow street with the air gone thin. A cracked sign swaying overhead, by her far heel. The headroom breathes.\n\nThe Hollow light is violet and flat, while the cracked glass shows it twice. The highlight rests on her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB02",
    title: "츠키시로 야나기 전투 02 · 양생 자세 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the container floor; the hook at her hip fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nSleeves rolled and the shoulder plate bright, the straps tight. She takes the upper stance with the blade above her shoulder.\n\nHer mouth curves with a private joke; her chin presses forward; her eyes hold level and quiet.\n\nA corridor of shipping containers. A chain hanging from a hook, by her far heel. Empty air holds the upper third.\n\nA work light on a tripod throws hard shadows, while the container wall keeps a dull line. The highlight rests on the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB03",
    title: "츠키시로 야나기 전투 03 · 음생 자세 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the plaza stone, the plaza paving at her heels carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe skirt torn at the hem and the shirt grey with dust, the coat gone. She drops into the lower stance with the shaft across her body.\n\nHer mouth keeps a cool set and her chin dips a fraction; her eyes narrow a fraction.\n\nA plaza with the paving cracked in a ring around her, a dropped baton rolling to a stop between her and the lamp. The upper band stays empty.\n\nThe light comes low across the plaza. The wet stone shows the ring. The brightest edge falls on her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB04",
    title: "츠키시로 야나기 전투 04 · 시간 정지 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet pavement; the pavement at her heels fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe white shirt bright against the stopped rain, the straps and the clock dial glowing. She steps through the hanging rain with the blade extended.\n\nHer mouth shapes a silent syllable, her chin settles lower, and her eyes lift above the lens.\n\nA street where the rain hangs still in the air. A droplet stopped mid-fall on the blade, at the frame edge; depth thins out behind her.\n\nThe stopped rain catches the neon all at once, and the puddles hold a still picture. The light catches the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB05",
    title: "츠키시로 야나기 전투 05 · 회전 베기 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the aisle floor at the bottom, with the crate at her hip giving the lens its height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe shirt and chest straps with the sleeves rolled, the skirt slit and heels braced. She spins the naginata in a full turn and the crate opens.\n\nHer mouth lifts into something almost kind, chin angles over her shoulder, eyes drop and return.\n\nA warehouse aisle between tall shelves, a crate split across the middle between her and the lamp. The background stays undisturbed.\n\nOne strip light flickers overhead, while the steel shelves flash with it. The highlight rests on her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB06",
    title: "츠키시로 야나기 전투 06 · 감전 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the flooded street, the water at her heels carrying the lens height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe coat burned at the hem and the shirt soaked, the straps bright with water. She drives the blade into the water and current runs outward in rings.\n\nHer mouth stays quietly closed, her chin is held easily, and her eyes settle on the lens.\n\nA flooded street where the water carries the current. A fallen cable hissing in the water, past her shoulder line. The edges go quiet.\n\nThe discharge lights the water white, while the flood throws it up the walls. The highlight rests on the frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB07",
    title: "츠키시로 야나기 전투 07 · 방어 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to the middle of her thigh; the frame at her waist fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nStraps bright on the white shirt and one glove torn, the skirt and heels. She sets the shaft across the doorway and holds.\n\nHer mouth relaxes by a degree, chin tips down, eyes settle past the frame.\n\nA doorway where the frame has been scored by a blade. A notch cut through the frame, a half step behind. The upper band stays empty.\n\nThe light behind her throws her forward, and the scored metal holds a bright edge. The light catches her frames. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YANAGIB08",
    title: "츠키시로 야나기 전투 08 · 마무리 일격 · LoRA 0.5",
    category: "츠키시로 야나기",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "츠키시로 야나기",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tsukishiro yanagi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the rooftop gravel; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Tsukishiro Yanagi, a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar. A tall full-breasted frame with a narrow waist. The black-framed glasses on her nose are her own signature pieces on every card. She is Tsukishiro Yanagi from Zenless Zone Zero. Her palette stays black, white and pink. 1.2::an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair stay exactly the same::\n\nThe shirt torn at the shoulder and the straps cut, her hair loose and her glasses gone. She plants the naginata and leans on it with her breath hard.\n\nHer mouth holds a thin frown; her chin presses forward; her eyes stay steady and cold.\n\nA rooftop after the last exchange. A snapped blade at her feet, inside her reach; the top register stays plain.\n\nThe city light goes cold and flat, while the gravel holds a thin sheen. The highlight rests on the lenses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V103-RUANMEIO01",
    title: "완매 원작 01 · 연구실 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the lab floor, the shelf of jars above carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nThe ink-wash gown with black gauze panels and silver plum embroidery, the pale green shawl over her shoulders and low shoes. She notes a reading on a slate with a gloved hand.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nA laboratory of glass vessels and quiet instruments. A rack of test tubes breathing mist, inside her reach; the frame leaves room overhead.\n\nCold light comes from the vessels themselves. The glass bench reflects the rows of tubes. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO02",
    title: "완매 원작 02 · 온실 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the greenhouse tiles, the glass roof above carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nSleeves pinned back and the shawl loose, dark stockings and heeled shoes. She ties a young plum branch to a stake.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA greenhouse of plum saplings under glass. A brass watering can left on the tiles, between her and the lamp. The back reads soft and flat.\n\nDiffused daylight comes through the green glass, and the wet tiles hold a green haze. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO03",
    title: "완매 원작 03 · 서재 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the shelf edge at her hip giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nCollar closed and the gauze sleeves dark, her gloves folded by the book. She turns a pressed petal with one bare finger.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nA library of specimen jars and bound journals. An open volume with pressed petals between the pages, by her far heel; the backdrop keeps its distance.\n\nA shaded lamp lights one page at a time. The jar glass glints along the shelf. The brightest edge falls on the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO04",
    title: "완매 원작 04 · 정거장 복도 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the polished deck, the panel seam at her hip carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nInk gown under a white laboratory coat, the shawl over one arm and heeled shoes. She walks the corridor with a slate held to her chest.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA space station corridor of white panels and blue floor light. A data slate clipped to the wall, at the frame edge. The backdrop keeps its distance.\n\nBlue strip light runs the corridor flat and even, while the white panels hold a soft sheen. The highlight rests on her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO05",
    title: "완매 원작 05 · 다실 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the tray at her waist giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShoulders bare with the tassels hanging, the shawl around her elbows and her gloves off. She lifts the cup with both hands.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA tea room with plum branches in a narrow vase, a cup of pale tea going cold at her near hip. Air opens above her.\n\nA paper lamp warms the room. The tea surface holds the lamp in one dot. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO06",
    title: "완매 원작 06 · 연회 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the parquet floor; the chair back at her hip fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA midnight gown with a long train and the ruby and pearl necklace, long gloves and heeled shoes. She stands by a column with one glove at her wrist.\n\nHer mouth moves as if counting; her chin presses forward; her eyes stay low and calm.\n\nA salon with a music stand and an empty chair. A program folded on a side table, past her shoulder line; the edges go quiet.\n\nChandelier light breaks into small warm points, and the polished floor doubles the chandelier. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO07",
    title: "완매 원작 07 · 창가 야간 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the frame at her waist giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShawl drawn close over the gauze sleeves, her hair pinned with the plum ornament. She rests one hand on the cold glass.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nA tall window over the station outer ring at night. A single petal pressed to the glass, a half step behind. A clear margin sits overhead.\n\nStation light outside moves in slow bands, and the glass keeps her own faint shape. The light catches the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO08",
    title: "완매 원작 08 · 설매 정원 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the snow at the bottom, with the snow at her shoes giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nIvory coat over the gown, the pale green shawl at the collar and fur-trimmed shoes. She stands under a branch with one hand raised to a blossom.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nA garden of plum trees with snow on the branches. A stone lantern with its light half buried, at her near hip. The edges go quiet.\n\nThe lantern light reaches only the lowest branches, while the snow turns everything a flat blue. The highlight rests on her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO09",
    title: "완매 원작 09 · 실험대 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to the middle of her thigh; the stool at her feet fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nSleeves rolled to the elbow, her gloves off and the shawl on the stool. She plucks a single string with one finger.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nA bench where a Ruan instrument lies beside an open score. A tuning peg turned half a turn, by her far heel; the background stays undisturbed.\n\nA lamp is angled over the strings. The lacquer body shows the lamp. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO10",
    title: "완매 원작 10 · 비 오는 유리 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 24mm lens, framing from the top of her hair to the middle of her thigh; the chair arm at her hip fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShawl around her shoulders and the gauze sleeves dark, low shoes. She watches the rain with a book closed in her lap.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nA reading room where rain runs down the tall glass. A book left open face down, past her shoulder line; depth thins out behind her.\n\nThe grey rain light fills the room evenly, and the wet glass throws moving lines on the page. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO11",
    title: "완매 원작 11 · 여름 정원 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the moss, the stone rim at her hip carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA lighter gown in ivory gauze with the same plum embroidery, flat shoes. She walks the stepping stones with a fan in her hand.\n\nHer mouth curves with a private joke while her chin tips down and her eyes cut aside and return.\n\nA summer garden of wide leaves and shallow water, a paper fan left on the stone by her far heel. Depth thins out behind her.\n\nSun filtered through the leaves in slow patches. The shallow water shines between the stones. The brightest edge falls on the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO12",
    title: "완매 원작 12 · 겨울 운하 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the ice beneath them at the bottom, with the ice at her boots giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nLong dark cloak over the gown, a fur collar, gloves and boots. She stands at the canal edge with her hands in her gloves.\n\nHer mouth warms into an answer, her chin presses forward, and her eyes settle low.\n\nA frozen canal with the boats tied up for the season, a rope stiff with ice at the frame edge. The background stays undisturbed.\n\nLow winter light comes along the canal. The ice keeps a pale silver sheet. The brightest edge falls on her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO13",
    title: "완매 원작 13 · 깊은 서가 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stack floor at the bottom, with the shelf rail at her hip giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nThe gown with a grey cardigan over it and the shawl through her arm, heeled shoes. She reaches for a spine on the top shelf with one gloved hand.\n\nHer mouth shapes a silent syllable, chin dips a fraction, eyes flick aside.\n\nThe deep stacks where the shelves run past the lamps. A ladder left rolled along the aisle, by her far heel. Empty air holds the upper third.\n\nEvery second lamp is out and the light comes in islands. The shelf glass gives back a dim row. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO14",
    title: "완매 원작 14 · 기차 살롱 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, an 85mm lens, framing from the top of her hair to mid-thigh, above the knee; the seat edge at her hip fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA travelling gown in deep green with a short jacket, the plum ornament in her hair and low shoes. She sits with her chin on her hand and the window at her shoulder.\n\nHer mouth quirks with irony while her chin settles lower and her eyes drift aside.\n\nA private carriage with velvet seats and a brass lamp, a cup set on the window ledge at her near hip. The frame leaves room overhead.\n\nThe brass lamp burns low and gold, and the dark window holds the carriage twice. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO15",
    title: "완매 원작 15 · 손님맞이 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the chair at her knee carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nGauze sleeves and the necklace bright, the shawl folded over one arm. She sets a cup down with both hands.\n\nHer mouth draws back from the teeth, chin angles over her shoulder, eyes wander a little.\n\nA reception room with a tray of cups already poured. A small box tied with a silk cord, inside her reach. The edges go quiet.\n\nThe room is lit by one tall window. The tea surface catches the window. The brightest edge falls on the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIO16",
    title: "완매 원작 16 · 결전 후 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the ash floor; the open sky above fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nThe gown torn at the sleeve and the shawl grey with dust, the plum ornament still in her hair. She stands with the instrument held against her chest.\n\nHer mouth holds a faint disbelief, chin is held easily, eyes stay unreadable.\n\nA ruined hall with ash on the floor and one wall standing. A snapped string curling on the stones, at the frame edge. The far depth drops away.\n\nGrey light comes through the broken roof. The wet ash shines in a thin skin. The brightest edge falls on her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-RUANMEIB01",
    title: "완매 전투 01 · 현을 뜯다 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the hall boards, the high ceiling above carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nSleeves wide and the shawl slipped to her elbows, heeled shoes. She plucks a string of light and ice spreads from the note.\n\nHer mouth holds a thin frown, her chin tips down, and her eyes move slowly.\n\nA hall where the floor has been cleared, a note hanging in the air like frost inside her reach. The far depth drops away.\n\nThe plucked note lights the air around her hands, and the polished floor catches the glow. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB02",
    title: "완매 전투 02 · 꽃잎의 장 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the flagstones at the bottom, with the spear tip at her hip giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nTrain pooled and the gauze panels bright, long gloves. She opens one hand and the petals form a wall.\n\nHer mouth holds its shape calmly, her chin presses forward, and her eyes hold level and quiet.\n\nA courtyard where petals hang motionless in the air. A petal caught on a spear tip, inside her reach. The backdrop keeps its distance.\n\nThe petals glow from inside. The wet stone turns pink. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB03",
    title: "완매 전투 03 · 얼음 가시 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the frozen floor; the ice at her shoes fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nHem frosted and the shawl white with rime, heeled shoes on ice. She sets one foot forward and thorns of ice climb the walls.\n\nHer mouth keeps a cool set and her chin dips a fraction; her eyes narrow a fraction.\n\nA corridor where ice has burst through the floor. A frozen shard standing taller than her knee, at the frame edge; the frame leaves room overhead.\n\nThe ice lights the corridor from below, while the walls carry a cold blue. The highlight rests on the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB04",
    title: "완매 전투 04 · 만개 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the grass, the petal storm above carrying the lens height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nBare shoulders and a spread train, the ink gown with the shawl left behind. She lifts both arms and the petals stream outward in a ring.\n\nHer mouth opens with a sharp breath, chin settles lower, eyes lift above the lens.\n\nA field where the sky is full of falling petals. A branch breaking under the weight of blossom, between her and the lamp. The top reads open and airy.\n\nThe petals scatter the light into small shadows, and the wet grass holds a pink sheen. The light catches her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB05",
    title: "완매 전투 05 · 현의 파동 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the boards at the bottom, with the blown curtain above giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nSleeve torn at the cuff and her hair coming loose, heeled shoes. She strikes the strings and a shockwave lifts the dust from the floor.\n\nHer mouth lifts into something almost kind, chin angles over her shoulder, eyes drop and return.\n\nA hall with the windows blown open. A tuning peg spinning on the floor, at her near hip. The back reads soft and flat.\n\nDaylight floods in and shakes with the sound. The windows rattle in their frames. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB06",
    title: "완매 전투 06 · 연구실 방어 · LoRA 0.5",
    category: "완매",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the floor at her feet fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nLab coat over the gown and the shawl tied at her waist, her gloves on. She holds one hand out with a sheet of ice before her.\n\nHer mouth presses thin for a moment, chin is held easily, eyes settle on the lens.\n\nA laboratory with the specimens shaken from their shelves, a cracked vessel leaking mist at the frame edge. The top reads open and airy.\n\nThe emergency light washes everything red, and the glass vessels hold the red. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB07",
    title: "완매 전투 07 · 가지 엮기 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the roots and moss at the bottom, with the canopy above giving the lens its height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nGauze sleeves pushed up and the train caught on a root, low shoes. She pulls her hand back and the branches close across the path.\n\nHer mouth narrows into displeasure, chin tips down, eyes settle past the frame.\n\nA grove where the plum branches have grown thick. A branch bent almost to the ground, past her shoulder line; a clear margin sits overhead.\n\nGreen light comes down through the leaves, while the damp bark shines. The highlight rests on the ornament. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-RUANMEIB08",
    title: "완매 전투 08 · 여운 · LoRA 0.5",
    category: "완매",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "완매",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the boards; the dark above fixes the camera height.\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nCollar open with the shawl over her shoulders, her gloves in one hand. She sits on the stool with the instrument resting on her knee.\n\nHer mouth eases into a half smile, her chin presses forward, and her eyes stay steady and cold.\n\nA quiet room after the fighting with one string still humming. A single petal on the floorboard, at the frame edge. A clear margin sits overhead.\n\nA low lamp is the only light left. The body of the instrument holds a narrow shine. The brightest edge falls on her plum. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUO01",
    title: "경류 원작 01 · 나부 정원 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the paving stone beneath them at the bottom, with the moon gate above giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe navy bodice with the full-moon emblem, the ruffled white skirt and long coattails, silver guards on her arms and thigh-high boots. She stands in the moon gate with her hands at her sides.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nA courtyard of the Luofu with a moon gate and a carved balustrade, a fallen petal on the railing by her far heel. The upper band stays empty.\n\nThe moon comes through the gate in a single band. The wet paving holds the gate as a ring. The brightest edge falls on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO02",
    title: "경류 원작 02 · 달빛 검무 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the terrace stone beneath them at the bottom, with the flagstones at her boots giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nDetached sleeves and the mesh underlayer, the skirt split at the back and gold-lined boots. She turns slowly with the ice blade held low and a trail of frost behind it.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA stone terrace under a high moon. A sword rack left open at the edge, between her and the lamp; air opens above her.\n\nThe moon lays hard edges along the balustrade. The polished stone keeps a white line. The brightest edge falls on her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO03",
    title: "경류 원작 03 · 설원 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both boots with the snow beneath them; the ridge above fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nWhite skirt gone grey against the snow, the coattails lifting and the boots sunk to the knee. She walks the snowfield with her chin down.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nA snowfield below a pale ridge. A sword mark cut through the drift, a half step behind. The edges go quiet.\n\nSnowlight comes flat and wide, and the crust sparkles along the cut. The light catches the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO04",
    title: "경류 원작 04 · 다실 · LoRA 0.5",
    category: "경류",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the cushion at her knees giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nA plain robe over the bodice with the sleeves pooled, her hands folded on the table. She sits at the table with her hands folded.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA tea house with a blindfold folded on the table, a cup untouched beside it inside her reach. The far depth drops away.\n\nA low lamp lights the table, while the tea surface holds the lamp. The highlight rests on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO05",
    title: "경류 원작 05 · 얼음 호수 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both boots with the ice beneath them; the ice at her boots fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nDark travelling coat over the bodice and skirt, the coattails drawn in and fur boots. She stands at the edge of a white crack with one boot forward.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA frozen lake with the ice cracking in long lines, a fishing stool left out past her shoulder line. The far depth drops away.\n\nThe low sun comes through the cracks. The ice holds the sky like a lid. The brightest edge falls on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO06",
    title: "경류 원작 06 · 옥상 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the rooftiles; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nPauldron catching the starlight, the skirt moving and the coattails on the wind. She sits on the parapet with one leg drawn up.\n\nHer mouth moves as if counting; her chin presses forward; her eyes stay low and calm.\n\nA rooftop above the Luofu with the stars close. A loose tile rocking under her boot, past her shoulder line. The edges go quiet.\n\nThe sky throws a cold even light, while the tiles hold a thin silver film. The highlight rests on her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO07",
    title: "경류 원작 07 · 서재 · LoRA 0.5",
    category: "경류",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the desk at her waist carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nSleeves off her shoulders and the mesh visible, her boots unlaced at the top. She draws a finger along an empty rack.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nA study with old sword racks along one wall, a whetstone worn hollow in the middle at the frame edge. The frame leaves room overhead.\n\nOne lamp lights the rack and leaves the rest dark, and the blades hold little points of it. The light catches the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO08",
    title: "경류 원작 08 · 비 오는 회랑 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet boards, the boards at her boots carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe white skirt soaked at the hem and the coattails heavy with water, the bodice dark. She stands at the corridor edge with one hand out in the rain.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nA covered corridor with the rain falling beyond the pillars, a puddle spreading between the boards by her far heel. The top reads open and airy.\n\nThe rain light is grey and close. The puddles hold the pillars upside down. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO09",
    title: "경류 원작 09 · 겨울 뜰 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the swept snow beneath them at the bottom, with the bare branches above giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nA dark fur-collared coat over the bodice, the skirt hidden and boots deep in snow. She stands with her hands inside her sleeves.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nA winter courtyard with a bare tree and a stone basin frozen over, a fur collar left on the basin rim a half step behind. The background stays undisturbed.\n\nThe afternoon light is thin and blue. The ice in the basin holds it. The brightest edge falls on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO10",
    title: "경류 원작 10 · 검술 도장 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 28mm lens, framing from the top of her hair to both boots with the hall boards beneath them; the boards at her boots fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nA short practice robe over the bodice with the sleeves bound, the coattails left on the stand and soft boots. She holds a practice blade at shoulder height.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nA training hall with the floor worn pale in the centre, a wooden practice blade on the stand inside her reach. The distance reads light and open.\n\nThe paper windows light the hall from one side. The waxed floor carries the window grid. The brightest edge falls on her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO11",
    title: "경류 원작 11 · 폐허 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the ash, the step at her hip carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe white skirt grey with soot and the bodice torn at the shoulder, the pauldron scratched. She walks up the steps with the blade reversed in her hand.\n\nHer mouth stays closed and flat and her chin tips down; her eyes cut aside and return.\n\nA ruined courtyard with ash on the steps and a broken gate, a burned banner under the ash past her shoulder line. The frame leaves room overhead.\n\nSmoke thins enough for a red sun, while the ash holds a dull glow. The highlight rests on the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO12",
    title: "경류 원작 12 · 배 위 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both boots with the metal deck beneath them; the star field above fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe bodice and skirt under a long coat, the coattails streaming and boots braced. She stands at the rail looking out at the stars.\n\nHer mouth warms into an answer, her chin presses forward, and her eyes settle low.\n\nThe deck of a Xianzhou ship with the engines glowing below, a mooring cable humming in the wind inside her reach. The upper band stays empty.\n\nEngine light comes up blue through the deck seams, and the rail keeps a cold line of it. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO13",
    title: "경류 원작 13 · 연회 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens, framing from the top of her hair to both boots with the banquet carpet beneath them; the carpet at her boots fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nA formal bodice in darker navy with a long train, the moon clasp at her sash and heeled boots. She stands behind her chair with one hand on its back.\n\nHer mouth draws into a thin line; her chin dips a fraction; her eyes flick aside.\n\nA banquet room with a long table and moon-shaped lanterns. A wine cup left at her place, off the centre line; the top register stays plain.\n\nThe lanterns hang in a row of white moons. The table silver holds each one. The brightest edge falls on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO14",
    title: "경류 원작 14 · 새벽 강가 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the river mud beneath them at the bottom, with the mud at her boots giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nA plain cloak over the bodice, the coattails hidden and boots muddy to the ankle. She stands at the water with her arms folded.\n\nHer mouth quirks with irony while her chin settles lower and her eyes drift aside.\n\nA river bank at first light with mist on the water, a boat pole stuck in the mud off the centre line. The distance reads light and open.\n\nThe first light comes up the water in a band, and the river keeps it unbroken. The light catches her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO15",
    title: "경류 원작 15 · 산길 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet trail, the trail at her boots carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe white skirt gathered in one hand and the coattails over her arm, the bodice dark with damp. She climbs the trail with her skirt lifted.\n\nHer mouth draws back from the teeth, chin angles over her shoulder, eyes wander a little.\n\nA mountain trail where the mist sits in the pines, a shrine stone with faded carving at her near hip. The frame leaves room overhead.\n\nThe mist turns the light to a soft grey. The wet stone holds a pale grey sheen. The brightest edge falls on the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUO16",
    title: "경류 원작 16 · 결전 후 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the churned snow; the blindfold at her hip fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe bodice torn and the skirt split, the coattails gone and her hair loose. She sits in the snow with the blindfold in her lap.\n\nHer mouth holds a faint disbelief, chin is held easily, eyes stay unreadable.\n\nA snowfield after the fight with the snow churned and the wind down. The blindfold lying in the snow, by her far heel; the distance reads light and open.\n\nThe late light goes pink along the drifts. The ice crust shows the pink. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-JINGLIUB01",
    title: "경류 전투 01 · 월륜 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the frosted stone beneath them at the bottom, with the stone at her boots giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nSleeves wide and the pauldron bright, the skirt swirling and boots planted. She sweeps the blade in a full circle and a ring of ice flies outward.\n\nHer mouth firms at the jaw line while her chin tips down and her eyes move slowly.\n\nA terrace with a ring of frost on the stone. A shattered pillar at the edge, inside her reach. The backdrop keeps its distance.\n\nThe moon and the frost throw double light, while the ice ring glows white. The highlight rests on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB02",
    title: "경류 전투 02 · 초승달 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the corridor floor; the door frame at her hip fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe dark bodice and the white skirt bright in the dark, the coattails trailing. She draws the blade in a crescent and the cut opens across the door.\n\nHer mouth curves with a private joke; her chin presses forward; her eyes hold level and quiet.\n\nA corridor where the lamps have gone out. A cut through the door frame, past her shoulder line; the distance reads light and open.\n\nOne lamp still burns at the far end, while the blade holds the lamp in a line. The highlight rests on her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB03",
    title: "경류 전투 03 · 빙검 · LoRA 0.5",
    category: "경류",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to the middle of her thigh; the ice at her waist fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nMesh underlayer showing and her gloves off, the skirt stiff with frost. She closes her hand and a blade of clear ice forms above her palm.\n\nHer mouth keeps a cool set and her chin dips a fraction; her eyes narrow a fraction.\n\nA frozen shore where the water has stilled mid-wave. A shard of ice standing upright, inside her reach. The edges go quiet.\n\nThe light comes from inside the ice, while the frozen wave holds her shape. The highlight rests on the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB04",
    title: "경류 전투 04 · 유체 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the hall boards, the pillar at her hip carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe white skirt and the coattails smeared into the haze, the bodice blue with cold. She steps forward and a pale afterimage hangs where she stood.\n\nHer mouth keeps a small hard line, chin settles lower, eyes lift above the lens.\n\nA hall where the haze lies thick and pale on the boards, a drop of water hanging from the ceiling between her and the lamp. Depth thins out behind her.\n\nThe light stretches long and thin along the hall. The floor carries the haze alone. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB05",
    title: "경류 전투 05 · 검무 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the frosted flagstones beneath them, the flagstones at her boots carrying the lens height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nSleeve torn at one cuff and the skirt cut short, the boots gold-lined. She dances through the falling frost with the blade in constant motion.\n\nHer mouth lifts into something almost kind, chin angles over her shoulder, eyes drop and return.\n\nA courtyard where frost petals are falling, a frozen petal on her blade between her and the lamp. Empty air holds the upper third.\n\nThe petals catch the light as they fall, while the ice on the stone shines. The highlight rests on the clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB06",
    title: "경류 전투 06 · 설원 결전 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the drifting snow at the bottom, with the spear at her hip giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe bodice white with snow and the coattails frozen stiff, her hair across her face. She drives the blade down and the snow bursts outward in a ring.\n\nHer mouth stays quietly closed, her chin is held easily, and her eyes settle on the lens.\n\nA snowfield in a blizzard with the wind hard across it. A spear frozen upright in the drift, inside her reach. The top register stays plain.\n\nThe blizzard flattens all light into white, and the ice on her blade is the brightest thing. The light catches her clasp. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB07",
    title: "경류 전투 07 · 달의 이면 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the dark stone; the wall at her hip fixes the camera height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe bodice torn open at the collar and the skirt rent, the coattails dragging. She stands with her head low and the blindfold in her fist.\n\nHer mouth relaxes by a degree, chin tips down, eyes settle past the frame.\n\nA dark courtyard where the moon has gone behind cloud, the blindfold hanging from her hand at the frame edge. The headroom breathes.\n\nA red glow comes from her own eyes, while the wet stone catches the red. The highlight rests on the crescent. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-JINGLIUB08",
    title: "경류 전투 08 · 고요 · LoRA 0.5",
    category: "경류",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "경류",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jingliu, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the frozen lake at the bottom, with the still sky above giving the lens its height.\n\nAn anime illustration of Jingliu, a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp. A tall lean frame with square shoulders. The silver moon clasp on her dark blue sash is her own signature piece on every card. She is Jingliu from Honkai: Star Rail. Her palette stays white, ice blue and crimson. 1.2::a narrow sharp face, crimson eyes and long white hair from a centre part stay exactly the same::\n\nThe white skirt spread on the ice and the bodice dark, the coattails flat and frozen. She stands beside the planted blade with both hands loose.\n\nHer mouth holds a thin frown; her chin presses forward; her eyes stay steady and cold.\n\nA frozen lake where the fight has ended and the cracks have closed. The blade standing in the ice, past her shoulder line. The top stays open and quiet.\n\nThe last light lies along the crack lines, and the ice holds the sky perfectly still. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V103-YELANO01",
    title: "야란 원작 01 · 옌상 다실 · LoRA 0.5",
    category: "야란",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the screen rail above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe blue silk overcoat buttoned over her dark leather bodysuit, the white fur cape hanging from her shoulders and silver-buckled boots. She kneels at the low table with one hand cupped over the dice.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nA private tea room above the harbour with a low table and a screen of carved wood. A dice cup lying on its side beside the tray, by her far heel. A clear margin sits overhead.\n\nWarm lamplight comes through the carved screen in a pattern, and the lacquer tray gives the whole room back in miniature. The light catches the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO02",
    title: "야란 원작 02 · 비 오는 부두 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 24mm lens, framing from the top of her hair to both boots with the wet boards beneath them; the crane arm above fixes the camera height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe white fur cape worn up over the blue overcoat, the leather bodysuit dark with rain and boots laced to the knee. She stands at the pier head with her back to the loading crane.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA harbour pier where the rain falls straight into the black water. A tarpaulin pulling loose from its rope, at the frame edge; the back reads soft and flat.\n\nA single dock lamp burns through the rain, while the puddled planks carry the lamp in a long smear. The highlight rests on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO03",
    title: "야란 원작 03 · 지붕 마루 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the roof tiles beneath them at the bottom, with the ridge tile under her boots giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat left behind and the leather bodysuit worn alone, the fur cape folded under one arm, boots gripping the tile ridge. She walks the ridge with her arms out for balance.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nA ridge of grey roof tiles above the harbour with the streets falling away on both sides, a loose tile propped against the chimney past her shoulder line. The edges go quiet.\n\nThe city below throws an orange tide up the tiles, and the glazed tiles hold a dull red line. The light catches the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO04",
    title: "야란 원작 04 · 주사위 판 · LoRA 0.5",
    category: "야란",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the lamp shade above carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat hanging open and the silver seams of her bodysuit showing, her gloves off and folded beside the chips. She leans on the table with both hands around the dice cup.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA back room with a round table and a lamp hung low over the green felt. A stack of chips squared at the corner, inside her reach; a clear margin sits overhead.\n\nThe hanging lamp drops a hard pool on the felt, while the chips flash wherever the light touches them. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO05",
    title: "야란 원작 05 · 정보실 · LoRA 0.5",
    category: "야란",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat on the chair and the bodysuit with its high silver collar, the fur cape heaped across the desk. She pins a fourth thread to the map with one gloved finger.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA narrow office behind the teahouse with ledgers stacked to the ceiling. A map pinned through with three coloured threads, off the centre line; the back reads soft and flat.\n\nA green desk lamp lights the map from below, while the lamp glass glints again in the dark window. The highlight rests on the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO06",
    title: "야란 원작 06 · 여름 정자 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the pavilion stone; the stone step at her heels fixes the camera height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA thin summer overcoat in pale blue over the bodysuit, the fur cape loose around her elbows and low shoes on bare ankles. She sits on the bench with one leg crossed and fans herself slowly.\n\nHer mouth moves as if counting; her chin presses forward; her eyes stay low and calm.\n\nA lakeside pavilion where the heat has flattened the water. A fan lying open on the bench, a half step behind. Air opens above her.\n\nNoon light comes through the lattice in a hot grid. The lake throws the whole pavilion back at her. The brightest edge falls on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO07",
    title: "야란 원작 07 · 겨울 산길 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe fur cape drawn closed over a heavy blue coat, gloves on both hands and boots sunk deep in the snow. She waits on the path with her breath showing.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nA mountain path with snow banked high against a stone wall. A lantern hung from a pine branch, past her shoulder line. The top stays open and quiet.\n\nThe lantern burns small against the blue dusk. The snow returns it in a soft ring. The brightest edge falls on the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO08",
    title: "야란 원작 08 · 배 위 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 24mm lens, framing from the crown of her head to both boots with the wet deck beneath them; the rail at her waist fixes the camera height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat belted and the fur cape turned up at the collar, the bodysuit hidden beneath and boots braced on wet planks. She stands at the bow with one hand on the rail.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nThe deck of a river boat pushing through harbour fog. A coiled rope laid by the rail, off the centre line. The top register stays plain.\n\nThe fog turns the boat lamp into a wide pale disc, while the water below stays black and still. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO09",
    title: "야란 원작 09 · 등불 축제 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone street at the bottom, with the lantern line above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA dark blue coat with a high collar over the bodysuit, her hair pinned up and low shoes. She pauses under the lantern line with a skewer in one hand.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nA festival street where paper lanterns hang in rows over the stalls. A paper fish lantern knocked sideways, at the frame edge; the backdrop keeps its distance.\n\nLantern light comes down warm and uneven. The wet stones repeat the lanterns in pieces. The brightest edge falls on the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO10",
    title: "야란 원작 10 · 다실 창가 · LoRA 0.5",
    category: "야란",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 35mm lens, framing from the top of her hair to the middle of her thigh; the window frame above fixes the camera height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nGloves laid along the sill, the overcoat open and the bodysuit collar showing. She sits sideways on the window seat with one arm along the frame.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nThe window seat of the teahouse where the street noise arrives muffled. A folded newspaper beside a cup gone cold, off the centre line. The edges go quiet.\n\nMorning light comes through the paper window flat and white. The window paper glows from behind. The brightest edge falls on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO11",
    title: "야란 원작 11 · 연회 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the hall floor, the table edge at her waist carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA long dark gown with a slit at the ankle and a silver chain at the waist, heels. She stands with her back to the table and a glass held low.\n\nHer mouth stays closed and flat and her chin tips down; her eyes cut aside and return.\n\nA banquet hall with a long table and candles burned down to their cups, a wine glass marked with her lipstick inside her reach. The backdrop keeps its distance.\n\nThe candle flames climb the wall in slow waves, while the silver service holds the candles in a row. The highlight rests on the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO12",
    title: "야란 원작 12 · 훈련 마당 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the raked sand beneath them, the target frame at her hip carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nBodysuit worn alone with the sleeves cut away, the fur cape hung on a post and boots laced tight. She draws a practice bow to the cheek and holds it.\n\nHer mouth keeps a cool set while her chin presses forward and her eyes settle low.\n\nA walled practice yard with straw targets against the stone. An arrow half buried in the straw, at her near hip. The background stays undisturbed.\n\nLate sun rakes the yard from the west, while the whitewash of the wall throws the light back. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO13",
    title: "야란 원작 13 · 폐허 사당 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the temple grass at the bottom, with the broken beam above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat dusted pale and the fur cape grey with ash, her gloves cut at the fingers. She steps over the fallen beam with one hand out.\n\nHer mouth draws into a thin line; her chin dips a fraction; her eyes flick aside.\n\nA ruined shrine with the roof half gone and vines on the altar, a broken bell lying in the grass inside her reach. The top reads open and airy.\n\nGrey light falls through the broken roof in one column, and the wet stone altar shines in patches. The light catches the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO14",
    title: "야란 원작 14 · 밤 시장 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the bulb string above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat over the bodysuit, a short fur cape at her shoulders and heels that ring on the cobbles. She walks the lane with a furled umbrella at her side.\n\nHer mouth settles into stillness and her chin settles lower; her eyes drift aside.\n\nA night market lane of steaming stalls and hanging bulbs. A stack of bowls waiting at the counter, at her near hip. The back reads soft and flat.\n\nBare bulbs swing and throw moving shadows. The steam catches the bulb light and spreads it. The brightest edge falls on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO15",
    title: "야란 원작 15 · 새벽 강변 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the path stones at the bottom, with the pale sky above giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe fur cape over her shoulders and the coat unbuttoned, the bodysuit showing at the collar, low shoes. She walks the path with her hands loose and her chin lifted.\n\nHer mouth draws back from the teeth, chin angles over her shoulder, eyes wander a little.\n\nA riverside path at first light with the mist still on the water. A boat tied to a stone post, by her far heel. The backdrop keeps its distance.\n\nThe first light comes up the river in a long grey band, while the water carries the sky perfectly still. The highlight rests on the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANO16",
    title: "야란 원작 16 · 결전 후 · LoRA 0.5",
    category: "야란",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe cape torn at one shoulder and the overcoat gone, the bodysuit grey with dust and one glove missing. She sits on the parapet with a bandage wound round her forearm.\n\nHer mouth holds a faint disbelief, chin is held easily, eyes stay unreadable.\n\nA rooftop after the fight with the gravel torn up and one lamp still burning. A snapped bowstring lying in the gravel, a half step behind. The backdrop keeps its distance.\n\nThe last lamp holds a small orange circle, while broken glass on the gravel answers it. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-YELANB01",
    title: "야란 전투 01 · 활시위 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the frame opens on the top of her hair and closes at both boots with the rooftop gravel beneath them, the night sky above carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe fur cape snapping in the wind and the bodysuit dark against it, boots braced wide. She draws a great bow and a thread of water gathers along the arrowhead.\n\nHer mouth firms at the jaw line while her chin tips down and her eyes move slowly.\n\nA rooftop parapet looking down at the harbour lights. An arrow nocked and dripping, at the frame edge. The frame leaves room overhead.\n\nThe harbour lamps light the arrowhead, and the wet arrow shaft holds a bright line. The light catches the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB02",
    title: "야란 전투 02 · 생명의 실 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the cobbles at her boots carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nOvercoat streaming behind her, the silver seams of the bodysuit bright in the dark. She throws a glittering thread and is pulled through the gap it cuts.\n\nHer mouth curves with a private joke; her chin presses forward; her eyes hold level and quiet.\n\nA street between warehouses where the lamps have failed, a crate lid spinning on the stones between her and the lamp. The top reads open and airy.\n\nOne window above throws a square of light, while the puddles split it into shards. The highlight rests on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB03",
    title: "야란 전투 03 · 주사위 폭발 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the courtyard stone at the bottom, with the flagstones at her heels giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat gone and the bodysuit damp, the fur cape wound around her waist. She snaps her fingers and the dice burst into a ring of water.\n\nHer mouth barely shifts at all and her chin dips a fraction; her eyes narrow a fraction.\n\nA teahouse courtyard with the lanterns still lit. A table overturned in the middle of the flagstones, at her near hip. The upper band stays empty.\n\nLantern light catches the water hanging in the air, while the wet flagstones shine like glass. The highlight rests on the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB04",
    title: "야란 전투 04 · 물의 채찍 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet steps; the wet steps at her heels fixes the camera height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe cape off and the bodysuit soaked through, her hair flattened by the spray. She gathers the harbour water and lashes it out in a long whip.\n\nHer mouth shapes a silent syllable, her chin settles lower, and her eyes lift above the lens.\n\nThe harbour edge where the tide slaps at the steps. A rope ladder swinging loose, at her near hip; a clear margin sits overhead.\n\nA lantern on the moored ship swings beyond the rail, and the black water breaks the light into coins. The light catches her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB05",
    title: "야란 전투 05 · 급습 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the crate tops, the beam end at her hip carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nBodysuit zipped to the throat and the gloves black, the fur cape left hanging on the beam. She drops from the beam with the bow already drawn.\n\nHer mouth lifts into something almost kind, chin angles over her shoulder, eyes drop and return.\n\nA warehouse of stacked crates with a beam running the length of the roof, a rope still swinging from the beam at the frame edge. The top reads open and airy.\n\nA work lamp on the floor throws everything upward, and the tin roof takes the light in a dull sheet. The light catches the die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB06",
    title: "야란 전투 06 · 부두 연사 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the wet boards beneath them, the boards at her boots carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe overcoat torn at the hem and the cape grey with salt, boots planted apart. She looses a volley of water arrows into the fog.\n\nHer mouth relaxes by a degree, chin is held easily, eyes settle on the lens.\n\nThe end of the pier where the fog has come in thick. A fallen cargo hook on the boards, by her far heel. The top reads open and airy.\n\nA lighthouse beam sweeps through the fog, while the wet boards catch each pass of it. The highlight rests on her die. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB07",
    title: "야란 전투 07 · 실로 묶기 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the crate at her hip giving the lens its height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe cape gone and the bodysuit silvered with rain, her gloves on and her hair wet. She closes her fist and the threads snap tight across the alley.\n\nHer mouth holds a thin frown; her chin tips down; her eyes settle past the frame.\n\nA narrow alley where laundry lines cross overhead. A torn shirt hanging from one line, between her and the lamp. The backdrop keeps its distance.\n\nA lamp at the alley mouth lights one wall, while the wet stone holds the lamp in a blade. The highlight rests on the dice. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-YELANB08",
    title: "야란 전투 08 · 마지막 패 · LoRA 0.5",
    category: "야란",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야란",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet street, the rain above carrying the lens height.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nThe bodysuit torn at one knee and the coat hanging from one shoulder, the fur cape held in her hand. She stands with the bow lowered and her breath clouding.\n\nHer mouth stays pursed and still, chin presses forward, eyes stay steady and cold.\n\nA rain-soaked street with the fight over and the water still running in the gutter. A dropped knife lying in the gutter, inside her reach. Depth thins out behind her.\n\nDawn light comes grey through the thinning rain, and the road shines with the whole blank sky. The light catches her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNO01",
    title: "한운 원작 01 · 월해정 회랑 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, an 85mm lens, framing from the top of her hair to the middle of her thigh; the floor boards at her heels fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe black and ivory gown with emerald crane-wing lapels and the two feathered coattails, black stockings and heeled shoes. She pauses at the scroll rack with one hand on a rolled map.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nA pillared corridor of Yuehai Pavilion with scroll racks along the wall, an ink stone still wet on the side table inside her reach. Empty air holds the upper third.\n\nAfternoon light falls between the pillars in bars, while the polished floor carries the pillars downward. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO02",
    title: "한운 원작 02 · 절벽 정자 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the pavilion stone; the pavilion roof above fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe full gown with the gold cloud embroidery showing and the coattails lifting, sheer black stockings above her shoes. She stands at the pavilion edge with her sleeves crossed.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA stone pavilion on a cliff above a sea of clouds. A chess board left mid-game on the stone table, past her shoulder line; a clear margin sits overhead.\n\nCloudlight comes up from below and fills the pavilion. The wet stone floor holds a white sky. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO03",
    title: "한운 원작 03 · 기계 서재 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the desk corner at her waist fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nSleeves drawn back by a cord, the sheer back panel dark against the shelves and heeled shoes. She turns a small brass gear between her fingers.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nA study where brass mechanisms sit on every shelf, a half-open gear casing on the desk inside her reach. The top register stays plain.\n\nA lamp under a glass dome lights the desk, and the brass parts throw small rings of light. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO04",
    title: "한운 원작 04 · 공방 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the workshop floor at the bottom, with the shavings at her shoes giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown worn under a dark leather apron, the coattails pinned back and heavy shoes. She fits a strut into a small frame on the bench.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA workshop of half-built mechanisms with tools on a pegboard, a blueprint held down by a stone a half step behind. The background stays undisturbed.\n\nA high window drops one white square on the bench. The polished brass takes the square and bends it. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO05",
    title: "한운 원작 05 · 다실 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the hanging scroll above giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nCollar crossed high and the sleeves pooled at her wrists, her glasses folded on the tray. She pours from the kettle with her head bent.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA tea room with a kettle set on the brazier. Three cups arranged in a row, at the frame edge. The background stays undisturbed.\n\nThe brazier warms the room from below. The kettle lid holds one bright point. The brightest edge falls on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO06",
    title: "한운 원작 06 · 산길 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the wet stone path beneath them at the bottom, with the rock at her hip giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale travelling cloak over the gown, the crane feather bright in her bun and boots on the wet stone. She walks the path with the staff held loose.\n\nHer mouth moves as if counting; her chin presses forward; her eyes stay low and calm.\n\nA mountain path between pines with the mist still low. A walking staff leaning on a rock, at her near hip. The distance reads light and open.\n\nThe mist spreads the light evenly and softly, and the puddles hold the pine tops. The light catches her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO07",
    title: "한운 원작 07 · 구름 위 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bare rock at the bottom, with the rock lip at her shoes giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown open at the back with the sheer panel showing, the coattails streaming wide and heeled shoes on stone. She stands at the very edge with her arms half raised.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nA ledge above a sea of clouds with the wind coming up. A loose feather turning on the rock, off the centre line. The far depth drops away.\n\nThe sun sits above the clouds and floods the ledge, while the cloud sea throws white light up her dress. The highlight rests on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO08",
    title: "한운 원작 08 · 비 오는 처마 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet steps; the pillar base at her hip fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown under a thin over-robe with the coattails gathered in one hand, dark stockings and low shoes. She waits under the eave with the umbrella furled.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nA temple eave where the rain runs off in a curtain. An umbrella leaning against the pillar, off the centre line. The upper band stays empty.\n\nThe rain makes the daylight grey and close, while the wet steps mirror the pillars. The highlight rests on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO09",
    title: "한운 원작 09 · 여름 연못 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wooden walkway at the bottom, with the rail at her hip giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nSleeves tied back and the front panel loosened, flat cloth shoes and bare ankles. She crouches at the pond edge with one hand in the water.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nA lotus pond with a low wooden walkway, a dragonfly resting on the rail inside her reach. Air opens above her.\n\nThe sun comes through the willow in flecks. The pond returns the willow in a green sheet. The brightest edge falls on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO10",
    title: "한운 원작 10 · 설산 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the snow beneath them at the bottom, with the white ridge line above giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA fur-lined cloak over the gown, the crane feather pinned tight and fur boots. She stands against the wind with the cloak held closed.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nA snow field below a ridge with the wind cutting across it. A marker pole leaning in the drift, off the centre line; air opens above her.\n\nFlat snowlight comes from every side at once. The ice crust glitters along the drift. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO11",
    title: "한운 원작 11 · 등불 거리 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone street at the bottom, with the stones at her shoes giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA plain dark coat over the gown to pass unnoticed, the coattails hidden and low shoes. She stops at a stall with a lantern held up.\n\nHer mouth stays closed and flat and her chin tips down; her eyes cut aside and return.\n\nA festival street of paper lanterns and sweet stalls, a paper crane dropped on the stones by her far heel. Empty air holds the upper third.\n\nThe lanterns warm the street from above. The wet stones carry the lanterns in soft dots. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO12",
    title: "한운 원작 12 · 마을 담장 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the wall top at her hip giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown with the coattails off and the sleeves wide, the crane feather loose and heeled shoes dusty. She sets the carved bird on the wall with one hand.\n\nHer mouth warms into an answer, her chin presses forward, and her eyes settle low.\n\nA village yard with a low wall and a swept doorstep, a carved wooden bird left on the wall by her far heel. The top reads open and airy.\n\nLate afternoon sun lies along the wall, and the whitewash gives the light back. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO13",
    title: "한운 원작 13 · 배 위 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the wet deck beneath them, the mast above carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown under an oiled travelling coat, the coattails pinned up and boots on the wet deck. She stands by the mast with the wind in her sleeves.\n\nHer mouth draws into a thin line; her chin dips a fraction; her eyes flick aside.\n\nA ferry crossing a wide river with the sail half down. A coil of rope by the mast, at her near hip; the background stays undisturbed.\n\nThe river light comes level and bright, while the water breaks it into a thousand pieces. The highlight rests on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO14",
    title: "한운 원작 14 · 달밤 정원 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the raked gravel; the gravel at her shoes fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nOuter layer off and the sheer back catching the moon, dark stockings and heeled shoes. She stands with her face lifted and her glasses off.\n\nHer mouth settles into stillness and her chin settles lower; her eyes drift aside.\n\nA courtyard garden under a full moon with a stone basin. Her glasses set on the basin rim, between her and the lamp. The background stays undisturbed.\n\nThe moon lays a cold even light on the gravel. The basin holds the moon perfectly still. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO15",
    title: "한운 원작 15 · 시장 노점 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the stall edge at her hip giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown with a short jacket over it and the sleeves rolled, heeled shoes on the boards. She turns the crank of a small bird with two fingers.\n\nHer mouth presses thin for a moment, chin angles over her shoulder, eyes wander a little.\n\nA market stall of small mechanical toys with a hand-cranked bird. A crank handle turning on its own, past her shoulder line; the backdrop keeps its distance.\n\nDaylight comes through the awning in stripes. The tin toys flash in a row. The brightest edge falls on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNO16",
    title: "한운 원작 16 · 결전 후 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 28mm lens, framing from the crown of her head to both boots with the cliff grass beneath them; the grass at her shoes fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown torn at one sleeve and the coattails scorched, the crane feather bent and boots scuffed. She sits on the rock with her sleeves pushed up.\n\nHer mouth draws back from the teeth; her chin is held easily; her eyes stay unreadable.\n\nA cliff rock after the fight with the wind still pulling at the grass, a broken mechanism smoking on the stone by her far heel. The top stays open and quiet.\n\nThe first clean light comes through the broken cloud, and the wet rock shines along its cracks. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-XIANYUNB01",
    title: "한운 전투 01 · 학의 도약 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the bare rock; the rock at her shoes fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown streaming with the coattails spread like wings, sheer stockings and heeled shoes. She springs from the rock with a crane white shape breaking around her.\n\nHer mouth firms at the jaw line while her chin tips down and her eyes move slowly.\n\nA cliff edge with the cloud sea below, a scatter of loose feathers in the air at the frame edge. The top stays open and quiet.\n\nThe cloudlight flares as she leaves the ground. The cloud sea brightens under her. The brightest edge falls on the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB02",
    title: "한운 전투 02 · 풍익의 부채 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stone at the bottom, with the flagstones at her shoes giving the lens its height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nSleeves thrown wide and the sheer back bright, the coattails whipping. She sweeps one arm and a fan of wind feathers cuts across the yard.\n\nHer mouth curves with a private joke; her chin presses forward; her eyes hold level and quiet.\n\nA courtyard with the banners torn from their poles, a banner wrapping a pillar at her near hip. Empty air holds the upper third.\n\nWind-driven dust crosses the light in streaks. The wet stone answers in dull flashes. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB03",
    title: "한운 전투 03 · 표류운파 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the cracked stone beneath them, the cloud valley above carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nFront panel torn and the coattails flung up, boots planted. She drives a palm down and a wave of wind bursts from the ledge.\n\nHer mouth keeps a cool set and her chin dips a fraction; her eyes narrow a fraction.\n\nA mountain ledge above a valley of cloud, a stone lantern cracked by the shock at her near hip. A clear margin sits overhead.\n\nThe strike lights the cloud from within, and the cloud glows like a lamp. The light catches the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB04",
    title: "한운 전투 04 · 별바구니 · LoRA 0.5",
    category: "한운",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to mid-thigh, above the knee; the basket above fixes the camera height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nSleeves bound back and the coattails out of the way, heeled shoes dusty. She holds one hand over the hovering basket as it spins.\n\nHer mouth shapes a silent syllable, her chin settles lower, and her eyes lift above the lens.\n\nA field behind a broken wall where the fighting has stopped, a small brass basket hovering at her shoulder a half step behind. The back reads soft and flat.\n\nThe little mechanism throws a soft blue light, and the brass shell mirrors the lantern. The light catches her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB05",
    title: "한운 전투 05 · 학 비행 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the empty air, the cloud bank at her waist carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown flattened by the wind and the coattails trailing, sheer stockings and heeled shoes. She dives with her arms back and a white crane shape closing around her.\n\nHer mouth parts and closes again, chin angles over her shoulder, eyes drop and return.\n\nThe open sky above a mountain ridge. A feather drifting past the lens, at her near hip. The far depth drops away.\n\nThe sun rides the top of the cloud bank, and the cloud throws white light up at her. The light catches the feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB06",
    title: "한운 전투 06 · 구름 회오리 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paving stone, the whirl above carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nCollar open and one sleeve torn at the cuff, the crane feather loose. She turns her wrist and a column of wind lifts the plaza dust.\n\nHer mouth stays quietly closed, her chin is held easily, and her eyes settle on the lens.\n\nA plaza where the wind has picked up every loose thing, a torn paper lantern circling in the air inside her reach. The edges go quiet.\n\nDust and paper cut the light into pieces. The fountain water rises against the wind. The brightest edge falls on her feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB07",
    title: "한운 전투 07 · 바람 방벽 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the pass floor, the pass floor at her shoes carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nOuter layer gone and the sheer back dark, heeled shoes braced. She sets her palms forward and a wall of wind holds the pass.\n\nHer mouth holds a faint disbelief and her chin tips down; her eyes settle past the frame.\n\nA narrow pass where the enemy has closed in. A spear head buried in the rock, by her far heel. The frame leaves room overhead.\n\nA hard light comes down the pass mouth, while the rock keeps a thin wet line. The highlight rests on the pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-XIANYUNB08",
    title: "한운 전투 08 · 착지 · LoRA 0.5",
    category: "한운",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "한운",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the scorched earth, the crater rim at her waist carrying the lens height.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nThe gown grey with dust and the coattails dragging, the crane feather still in place. She rises from a crouch with one hand on the ground.\n\nHer mouth stays pursed and still, chin presses forward, eyes stay steady and cold.\n\nA crater of cloud and dust where she has landed. A ring of scorched grass, inside her reach; the headroom breathes.\n\nThe cloud above her thins into plain daylight. The damp earth shines in a ring. The brightest edge falls on her pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V103-ZANIO01",
    title: "젠니 원작 01 · 은행 창구 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the grille at her hip fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nHer white high-collared shirt with gold buttons and the red tie, the black chest straps over it and a black jacket on the chair. She stamps a ledger with one gloved hand.\n\nHer mouth holds a small private smile; her chin dips a fraction; her eyes hold steady and level.\n\nA bank hall of marble counters and brass grilles, a ledger open with a gold pen across it inside her reach. The background stays undisturbed.\n\nHall light comes down from a high glass ceiling. The marble counter shows it long and pale. The brightest edge falls on the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO02",
    title: "젠니 원작 02 · 금고 복도 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the vault floor, the floor at her heels carrying the lens height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nShirt and chest straps under the buttoned jacket, the key earring bright, heels on the steel floor. She checks a box number against a scrap of paper.\n\nHer mouth stays level and unreadable; her chin settles lower; her eyes fix the distance.\n\nA vault corridor with deposit boxes on both walls. A box door left swinging, inside her reach; a clear margin sits overhead.\n\nA caged lamp runs a line of light down the corridor. The steel boxes keep a dull sheen. The brightest edge falls on her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO03",
    title: "젠니 원작 03 · 사무실 야근 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 28mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the lamp above giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nSleeves rolled to the elbow and the tie loosened, the straps over it and her heels still on. She signs a form with the pen held tight.\n\nHer mouth keeps a dry amusement while her chin angles over her shoulder and her eyes follow a slow line.\n\nAn office at night with a single desk lamp and stacks of claims, a calculator and a cup ring on the blotter off the centre line. The back reads soft and flat.\n\nThe lamp lights only the desk, while the window behind her holds the city in dots. The highlight rests on the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO04",
    title: "젠니 원작 04 · 라구나 거리 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the cobbles at her heels giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe white shirt and chest straps under the black jacket, the tail curling behind her and heels on the cobbles. She walks the street with a folder under one arm.\n\nHer mouth lifts at one corner; her chin is held easily; her eyes hold level and far.\n\nA Ragunna street with carnival banners overhead. A dropped mask on the cobbles, a half step behind; the background stays undisturbed.\n\nLate sun comes down between the tall houses. The wet cobbles carry the banners in colour. The brightest edge falls on her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO05",
    title: "젠니 원작 05 · 부두 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet quay at the bottom, with the mast above giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe jacket off and the shirt sleeves rolled, the straps showing and heels on the wet stone. She stands at the quay edge with one hand on the mooring rope.\n\nHer mouth turns down and recovers, chin tips down, eyes drift down and aside.\n\nA harbour with gondolas tied along the quay. A rope coiled on the bollard, by her far heel. Air opens above her.\n\nThe water light comes up under the boats. The canal breaks it into rings. The brightest edge falls on the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO06",
    title: "젠니 원작 06 · 카페 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt buttoned high and the straps over it, the jacket over the chair and her gloves off. She reads a receipt with her chin on one hand.\n\nHer mouth draws into a thin line, her chin presses forward, and her eyes stay low and calm.\n\nA cafe with a red awning and small round tables. A cup and a folded receipt, between her and the lamp. The background stays undisturbed.\n\nThe awning turns the daylight red, and the table top holds a red sheen. The light catches her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO07",
    title: "젠니 원작 07 · 옥상 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop tiles at the bottom, with the rooftop at her heels giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe jacket open over the shirt and chest straps, the tie loose, heels on the tiles. She stands with her back to the bells and her hands in her pockets.\n\nHer mouth holds a tired curve, her chin dips a fraction, and her eyes rest downward.\n\nA rooftop at dusk with the chimneys and the bells beyond. A drying line strung between pipes, at the frame edge. The top reads open and airy.\n\nThe dusk gives a low orange band, and the tiles hold it in a dull line. The light catches the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO08",
    title: "젠니 원작 08 · 비 오는 골목 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet stones at the bottom, with the crate at her hip giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe jacket over her head and the shirt soaked at the collar, the straps dark with water. She runs the alley with the jacket held up.\n\nHer mouth sets in a level line, her chin settles lower, and her eyes meet the viewer squarely.\n\nA narrow alley where the rain comes off the roofs in strings. A crate of bottles under the eave, at the frame edge. Empty air holds the upper third.\n\nThe rain turns the alley light to a smear, while the stones hold the light in pieces. The highlight rests on her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO09",
    title: "젠니 원작 09 · 서류 보관실 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 28mm lens, framing from the crown of her head to the middle of her thigh; the lamp bracket above fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nShirt sleeves pushed up and the straps bright, the jacket hung on the shelf end. She lifts a deed from the box with both hands.\n\nHer mouth turns up at the corner; her chin angles over her shoulder; her eyes fix the middle distance.\n\nAn archive lit by brass lamps with deed boxes on the shelves. A deed box with its seal broken, at the frame edge. The upper band stays empty.\n\nThe brass lamps throw small warm pools, while the box brass holds each pool. The highlight rests on the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO10",
    title: "젠니 원작 10 · 연회 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the banquet carpet, the carpet at her heels carrying the lens height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nA long black coat dress with the family pin at the collar and the straps beneath, heels. She stands behind a chair with a glass held low.\n\nHer mouth settles into patience and her chin is held easily; her eyes slide to the bright side.\n\nA Montelli banquet with a long table and tall candlesticks, a wine glass with a red ring on the cloth at her near hip. The top stays open and quiet.\n\nCandles light the room in a low gold, while the silver covers hold the flames. The highlight rests on her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO11",
    title: "젠니 원작 11 · 겨울 거리 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the salted street beneath them at the bottom, with the lamps above giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nA heavy black coat with a red scarf over the shirt and chest straps, gloves on and boots. She waits by the shop door with her collar up.\n\nHer mouth stays closed and flat and her chin tips down; her eyes cut aside and return.\n\nA winter street with salt on the stones and the lamps lit early, a scarf end caught under a door by her far heel. The edges go quiet.\n\nThe lamps come on in the cold blue, and the salt shines between the stones. The light catches the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO12",
    title: "젠니 원작 12 · 여름 차림 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to mid-thigh, above the knee; the fan above fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe white shirt with the sleeves rolled and the tie off, the straps loose and the collar open. She leans back with a cold drink against her wrist.\n\nHer mouth warms into an answer, her chin presses forward, and her eyes settle low.\n\nA courtyard cafe with the chairs in shade. A fan turning overhead, at the frame edge. The backdrop keeps its distance.\n\nThe shade is cool and the sun beyond is white, and the glass table shows the fan turning. The light catches her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO13",
    title: "젠니 원작 13 · 훈련 마당 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the yard dust beneath them at the bottom, with the shield at her hip giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nSleeves cut away and the straps tight, the jacket on the rack and boots. She sets her feet and raises the practice shield.\n\nHer mouth shapes a silent syllable, chin dips a fraction, eyes flick aside.\n\nA training yard behind the bank with a shield rack. A wooden practice shield on the ground, inside her reach. The headroom breathes.\n\nThe sun stands high and throws short shadows, while the shield face catches a white glare. The highlight rests on the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO14",
    title: "젠니 원작 14 · 성당 광장 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the square steps; the bell tower above fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe jacket buttoned and the shirt collar high, the straps under it and the tail still, heels. She climbs the steps with a folder held against her chest.\n\nHer mouth settles into stillness and her chin settles lower; her eyes drift aside.\n\nA cathedral square with the bells hanging still. A pigeon taking off from the steps, at her near hip; the background stays undisturbed.\n\nThe bell bronze throws the light across the square, while the door brass holds a bright line. The highlight rests on her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO15",
    title: "젠니 원작 15 · 새벽 계단 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the stone steps; the pale sky above fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt untucked and the jacket over one arm, the straps showing and her feet bare. She sits on the steps with her heels beside her.\n\nHer mouth presses thin for a moment, chin angles over her shoulder, eyes wander a little.\n\nThe bank steps at dawn with the street still empty, a newspaper on the bottom step at her near hip. The top register stays plain.\n\nThe first light comes across the empty street, and the polished rail carries it. The light catches the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIO16",
    title: "젠니 원작 16 · 결전 후 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe jacket gone and the shirt torn at the shoulder, the tie wrapped twice around her right arm. She stands with her knuckles split and her breath hard.\n\nHer mouth holds a faint disbelief, chin is held easily, eyes stay unreadable.\n\nA street after the fight with a cart overturned and smoke rising. The tie unwound and dark at the end, between her and the lamp; a clear margin sits overhead.\n\nA fire behind the smoke lights her from one side, while the wet stones carry the fire. The highlight rests on her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V103-ZANIB01",
    title: "젠니 전투 01 · 방패 반격 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the dust above carrying the lens height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nShirt open at the cuffs and the straps bright, the jacket gone and heels planted. She catches a blow on the shield and turns it aside.\n\nHer mouth firms at the jaw line while her chin tips down and her eyes move slowly.\n\nA street where the paving has been driven up. A broken spear at the shield rim, between her and the lamp; the headroom breathes.\n\nThe impact lights her shield from the front, and the stones throw it back. The light catches the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB02",
    title: "젠니 전투 02 · 대검 전개 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the dry basin stone; the dry basin at her heels fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nCollar open and the straps tight, the tail lashing and heels braced. She wrenches the shield open into a broadblade.\n\nHer mouth curves with a private joke; her chin presses forward; her eyes hold level and quiet.\n\nA plaza where the fountain has gone dry. The shield edge splitting into a blade, between her and the lamp. Empty air holds the upper third.\n\nGold light runs along the new edge, while the dry stone shows the gold. The highlight rests on her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB03",
    title: "젠니 전투 03 · 황금 각성 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the glass-strewn pavement; the shop floor at her heels fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt torn at both sleeves and the straps bright, the choker studded with gold. She stands with her hair lifting and gold light at the tips.\n\nHer mouth keeps a cool set and her chin dips a fraction; her eyes narrow a fraction.\n\nA street of broken shopfronts with gold light on the glass. A shop sign hanging by one bolt, inside her reach; the backdrop keeps its distance.\n\nGold light comes off her horns and hair, and the broken glass returns it in shards. The light catches the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB04",
    title: "젠니 전투 04 · 마지막 일격 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the torn cobbles; the crater rim at her heels fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt grey with dust and the tie gone, one strap cut through. She drives the blade down into the square and the ground shakes.\n\nHer mouth opens with a sharp breath, chin settles lower, eyes lift above the lens.\n\nA square where the cobbles have been thrown into the air. A crater ringed with dust, past her shoulder line; the top reads open and airy.\n\nThe impact flash lights the square white, and the wet stones hold the flash. The light catches her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB05",
    title: "젠니 전투 05 · 방벽 · LoRA 0.5",
    category: "젠니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the wave above giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt soaked and the straps dark, the jacket gone and one glove lost. She holds the shield forward and a wall of light spreads from it.\n\nHer mouth warms as it closes, chin angles over her shoulder, eyes drop and return.\n\nA quay where the water has risen over the edge. A barrel floating past the bollard, by her far heel. The top reads open and airy.\n\nThe wave front takes the light grey, while the water face shows the sky. The highlight rests on the key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB06",
    title: "젠니 전투 06 · 돌진 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the stall edge at her hip giving the lens its height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt and chest straps with the sleeves full, the tail streaming and heels hammering the cobbles. She drives forward with the shield leading and the stalls going over.\n\nHer mouth draws back from the teeth, chin is held easily, eyes settle on the lens.\n\nA street between market stalls with the awnings torn. A stall wheel spinning loose, by her far heel. The far depth drops away.\n\nDaylight comes through the torn awnings in strips, and the wet cobbles flicker with it. The light catches her key. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB07",
    title: "젠니 전투 07 · 회전 베기 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the courtyard stone, the empty air above carrying the lens height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nShirt sleeves rolled past the elbow and the straps bright, her hair loose and the tail out. She turns once and the blade sweeps a full circle.\n\nHer mouth relaxes by a degree, chin tips down, eyes settle past the frame.\n\nA courtyard where the fountain jet has been cut off, a stone basin cracked across at her near hip. The edges go quiet.\n\nThe blade edge draws a gold arc through the air, while the wet stone shows the arc. The highlight rests on the earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V103-ZANIB08",
    title: "젠니 전투 08 · 여파 · LoRA 0.5",
    category: "젠니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "젠니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, zani, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the rubble; the blade at her hip fixes the camera height.\n\nAn anime illustration of Zani, a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone. A tall strong frame with long limbs. The black leather chest straps across her collarbone are her own signature pieces on every card. She is Zani from Wuthering Waves. Her palette stays white, black and crimson. 1.2::an oval pale face, slitted dark red eyes and black ram-like horns stay exactly the same::\n\nThe shirt open at the collar and the straps hanging, the tail low and her heels in the dust. She leans on the blade with her head down and her shoulders rising.\n\nHer mouth holds a thin frown; her chin presses forward; her eyes stay steady and cold.\n\nA ruined gate where the smoke is clearing. The blade resting point-down in the rubble, past her shoulder line; the frame leaves room overhead.\n\nThe smoke thins and plain daylight returns. The wet rubble shines. The brightest edge falls on her earring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
