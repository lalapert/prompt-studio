// 카라 애니메(v102) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v102.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-11): 설계안 2차 PR 1배치 — 캐릭터 6명 × 24장 = 144장.
// A 전투 주력형 4명(원작·스킨 16 + 전투 8), B 전투 참여형 1명(20 + 4), C 비전투·분위기형 1명(24 + 0).
// 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전에서만 뽑는다. 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V102_WORKS = [
  {
    title: "체인소 맨",
    anime: [
  {
    id: "KA-V102-MAKIMAO03",
    title: "마키마 원작 03 · 공안 정장 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the drawer handle at her hip giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black public-safety suit jacket buttoned over a cream shirt, a thin black tie and the black choker at her throat. She stands at the far end of the desk with one hand flat on a closed folder.\n\nHer mouth stays gently closed; her chin lifts to the light; her eyes slide toward the light.\n\nA public-safety office with filing cabinets along one wall and a city map behind glass. A stamped report lying open on the blotter, by her right heel. A calm margin sits above her.\n\nGrey daylight comes in flat through the blinds, and the desk lamp lays a warm pool on the blotter. The light catches the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO04",
    title: "마키마 원작 04 · 흰 코트 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet asphalt, the kerb at her heels carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA long white coat worn open over the black suit, the cream shirt buttoned to the collar and black leather shoes. She walks the taped line of the street with both hands in her coat pockets.\n\nHer mouth opens a little on a word while her chin swings toward the sound and her eyes cut sideways and back.\n\nA city street taped off at both ends with a squad car angled across the lane. A traffic cone tipped over on the asphalt, at the frame boundary. The frame leaves her headroom.\n\nGrey overcast light lies flat on the asphalt, while the car roof doubles the whole sky in one sheet. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO05",
    title: "마키마 원작 05 · 야근 수트 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the crown of her head to a point just above her knees; the lamp shade above fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit jacket hung on the chair back, a cream shirt with the tie pulled loose and the cuffs turned back. She leans over the blotter with a pen marking a line of a report.\n\nHer mouth curves with a trace of irony, chin angles over her shoulder, eyes settle out of sight.\n\nThe corner of the office where the lamp burns over a stack of reports, a pen left uncapped beside the blotter within a hand of her. The distance stays undisturbed.\n\nThe desk lamp throws one warm cone into the dark, and the window behind her keeps a cold grey square. The light catches the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO06",
    title: "마키마 원작 06 · 검은 터틀넥 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the dark ceiling above giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA fine black turtleneck tucked into charcoal trousers, a narrow belt at her waist and low black shoes. She sits with one ankle crossed over the other and her hands folded in her lap.\n\nHer mouth flattens and recovers and her chin turns from the glare; her eyes flick aside and back.\n\nA small repertory cinema with worn velvet seats and a blank screen glowing at the front. A half-finished bag of popcorn on the armrest, at the frame boundary; the upper band stays plain.\n\nThe screen spills a soft white light down the rows, while the aisle light beads along the seat backs. The highlight rests on her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO07",
    title: "마키마 원작 07 · 크림 니트 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gravel path at the bottom, with the bench rail at her hip giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA cream cable-knit sweater over a collared shirt, dark straight trousers and brown leather shoes. She rests one hand on the bench rail and looks down the path.\n\nHer mouth warms into a small smile while her chin lifts with her breath and her eyes drift past her shoulder.\n\nA city park with a low iron fence and a bench of grey slats under bare plane trees, a stray dog sitting at a polite distance a stride behind her. The far depth reads soft and flat.\n\nLate daylight comes through the plane trees in pieces. The iron fence holds a thin bright line. The brightest edge falls on the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO08",
    title: "마키마 원작 08 · 검은 원피스 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the polished floor; the chair back beside her knee fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black high-collared dress belted at the waist, sheer dark tights and black heels. She pauses at the door with her fingers still on the handle.\n\nHer mouth bites down on a smile while her chin settles square to the lens and her eyes wander toward the sound.\n\nA briefing room with a long table of grey folders and blinds cutting the light into bars, a chipped mug beside the ashtray within a hand of her. The upper band stays plain.\n\nBars of daylight stripe the table edge, while the pulled-down screen keeps a pale sheet of light. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO09",
    title: "마키마 원작 09 · 검은 트렌치 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paving stones, the lamp post at her shoulder carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black trench coat belted at the waist over the suit, the collar turned up and black gloves drawn tight. She waits under the lamp with one glove straightened at the wrist.\n\nHer mouth curves as though at a private joke, chin lifts to the light, eyes stay unreadable.\n\nA street corner under a street lamp with the shop shutters pulled down. A folded newspaper wedged under the lamp post, between her and the light. The edges settle into silence.\n\nOne lamp lights the corner and the rest goes blue, and the shutter metal keeps a dull shine. The light catches the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO10",
    title: "마키마 원작 10 · 재킷 벗은 셔츠 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, an 85mm lens, framing from the top of her hair to a point just above her knees; the map frame at her waist fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA cream shirt with linked cuffs and a small black tie, the suit jacket folded over one arm. She stands at the map with her free hand lifted to a marked street.\n\nHer mouth holds a small level smile and her chin swings toward the sound; her eyes hold a point far off.\n\nThe wall of the office where a city map hangs pinned behind glass, a box of map pins left on the sill just past her elbow. The back plane falls away quiet.\n\nCool daylight comes off the glass of the map, while the map glass throws a pale copy of the room. The highlight rests on her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO11",
    title: "마키마 원작 11 · 가죽 장갑 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, an 85mm lens, framing from the crown of her head to a point just above her knees; the tabletop at her waist fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black single-breasted suit with a black leather glove on her right hand and the choker at her throat. She lays one gloved finger on the folder at the head of the table.\n\nHer mouth tightens and eases again and her chin angles over her shoulder; her eyes hold level and calm.\n\nA briefing room at the head of the table with the blind slats drawn low, a folder squared at the table head just past her elbow. Space opens over her head.\n\nDim daylight comes through the drawn blinds, and the tabletop carries a long grey reflection. The light catches the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO12",
    title: "마키마 원작 12 · 반소매 셔츠 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 50mm lens, framing from the top of her hair to both shoes and a strip of the dry asphalt; the kerb at her heels fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA short-sleeved cream shirt with the collar open and the tie left off, black trousers and a slim watch. She stands at the kerb with her arms folded and her weight on one hip.\n\nHer mouth eases into a faint smirk, her chin turns from the glare, and her eyes narrow against the glare.\n\nA sunlit kerb where the traffic passes close and the shop fronts stand open, a crate of bottles stacked by the door within a hand of her. The frame leaves her headroom.\n\nHard summer sun stands overhead and throws short shadows, while the shop glass gives back a white glare. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO13",
    title: "마키마 원작 13 · 롱스커트 수트 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the office carpet; the ceiling panel above fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black suit with a long straight skirt, a cream blouse and the tie knotted close, black pumps. She settles onto the desk corner with both hands folded over one knee.\n\nHer mouth keeps its own counsel and her chin lifts with her breath; her eyes lift past the camera.\n\nA desk in the office with the drawer half open and a blotter worn at the edge. A fountain pen lying across the blotter, within a hand of her. Empty air fills the top third.\n\nAfternoon light comes in across the desk, while the desktop varnish keeps a small warm shine. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO14",
    title: "마키마 원작 14 · 스웨터 칼라 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the counter top at her waist carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black crew-neck sweater over a white collared shirt, the collar showing at her neck, dark trousers and plain shoes. She holds a ticket between two fingers at the counter.\n\nHer mouth keeps a steady unconcerned set and her chin settles square to the lens; her eyes drop to her wrist.\n\nThe cinema lobby with a lit poster case and a ticket counter of dark wood. A torn ticket stub on the counter, at the frame boundary; the distance stays undisturbed.\n\nThe poster case throws a bright rectangle on the carpet. The counter glass keeps a thin gold edge. The brightest edge falls on her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO15",
    title: "마키마 원작 15 · 겨울 코트 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the paving stones beneath them at the bottom, with the paving at her heels giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA charcoal wool coat with a grey scarf wound once at the throat, black trousers and leather boots. She walks the railing with one hand trailing just above it.\n\nHer mouth settles into a considering line, chin lifts to the light, eyes settle on the lens.\n\nA riverside walk with a steel railing and a barge pushing downstream, a fishing float snagged on the rail in the open middle. The distance stays undisturbed.\n\nLow winter light stretches along the water, and the river carries a long pale band of sky. The light catches the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO16",
    title: "마키마 원작 16 · 피 묻은 셔츠 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the kerb at her heels giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit with the jacket gone, the cream shirt spotted dark at one cuff and the tie hanging loose. She wipes her knuckles on a folded handkerchief and looks up the empty lane.\n\nHer mouth gives away only a trace, chin swings toward the sound, eyes settle beyond the frame.\n\nAn empty lane after a cordon has been rolled back with tape hanging loose, a dropped radio lying in the gutter just past her elbow. The air above stays open.\n\nThe overcast light stays flat and shadowless, while the wet asphalt keeps a grey sheen. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO17",
    title: "마키마 원작 17 · 만년필 · LoRA 0.5",
    category: "마키마",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the blind housing above giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit with the jacket off and the cream shirt buttoned high, the pen clipped at her breast pocket. She stands at the blinds with one slat lifted between two fingers.\n\nHer mouth turns up at the very edge, her chin angles over her shoulder, and her eyes hold steady and cool.\n\nThe window wall of the office with the blinds drawn to a thin line. A black fountain pen clipped at her pocket, between her and the light. The frame leaves her headroom.\n\nA thin blade of daylight cuts across the blinds. The blind slats return it in bright lines. The brightest edge falls on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAO18",
    title: "마키마 원작 18 · 이브닝 실크 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the stone steps; the railing at her waist fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black silk blouse with a high collar under the choker, a long black skirt and low heels. She stands at the railing with her hands behind her and her chin lifted.\n\nHer mouth widens slightly, chin turns from the glare, eyes travel slowly sideways.\n\nThe riverside railing at dusk with the far bank going soft in haze. A moored boat knocking against the steps, by her right heel. The frame leaves her headroom.\n\nThe last light lies along the water in one band, and the railing keeps a thin line of it. The light catches her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MAKIMAB01",
    title: "마키마 전투 01 · 지배의 사슬 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the rooftop gravel, the night sky above carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black suit with the sleeves pushed to the elbow and the cream shirt open at the collar. She raises one hand and a blood-red chain uncoils from her fingertips across the night air.\n\nHer mouth turns down for a heartbeat, chin lifts with her breath, eyes stay wide and clear.\n\nA rooftop at night with a chain-link fence and the skyline laid out flat beyond it. A coiled hose left by the stair head, in the open middle. Open air keeps the top clear.\n\nCity light rises from below and the sky stays black, while the fence wire keeps a cold silver edge. The highlight rests on the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB02",
    title: "마키마 전투 02 · 손가락 방아쇠 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet asphalt; the beacon glare above fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit buttoned and the tie straight, a single black glove on the raised hand. She points one finger at the frame and a ring of compressed air bursts from the tip.\n\nHer mouth loses its tension by degrees, chin settles square to the lens, eyes rest on something small.\n\nA cordoned street at night with the beacon of a squad car sweeping the walls. A police tape torn loose and dragging, in the open middle. The far depth reads soft and flat.\n\nRed beacon light sweeps the street in slow turns, while the car glass flashes with each pass. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB03",
    title: "마키마 전투 03 · 개 떼 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gravel path at the bottom, with the dark trees above giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe white coat open over the black suit, the tie lifted by the wind. She stands with one arm out while a pack of shadowed dogs pours past her knee.\n\nHer mouth quirks to one side, her chin lifts to the light, and her eyes lower under their lashes.\n\nA park at night with the lamps out and the benches standing empty. A dog collar lying on the path, at the frame boundary. The edges settle into silence.\n\nOne distant lamp leaves the rest of the park in blue, while the wet gravel picks up a thin shine. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB04",
    title: "마키마 전투 04 · 지하철 결전 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the platform concrete; the tiled wall above fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit torn at one shoulder and the cream shirt grey with dust, the tie gone. She steps from the platform edge onto the roof of the stopped train, her braid lifting.\n\nHer mouth softens at the lower lip, chin swings toward the sound, eyes find the open sky.\n\nA tiled subway platform with a stopped train and a route board hanging crooked. A dropped ticket under the yellow line, by her right heel. Open air keeps the top clear.\n\nStrip lights run the platform in a hard white line, and the train glass mirrors the platform empty. The light catches her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB05",
    title: "마키마 전투 05 · 쥐 떼 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet paving, the sign boxes above carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black suit jacket buttoned high and the tie straight at her throat. She lowers one hand and a tide of rats pours from the drains at her feet.\n\nHer mouth sets firm and even, chin angles over her shoulder, eyes rest where the light falls.\n\nA street of shuttered shops with water running in the gutter, a grate lifted half out of the drain at the frame boundary. Empty air fills the top third.\n\nOne shop sign burns green over the closed shutters, and the standing water holds the sign in pieces. The light catches the black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB06",
    title: "마키마 전투 06 · 옥상 지배 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the parapet at her boots fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit with the collar open and one sleeve rolled higher than the other. She stands on the parapet with her arms out and a chain of blood looping wide around her.\n\nHer mouth stays slack and untroubled while her chin stays tucked down and her eyes hold the lens and stay.\n\nA rooftop parapet with the drop black beyond and a water tank on steel legs, a coil of wire left on the parapet within a hand of her. The back plane falls away quiet.\n\nA cold sky throws the only light on the roof, while the tank keeps a dull grey curve of it. The highlight rests on her black choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB07",
    title: "마키마 전투 07 · 피격 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken concrete, the smoke above carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nThe black suit soaked dark across the front and the cream shirt clinging, the tie lost. A loose chain whips back through the smoke and catches her across the shoulder, throwing her half a step back.\n\nHer mouth closes over a held breath, chin lifts with her breath, eyes fix on a point far off.\n\nA street filled with low smoke and rubble where the shop fronts used to stand, a broken sign lying flat in the debris a stride behind her. Open air keeps the top clear.\n\nFires behind the smoke give a low orange light, while the wet rubble carries red points of it. The highlight rests on the choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-MAKIMAB08",
    title: "마키마 전투 08 · 사슬 폭풍 · LoRA 0.5",
    category: "마키마",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마키마",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black suit with the belt cinched and the shirt open at the throat. She turns her palm over and a storm of chains whips out to wrap the whole frame.\n\nHer mouth parts on a quiet breath, chin settles square to the lens, eyes follow one slow horizontal line.\n\nThe edge of a rooftop with the city spreading out and the wind pulling at the fence. A torn fence panel bent outward, in the open middle; the backdrop stays flat and light.\n\nThe city below glows and the sky above stays ink dark, and the bent fence wire catches the glow. The light catches her thin choker. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V102-KAFKAO02",
    title: "카프카 원작 02 · 기본 코트 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the polished deck, the panel seam at her waist carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nHer dark violet coat with the high collar and spiderweb lining over a white shirt, a black tie and black gloves. She walks the corridor with one glove trailing along the wall panel.\n\nHer mouth barely moves at all while her chin drops behind her fist and her eyes hold the lens and stay.\n\nA space-station corridor of seamless white panels with blue floor light running ahead, a data slate clipped to the wall within a hand of her. Empty air fills the top third.\n\nCold blue strip light runs the length of the corridor. The white panels hold a soft sheen. The brightest edge falls on her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO03",
    title: "카프카 원작 03 · 중절모 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the platform concrete, the bench back at her hip carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat worn open with the black hat tipped low over her brow, a white shirt and a loose black tie. She waits at the end of the platform with her hands in her coat pockets.\n\nHer mouth shapes a silent word while her chin swings aside and back and her eyes fix on a point far off.\n\nAn abandoned railway platform with a stopped train and cables hanging loose, a broken sign lying face up on the track within a hand of her. The far depth reads soft and flat.\n\nDaylight falls through the broken roof in shafts, while the stopped train windows give back a dull grey. The highlight rests on the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO04",
    title: "카프카 원작 04 · 선글라스 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the sign glow above giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat over a dark bodysuit, sunglasses pushed up on her head and a holster at her belt. She stands under the sign with one shoulder against the brick.\n\nHer mouth presses shut and stays shut while her chin dips toward her collar and her eyes follow one slow horizontal line.\n\nA narrow neon alley of wet brick with a broken sign buzzing overhead, a puddle holding the whole sign within a hand of her. The back plane falls away quiet.\n\nMagenta neon washes the brick from one side, while the puddle doubles the sign in pieces. The highlight rests on her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO05",
    title: "카프카 원작 05 · 셔츠 차림 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the counter edge at her waist giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA white shirt with the sleeves rolled and a black tie loosened, dark trousers and a shoulder holster. She sits at the bar with one elbow on the counter and a glass in her hand.\n\nHer mouth stays firmly closed, chin drops an inch, eyes hold on a distant point.\n\nA dim bar with a long counter of dark wood and bottles backlit on the shelf, a folded napkin under a glass at the frame boundary. The top of the frame breathes.\n\nAmber light comes from the bottle shelf behind her, while the counter keeps a long amber mirror. The highlight rests on the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO06",
    title: "카프카 원작 06 · 코트 벗은 차림 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the suite rug at the bottom, with the window frame above giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat left on the chair, a dark opaque camisole under a thin white shirt and dark trousers. She stands at the tall window with one hand on the frame.\n\nHer mouth stays gently closed, chin pulls back a touch, eyes drift down and away.\n\nA hotel suite with tall windows and a low table of untouched fruit. A key card lying beside the tray, by her right heel. The top of the frame breathes.\n\nCity light comes up through the tall window, while the window glass holds the whole skyline. The highlight rests on her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO07",
    title: "카프카 원작 07 · 망토처럼 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the gravel at her heels giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat worn over the shoulders like a cape, the white shirt and tie neat beneath. She looks down over the parapet with one hand on the rail.\n\nHer mouth opens a little on a word while her chin rises past the frame and her eyes keep low and steady.\n\nA rooftop with a low parapet and an antenna mast above the city glow. A discarded cable spool at the corner, just past her elbow. The edges settle into silence.\n\nCity light rises from below and the sky stays dark, while the antenna wire keeps one silver glint. The highlight rests on the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO08",
    title: "카프카 원작 08 · 스트랩 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the pallet stack at her waist fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat over a white shirt with black chest straps and slim trousers. She crouches by an open crate with one glove resting on its lid.\n\nHer mouth curves with a trace of irony and her chin drops behind her fist; her eyes rest on her own hands.\n\nA warehouse with a loading door open to the dark and steel shelving to the ceiling. A crowbar left on a crate, between her and the light; space opens over her head.\n\nOne work lamp throws a hard cone across the floor. The steel shelving catches a thin edge of it. The brightest edge falls on her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO09",
    title: "카프카 원작 09 · 여름 차림 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the drifted sand; the open sky above fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA sleeveless white shirt knotted at the waist and dark shorts, the violet coat carried over one arm. She stands on a dune ridge with her free hand shading her eyes.\n\nHer mouth widens slightly; her chin swings aside and back; her eyes meet the viewer steadily.\n\nA desert ruin with a broken arch and sand drifted against the stone, a cracked plate half buried in the sand just past her elbow. The far depth reads soft and flat.\n\nHard sun cuts the arch into sharp halves. The sand throws light up under her chin. The brightest edge falls on the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO10",
    title: "카프카 원작 10 · 벨벳 드레스 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the suite carpet, the lamp shade above carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA long burgundy dress with a slit at the knee and a thin black belt, one glove on her right hand. She stands by the suite door with a glass held at her hip.\n\nHer mouth warms into a small smile; her chin dips toward her collar; her eyes fix on the middle distance.\n\nThe sitting half of a hotel suite with deep chairs and a tray of glasses. A phonograph record left out of its sleeve, in the open middle; the far depth reads soft and flat.\n\nTwo lamps burn low at either end of the room, and the glasses hold small points of that light. The light catches her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO11",
    title: "카프카 원작 11 · 테크 수트 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the deck at her heels giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA fitted black bodysuit with violet seams under the open coat, combat boots and a belt of small charges. She checks a device on her wrist with one thumb on its face.\n\nHer mouth bites down on a smile, her chin drops an inch, and her eyes slide toward the light.\n\nA maintenance corridor of the station with pipes along the wall and warning paint on the deck. A pressure gauge glowing at shoulder height, by her right heel; the air above stays open.\n\nA single caged bulb lights the passage, while the painted pipes keep a wet shine. The highlight rests on the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO12",
    title: "카프카 원작 12 · 코트 팔에 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the concourse floor; the gate top at her waist fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA white shirt with the tie gone and the collar open, the violet coat folded over her arm, a holster at her waist. She leans on the ticket barrier with her weight on one hand.\n\nHer mouth curves as though at a private joke while her chin pulls back a touch and her eyes cut sideways and back.\n\nA station concourse with ticket gates in a row and a board of departures above, a folded schedule left on the gate at her left hip. The background keeps its distance.\n\nOverhead light comes down in a flat wash, and the gate glass carries a green edge. The light catches her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO13",
    title: "카프카 원작 13 · 겨울 코트 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the dusty concrete beneath them, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat buttoned to the throat with a black scarf and leather gloves, boots laced high. She stands in the open loading door with dust blowing past her boots.\n\nHer mouth tightens and eases again and her chin rises past the frame; her eyes settle out of sight.\n\nThe loading bay of the warehouse with the door half up and dust blowing through. A stack of crates stamped with old numbers, a stride behind her; the backdrop stays flat and light.\n\nThe open bay gives a wide grey light, and the crate strapping keeps a dull metal line. The light catches the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO14",
    title: "카프카 원작 14 · 밤의 바 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, a 24mm lens, framing from the top of her hair to a point just above her knees; the counter edge at her waist fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA black high-necked top with a violet jacket over it, dark trousers and a silver watch. She turns on the bar stool with one arm along its back.\n\nHer mouth lifts into a knowing smile, chin drops behind her fist, eyes flick aside and back.\n\nA bar at closing with the stools pushed in and the counter wiped down. A bottle left unstoppered on the shelf, within a hand of her. Depth runs out behind her.\n\nOne pendant lamp holds a small warm circle, while the wiped counter gives a soft reflection. The highlight rests on her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO15",
    title: "카프카 원작 15 · 브리핑 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the chart above carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat with the collar buttoned and a black glove flexing at her side, the white shirt crisp beneath. She stands at the end of the table with a folder under one arm.\n\nHer mouth flattens and recovers, chin swings aside and back, eyes drift past her shoulder.\n\nA briefing room on the station with a long table and a star chart on the wall. A folder held shut with a clip, a stride behind her. Space opens over her head.\n\nCool light from the chart panel falls across the table. The tabletop keeps a pale blue reflection. The brightest edge falls on the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO16",
    title: "카프카 원작 16 · 중절모와 장갑 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the wet stone; the flickering sign above fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe black hat and violet coat with the tie straight, a gloved hand resting on a holstered pistol. She pauses under the failing sign with her chin down.\n\nHer mouth holds a flat refusal, chin dips toward her collar, eyes wander toward the sound.\n\nThe mouth of the neon alley where the sign flickers over stone still wet from rain. A crushed can under the sign post, a stride behind her; the edges settle into silence.\n\nThe sign stutters between magenta and dark, and the wet stone answers each flicker. The light catches her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAO17",
    title: "카프카 원작 17 · 긴 코트 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, an 85mm lens, framing from the top of her hair to both boots with the drifted sand beneath them; the arch base at her waist fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nA longer violet coat with the hem at her calf and the collar turned up, boots and gloves. She walks the arch with one hand brushing the stone.\n\nHer mouth opens as if to answer and her chin drops an inch; her eyes stay unreadable.\n\nThe ruined arch of the desert outpost with the wind moving sand through it. A hanging chain still fixed to the arch, at the frame boundary. The upper register stays empty.\n\nLow sun comes through the arch and leaves the rest in shade, and the chain takes one hot point of light. The light catches the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-KAFKAB01",
    title: "카프카 전투 01 · 권총 사격 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the platform concrete; the girder above fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat whipping back and the white shirt open at the collar, one glove tight on the grip. She fires a slim pistol from the hip and the muzzle flash cuts across the platform.\n\nHer mouth settles into a considering line; her chin pulls back a touch; her eyes hold a point far off.\n\nThe platform under the broken roof with the train still stopped at the edge. A shell casing spinning on the concrete, just past her elbow. The upper band stays plain.\n\nA shaft of daylight cuts down through the roof, and the train windows flash white with each shot. The light catches her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB02",
    title: "카프카 전투 02 · 폭약 투척 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the concrete floor; the swinging lamp above fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe coat gone and the bodysuit dark with dust, straps of charges across her chest. She tosses a small charge over her shoulder and turns away from the blast.\n\nHer mouth gives away only a trace, chin rises past the frame, eyes hold level and calm.\n\nThe warehouse floor between stacks of pallets with the work lamp swinging. A spent charge rolling to a stop, between her and the light. The back plane falls away quiet.\n\nThe swinging lamp throws moving shadows across the stacks, and the steel shelving flashes with the blast. The light catches the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB03",
    title: "카프카 전투 03 · 실의 그물 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet brick at the bottom, with the brick at her heels giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat open over black chest straps, one sleeve pushed to the elbow. She spreads both hands and violet threads snap taut between the lamp posts.\n\nHer mouth stays still and composed, chin drops behind her fist, eyes narrow against the glare.\n\nThe alley strung with light lines between the lamp posts, a dropped crate lid on the wet brick at the frame boundary. The far depth reads soft and flat.\n\nNeon runs along the threads and lights her hands, while the wet brick carries the whole web in red. The highlight rests on her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB04",
    title: "카프카 전투 04 · 재장전 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the antenna above giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe white shirt with the sleeves rolled and the tie loose, the holster empty at her hip. She reloads behind the parapet with her back to the drop.\n\nHer mouth keeps its own counsel, chin swings aside and back, eyes lift past the camera.\n\nThe rooftop parapet with the city below and the antenna throwing a long shadow. An empty magazine lying by her boot, a stride behind her; the distance stays undisturbed.\n\nCity glow comes up over the parapet edge, and the antenna shadow cuts the gravel in two. The light catches the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB05",
    title: "카프카 전투 05 · 조준 · LoRA 0.5",
    category: "카프카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the ceiling strip above giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat buttoned and the gloves black to the wrist. She spins the pistol once on one finger and levels it at the lens.\n\nHer mouth softens at the lower lip, chin dips toward her collar, eyes drop to her wrist.\n\nThe space-station corridor where the bulkhead door stands open, a warning light pulsing over the door at the frame boundary. A calm margin sits above her.\n\nThe warning light washes the corridor red in pulses, and the white panels take the red and hold it. The light catches her sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB06",
    title: "카프카 전투 06 · 피격 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the broken stone; the sand at her boots fixes the camera height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe coat torn at one shoulder, the shirt grey with dust, the sunglasses gone. A round catches her shoulder and spins her half around, the pistol knocked wide in her glove.\n\nHer mouth keeps a steady unconcerned set; her chin drops an inch; her eyes settle on the lens.\n\nThe open yard of the ruin with the wall broken down to the sand. A fallen stone still rolling, at the frame boundary. The air above stays open.\n\nSmoke thins and the hard sun comes through it, while the sand glows under the smoke. The highlight rests on the sunglasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB07",
    title: "카프카 전투 07 · 실로 들어올리기 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the ballast stone at the bottom, with the ballast at her heels giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat with the collar up and the black gloves raised. She closes one fist and the web of threads around the platform pulls tight.\n\nHer mouth stays slack and untroubled, chin pulls back a touch, eyes settle beyond the frame.\n\nThe track bed below the platform with the rails running into the dark. A rail tie split at the end, in the open middle. Space opens over her head.\n\nOne platform light spills down onto the rails, and the rail heads keep two bright lines. The light catches her dark glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-KAFKAB08",
    title: "카프카 전투 08 · 마지막 일격 · LoRA 0.5",
    category: "카프카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카프카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the gravel at her boots giving the lens its height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nThe violet coat with the belt hanging and the shirt open at the throat. She stands in the middle of a collapsing web with one arm still raised.\n\nHer mouth softens with her lips together, chin rises past the frame, eyes hold steady and cool.\n\nThe middle of the rooftop where the gravel has been swept clear, a fallen cable drum split open in the open middle. Open air keeps the top clear.\n\nThe first grey of morning shows over the parapet, and the mast head catches it first. The light catches the pushed-up glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-ROBINO02",
    title: "로빈 원작 02 · 무대 드레스 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stage boards, the rig above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nHer white and lavender stage dress with the gold threads and the long detached sleeves. She sings with both hands cupped around the microphone head.\n\nHer mouth loses its tension by degrees, chin sinks as she listens, eyes narrow against the glare.\n\nA concert stage with a single spotlight and a dark curtain behind, a microphone stand left at the mark just past her elbow. The upper band stays plain.\n\nOne spotlight holds her and the rest falls to black. The polished boards throw the light back up. The brightest edge falls on her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO03",
    title: "로빈 원작 03 · 테라스 가운 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone balcony at the bottom, with the rail at her waist giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe lavender gown with the train pooled at her feet and the feathered ear wings catching the light. She stands at the balcony rail with her eyes closed.\n\nHer mouth presses into a soft line, chin rests low, eyes lift past the camera.\n\nA balcony over a dark city with a stone rail and a lamp at either end. A shawl left over the rail, at her left hip. Depth runs out behind her.\n\nCity light comes up from below in a soft wash. The stone rail keeps a pale edge. The brightest edge falls on the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO04",
    title: "로빈 원작 04 · 호텔의 아침 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, a 28mm lens, framing from the top of her hair to a point just above her knees; the carpet at her feet fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA soft white knit top with a lavender skirt and a thin gold belt. She sits on the window seat with a book closed in her lap.\n\nHer mouth keeps a mild curve, chin turns toward the distance, eyes drop to her wrist.\n\nA hotel lounge with deep chairs and a long window at the end. A tray of cups left on the side table, in the open middle. The distance stays undisturbed.\n\nDaylight comes in broad and soft, while the piano lid holds a long white sheet of it. The highlight rests on her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO05",
    title: "로빈 원작 05 · 연습복 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the boards at her feet giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA plain practice dress in pale grey with the sleeves pushed up and soft shoes. She checks a score on the music stand with one finger on a line.\n\nHer mouth rests half open and her chin eases back; her eyes settle on the lens.\n\nThe stage before the house lights with the curtain half drawn. A score left open on a stand, in the open middle. The background keeps its distance.\n\nWork light comes from the flies in a flat white. The curtain velvet swallows it. The brightest edge falls on her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO06",
    title: "로빈 원작 06 · 리사이틀 가운 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the hall boards at the bottom, with the boards at her feet giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA deep violet recital gown with a high neck and long sleeves, a small gold clasp at the throat. She bows at the edge of the stage with one hand at her waist.\n\nHer mouth widens slightly while her chin turns a fraction aside and her eyes settle beyond the frame.\n\nA recital hall with a curved stage and a great organ at the back. A score stand turned to the wrong page, at the frame boundary; the back plane falls away quiet.\n\nHouse lights come up in a slow amber rise, and the organ pipes answer with a dull gleam. The light catches her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO07",
    title: "로빈 원작 07 · 거리 공연 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the pavement, the shop signs above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA light coat over the stage dress with the hood down and the ear wings free. She sings at the corner with a case open at her feet.\n\nHer mouth holds a faint downward pull; her chin is carried a little high; her eyes hold steady and cool.\n\nA street corner with a lamppost and shuttered shops behind. A case open on the pavement, by her right heel; the frame leaves her headroom.\n\nThe single lamp holds the corner and lets the rest go blue, and the closed shutters keep a dull shine. The light catches the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO08",
    title: "로빈 원작 08 · 정원 산책 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the gravel walk; the fountain rim at her hip fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA white summer dress with a lavender sash and a wide straw hat. She walks the garden path with her fingers brushing the hedge.\n\nHer mouth stays slack and untroubled and her chin sinks as she listens; her eyes travel slowly sideways.\n\nA garden with a fountain and clipped hedges along a gravel walk, a book left on the bench at her left hip. The back plane falls away quiet.\n\nAfternoon light comes over the hedge, while the fountain water throws small sparks. The highlight rests on her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO09",
    title: "로빈 원작 09 · 기차 살롱 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the luggage rack above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA tailored lavender suit with a white blouse and a small feathered brooch. She sits by the train window with a folded letter on her knee.\n\nHer mouth softens with her lips together while her chin rests low and her eyes stay wide and clear.\n\nA train saloon with velvet seats and brass fittings. A folded programme on the table, between her and the light; the background keeps its distance.\n\nThe ceiling lamps burn low and gold, while the window holds her reflection faintly. The highlight rests on her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO10",
    title: "로빈 원작 10 · 베일 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stage boards at the bottom, with the boards at her feet giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA white gown with a long veil pinned at the crown and the halo bright above it. She turns from the microphone with the veil lifting.\n\nHer mouth holds a small level smile, her chin turns toward the distance, and her eyes rest on something small.\n\nThe centre of the stage where the spotlight meets the boards, a fallen programme under the curtain a stride behind her. The upper band stays plain.\n\nThe spotlight narrows to a tight white column. The boards give it back in a pale pool. The brightest edge falls on her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO11",
    title: "로빈 원작 11 · 분장실 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 24mm lens, framing from the crown of her head to a point just above her knees; the counter at her hip fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA cropped white jacket over the dress with the collar turned up and her hair pinned back. She sits at the mirror with a brush in one hand.\n\nHer mouth stays still and composed; her chin eases back; her eyes lower under their lashes.\n\nA dressing room with a long mirror and a rail of costumes. A brush lying beside a score, a stride behind her; the distance stays undisturbed.\n\nBulbs ring the mirror in a warm loop, and the mirror doubles the room behind her. The light catches the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO12",
    title: "로빈 원작 12 · 밤의 난간 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone balcony at the bottom, with the rail at her waist giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe lavender gown with the train taken up, a thin shawl over her arms. She leans on the rail with her chin on her folded arms.\n\nHer mouth eases into a faint smirk; her chin turns a fraction aside; her eyes find the open sky.\n\nThe balcony rail at night with the city laid out beyond. A glass left on the wide rail, between her and the light. The air above stays open.\n\nThe city glows under a low haze, while the rail stone takes a thin warm light. The highlight rests on her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO13",
    title: "로빈 원작 13 · 피아노 곁 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 50mm lens, framing from the top of her hair to both shoes and a strip of the lounge carpet; the carpet at her feet fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA black evening gown with a lavender sash and long gloves. She stands at the piano with one hand resting on its lid.\n\nHer mouth opens as if to answer, her chin is carried a little high, and her eyes rest where the light falls.\n\nThe corner of the lounge where the grand piano stands open. A metronome left running down, by her right heel. The distance stays undisturbed.\n\nA single lamp lights the music desk, while the black lid keeps a long mirror line. The highlight rests on her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO14",
    title: "로빈 원작 14 · 외투 차림 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the asphalt at the bottom, with the kerb at her feet giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA long ivory coat over the dress with a lavender scarf and a small bag. She waits at the crossing with her hands in her pockets.\n\nHer mouth presses shut and stays shut while her chin sinks as she listens and her eyes hold the lens and stay.\n\nA crossing where the light has just changed and the street stands empty. A folded umbrella under one arm, a stride behind her. The far depth reads soft and flat.\n\nDusk light comes down between the buildings, while the signal glass holds a green point. The highlight rests on her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO15",
    title: "로빈 원작 15 · 합창 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the riser boards; the hall ceiling above fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA pale blue gown with a wide skirt and a gold sash. She stands at the empty riser with one hand raised for the cue.\n\nHer mouth curves as though at a private joke and her chin rests low; her eyes fix on a point far off.\n\nThe riser at the back of the recital stage standing empty. A score sheet on the riser edge, in the open middle. The edges settle into silence.\n\nThe house lights fall dim and the stage light takes over, while the riser rail catches a bright edge. The highlight rests on the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO16",
    title: "로빈 원작 16 · 분수 앞 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the gravel; the evening sky above fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA lavender gown with a trailing hem and a feathered cape. She turns at the fountain with the cape lifting.\n\nHer mouth opens a little on a word; her chin turns toward the distance; her eyes follow one slow horizontal line.\n\nThe fountain at dusk where the water still runs. A scarf left on the basin rim, in the open middle; the backdrop stays flat and light.\n\nThe last light comes through the water in pieces. The water surface breaks it into sparks. The brightest edge falls on her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO17",
    title: "로빈 원작 17 · 막 뒤 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the fly rail above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe white stage dress with the gold embroidery and the halo low above her head. She stands behind the curtain with one hand on the rope.\n\nHer mouth sets firm and even; her chin eases back; her eyes hold on a distant point.\n\nBehind the curtain where the ropes run down to the flies. A sandbag hanging still, in the open middle. The frame leaves her headroom.\n\nA sliver of stage light comes under the curtain, and the rope fibres take a thin gold line. The light catches her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO18",
    title: "로빈 원작 18 · 기차 창가 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the window ledge at her waist carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA cream travelling dress with a lavender ribbon at the waist. She looks out of the window with a hand against the glass.\n\nHer mouth settles into calm, chin turns a fraction aside, eyes drift down and away.\n\nThe window end of the saloon with the night pressed against the glass. A ticket tucked into the frame, in the open middle; the air above stays open.\n\nThe lamp behind her is the only light in the car. The glass gives her one faint reflection. The brightest edge falls on her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO19",
    title: "로빈 원작 19 · 마이크 점검 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the dark ceiling above giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe stage dress with a small headset microphone clipped at her cheek. She tests a note with her eyes on the empty seats.\n\nHer mouth keeps a steady unconcerned set, chin is carried a little high, eyes keep low and steady.\n\nThe empty hall from the stage with the seats rising away in rows, a cable coiled at the mark between her and the light. The upper register stays empty.\n\nOne work light stands at the centre of the stage, while the far seats stay in complete dark. The highlight rests on the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO20",
    title: "로빈 원작 20 · 의상 피팅 · LoRA 0.5",
    category: "로빈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe white dress with the sleeves off the shoulder and a thin gold chain at her neck. She sits sideways in the chair with her hands in her lap.\n\nHer mouth stays quiet and level, chin sinks as she listens, eyes rest on her own hands.\n\nThe costume rail where the gowns hang in a row. A pin cushion on the stool, a stride behind her. The backdrop stays flat and light.\n\nThe mirror bulbs make the rail glitter, and the sequins answer in small flashes. The light catches her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINO21",
    title: "로빈 원작 21 · 날개 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone balcony at the bottom, with the night sky above giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nA light gown with the back open for her feathered wings and the halo above. She stands with her wings half spread against the night.\n\nHer mouth eases into something almost kind; her chin rests low; her eyes meet the viewer steadily.\n\nThe far end of the balcony where the rail turns the corner. A feather caught on the stone, within a hand of her; a calm margin sits above her.\n\nThe city glow reaches only to the rail corner, while the stone keeps a faint warm edge. The highlight rests on her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-ROBINB01",
    title: "로빈 전투 01 · 노래의 파동 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the rig above carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe stage dress with the long sleeves flared and the halo bright. She lifts both hands and a wave of light rolls out across the empty hall.\n\nHer mouth stays firmly closed, chin turns toward the distance, eyes fix on the middle distance.\n\nThe stage with the spotlight broken wide and the curtain lifting, a fallen microphone on the boards at the frame boundary. A calm margin sits above her.\n\nThe spotlight flares and the hall goes white, while the boards throw the flare straight up. The highlight rests on her halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-ROBINB02",
    title: "로빈 전투 02 · 깃털 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from the floor, tilted upward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the pavement; the smoke above fixes the camera height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe light coat gone and the dress with one sleeve torn. She sends a fan of glowing feathers through the smoke.\n\nHer mouth stays gently closed, chin eases back, eyes slide toward the light.\n\nThe street corner where the smoke has reached the lamp. A fallen sign leaning on the kerb, between her and the light; depth runs out behind her.\n\nThe lamp burns through the smoke in a dull disc, and the smoke carries the light a long way. The light catches the halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-ROBINB03",
    title: "로빈 전투 03 · 수호의 빛 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the hall boards at the bottom, with the organ pipes above giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe recital gown with the sash pulled tight. She raises one hand and a translucent shield spreads across the open stage.\n\nHer mouth flattens and recovers, chin turns a fraction aside, eyes cut sideways and back.\n\nThe hall where the risers stand empty and the house lights have failed. A score stand knocked flat, at her left hip; the frame leaves her headroom.\n\nThe house lights fail and only her halo burns, and the organ pipes take a pale reflection. The light catches her bright halo. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-ROBINB04",
    title: "로빈 전투 04 · 마지막 화음 · LoRA 0.5",
    category: "로빈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "로빈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone balcony at the bottom, with the stone at her feet giving the lens its height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nThe gown with the train gone and the ear wings bright. She throws both arms wide and the halo bursts into a ring of light.\n\nHer mouth settles into a considering line, chin is carried a little high, eyes settle out of sight.\n\nThe balcony rail with the city burning far below, a cracked glass on the rail within a hand of her. Open air keeps the top clear.\n\nFirelight comes up from the streets in a low glow, and the rail stone catches a red edge. The light catches her wing feather. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "신세기 에반게리온",
    anime: [
  {
    id: "KA-V102-MISATOO01",
    title: "미사토 원작 01 · NERV 제복 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the command deck; the rail at her waist fixes the camera height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nHer red NERV jacket over a black dress and black tights, the silver cross at her throat. She stands at the command rail with a headset around her neck.\n\nHer mouth quirks to one side, chin drops behind her fist, eyes hold the lens and stay.\n\nThe command room with tiers of consoles and a huge screen at the front. A headset left on the rail, in the open middle. The distance stays undisturbed.\n\nScreen light washes the room cold and even, and the console glass throws it back in bars. The light catches the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO02",
    title: "미사토 원작 02 · 집에서 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rug, the rug at her feet carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA worn yellow T-shirt and loose shorts, bare feet and the cross pendant swinging. She lies on the sofa with a can in one hand.\n\nHer mouth lifts a little at the corner while her chin swings aside and back and her eyes fix on a point far off.\n\nA small apartment with a low sofa and cans on the table, a folded newspaper on the cushion at the frame boundary. The upper register stays empty.\n\nThe television throws a cold flicker across the room. The window keeps the city in a pale square. The brightest edge falls on her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO03",
    title: "미사토 원작 03 · 사무 정장 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the monitor row above giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA grey office suit with a white blouse and a lanyard, the jacket buttoned. She leans over a console with a pen behind her ear.\n\nHer mouth curves at one corner with her lips together and her chin dips toward her collar; her eyes follow one slow horizontal line.\n\nThe console bank where the operators sit with their backs to her. A pen tucked behind her ear, within a hand of her. The far depth reads soft and flat.\n\nMonitor light comes up under her face, and the desk surface carries a blue band. The light catches the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO04",
    title: "미사토 원작 04 · 출근 코트 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the platform concrete at the bottom, with the timetable above giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA long khaki coat over a dark sweater and jeans, a bag on her shoulder. She waits on the platform with a ticket in her hand.\n\nHer mouth sets firm and even, chin drops an inch, eyes hold on a distant point.\n\nA suburban station platform with a timetable board and the tracks running out. A ticket half out of her pocket, in the open middle. The upper band stays plain.\n\nMorning light comes flat along the platform, while the timetable glass holds a pale square. The highlight rests on her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO05",
    title: "미사토 원작 05 · 부엌 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the tiles at her feet giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA black tank top under an open shirt and a pair of shorts, an apron half tied. She stands at the counter with a knife over a cutting board.\n\nHer mouth settles into calm, chin pulls back a touch, eyes drift down and away.\n\nA narrow kitchen with a kettle and a fridge covered in notes, a knife left on the board just past her elbow. The top of the frame breathes.\n\nThe hood light comes down warm on the counter. The kettle takes a bright curve of it. The brightest edge falls on the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO06",
    title: "미사토 원작 06 · 검은 드레스 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the balcony concrete, the rail at her waist carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA black sleeveless dress with a thin strap and low heels, the pendant bright. She leans on the balcony rail with a glass in her hand.\n\nHer mouth widens slightly; her chin rises past the frame; her eyes keep low and steady.\n\nA balcony with a rail of painted iron and the city lights below. A can standing on the rail, within a hand of her; the upper register stays empty.\n\nCity light comes up under her chin, and the rail keeps a thin bright line. The light catches her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO07",
    title: "미사토 원작 07 · 정복 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the command deck, the rail at her waist carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe NERV dress uniform with the red jacket buttoned to the collar and white gloves. She salutes at the console with her chin level.\n\nHer mouth stays quiet and level; her chin drops behind her fist; her eyes rest on her own hands.\n\nThe front of the command room where the big screen has gone dark. White gloves folded on the rail, between her and the light. The air above stays open.\n\nThe screen is dark and the room lights are low. The dark glass stays flat and black. The brightest edge falls on the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO08",
    title: "미사토 원작 08 · 스웨터 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rug at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA loose grey sweater over bare legs and thick socks. She settles onto the rug with one shoulder against the sofa base.\n\nHer mouth stays slack and untroubled and her chin swings aside and back; her eyes meet the viewer steadily.\n\nThe floor in front of the sofa where the rug has worn thin. A stack of magazines under the table, in the open middle. The frame leaves her headroom.\n\nThe floor lamp burns at her shoulder. The television screen glows faintly. The brightest edge falls on her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO09",
    title: "미사토 원작 09 · 편의점 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the shelf edge at her waist giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA hooded jacket over a T-shirt and jeans, sneakers and a basket on one arm. She stands at the shelf with a can in her hand.\n\nHer mouth loses its tension by degrees while her chin dips toward her collar and her eyes fix on the middle distance.\n\nA convenience store with bright shelves and a humming cooler. A basket hooked on her arm, just past her elbow. The air above stays open.\n\nCeiling panels lay a flat white light on everything, while the cooler glass keeps a cold glow. The highlight rests on the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO10",
    title: "미사토 원작 10 · 강변 조깅 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the asphalt; the rail at her hip fixes the camera height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA windbreaker over a T-shirt and track pants, running shoes. She walks the river road with her hands in her pockets.\n\nHer mouth presses into a soft line while her chin drops an inch and her eyes slide toward the light.\n\nA river road with a steel rail and a line of lamps, a bicycle leaning on the rail at her left hip. Depth runs out behind her.\n\nLamps come on one by one along the bank, while the water carries the lamps away in pieces. The highlight rests on her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO11",
    title: "미사토 원작 11 · 작전 브리핑 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to the middle of her thigh; the map rail at her waist fixes the camera height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe red jacket open over the black dress with the sleeves pushed to the elbow. She points at a map with a marker in her hand.\n\nHer mouth tightens and eases again and her chin pulls back a touch; her eyes cut sideways and back.\n\nA briefing room with a wall map and a table of printouts, a marker left uncapped on the tray between her and the light. The far depth reads soft and flat.\n\nThe light box under the map glows white, and the map surface shines in a flat sheet. The light catches the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO12",
    title: "미사토 원작 12 · 아침 커피 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf above carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA white shirt with the sleeves rolled and shorts, the cross hanging loose. She holds a coffee pot over a cup.\n\nHer mouth rests half open while her chin rises past the frame and her eyes settle out of sight.\n\nThe kitchen counter at first light with one cup already out, a coffee pot still warm on its stand at her left hip. The back plane falls away quiet.\n\nFirst light comes grey through the window, and the pot glass holds a dark shine. The light catches her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO13",
    title: "미사토 원작 13 · 밤의 발코니 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the balcony concrete at the bottom, with the rail at her waist giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA thin cardigan over an opaque camisole and soft trousers. She sits on the balcony step with a can beside her.\n\nHer mouth keeps its own counsel while her chin drops behind her fist and her eyes flick aside and back.\n\nThe balcony at night with a folding chair left out. A can beside the chair leg, at her left hip. The upper register stays empty.\n\nThe city glows and the balcony stays in shadow, while the rail catches the glow along its top. The highlight rests on the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO14",
    title: "미사토 원작 14 · 리셉션 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the polished floor; the floor at her feet fixes the camera height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA black evening suit with a white shirt open at the collar. She stands at the reception door with a glass in one hand.\n\nHer mouth holds a faint downward pull, chin swings aside and back, eyes drift past her shoulder.\n\nThe reception hall of the headquarters with a wide desk and the logo behind, a clipboard left on the desk at the frame boundary. The far depth reads soft and flat.\n\nCeiling light falls in a wide even pool, while the desk top returns it in one long band. The highlight rests on her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO15",
    title: "미사토 원작 15 · 차 안 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the asphalt at the bottom, with the lamp head above giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA leather jacket over a T-shirt and jeans. She leans on the car door with the keys in her hand.\n\nHer mouth stays still and composed, chin dips toward her collar, eyes wander toward the sound.\n\nThe river car park with the water beyond the rail and the lamps on, the car keys in her hand by her right heel. The background keeps its distance.\n\nThe lamps along the bank light the car park in pools, while the car roof keeps a long white line. The highlight rests on the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO16",
    title: "미사토 원작 16 · 여름 창가 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from the floor, tilted upward, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the floorboards at the bottom, with the boards at her feet giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA light cotton dress with a thin belt and sandals. She stands at the open window with a fan of papers in one hand.\n\nHer mouth parts on a quiet breath; her chin drops an inch; her eyes stay unreadable.\n\nThe apartment window where the curtain has been pulled back. A fan of papers on the sill, just past her elbow; a calm margin sits above her.\n\nAfternoon light comes in and lies across the floor, while the window glass holds a bright haze. The highlight rests on her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO17",
    title: "미사토 원작 17 · 콘솔 앞 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the rail at her waist carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe red NERV jacket zipped to the throat over the black dress. She stands with both hands on the console edge.\n\nHer mouth turns up at the very edge, her chin pulls back a touch, and her eyes hold a point far off.\n\nThe rail at the very front of the command room under the screen, a coffee cup balanced on the rail at her left hip. The frame leaves her headroom.\n\nThe screen throws its light straight down on her, and the rail metal keeps a cold shine. The light catches the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO18",
    title: "미사토 원작 18 · 주말 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 50mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the stand edge at her hip carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA denim jacket over a white tee and jeans. She reads a magazine at the stand.\n\nHer mouth softens at the lower lip, chin rises past the frame, eyes hold level and calm.\n\nThe pavement outside the store where the magazine stand is turned out. A magazine left open on the stand, at the frame boundary; the air above stays open.\n\nDaylight comes down between the buildings, while the stand glass returns a white glare. The highlight rests on her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO19",
    title: "미사토 원작 19 · 저녁 산책 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the path stones, the lamp head above carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA simple black top with a grey cardigan and dark trousers. She walks with the can loose in her fingers.\n\nHer mouth flattens and recovers, chin drops behind her fist, eyes narrow against the glare.\n\nThe river path where the joggers have gone and the lamps are on. A paper cup left on the wall, within a hand of her; open air keeps the top clear.\n\nThe lamps lay a chain of pools along the path, and the water takes them in a long line. The light catches the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO20",
    title: "미사토 원작 20 · 엘리베이터 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the lift floor at her feet carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe red jacket over the dress with the badge on its chain. She stands in the elevator with her arms folded.\n\nHer mouth bites down on a smile, chin swings aside and back, eyes lift past the camera.\n\nThe lift with steel walls and a panel of floor buttons. A badge hanging on its chain, just past her elbow. Empty air fills the top third.\n\nA panel light runs around the ceiling, while the steel walls give back a dim copy. The highlight rests on her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO21",
    title: "미사토 원작 21 · 서류 정리 · LoRA 0.5",
    category: "미사토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the table edge at her waist carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe NERV jacket hung on the chair and the black dress with the collar open. She sorts papers on the low table.\n\nHer mouth gives away only a trace, chin dips toward her collar, eyes drop to her wrist.\n\nThe low table in the living room covered with papers, a pen rolled under the table edge just past her elbow. The far depth reads soft and flat.\n\nAfternoon light comes through the curtain at her back, while the paper stack stays flat and white. The highlight rests on the silver cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO22",
    title: "미사토 원작 22 · 새벽 발코니 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the balcony concrete; the paling sky above fixes the camera height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA thick cardigan over sleepwear and slippers. She stands at the rail with her cardigan pulled close.\n\nHer mouth curves as though at a private joke; her chin drops an inch; her eyes settle on the lens.\n\nThe balcony before sunrise with the city still lit. A stack of papers left on the balcony floor, at her left hip. A calm margin sits above her.\n\nThe sky is going grey and the city lights still burn, while the rail takes the last of the city glow. The highlight rests on her cross pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO23",
    title: "미사토 원작 23 · 야간 근무 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the command deck, the screen above carrying the lens height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nThe red jacket with the collar turned up and a headset over one ear. She watches the screen with her hands behind her back.\n\nHer mouth softens with her lips together, chin pulls back a touch, eyes settle beyond the frame.\n\nThe command room at night with half the consoles dark. A headset over one ear, between her and the light; depth runs out behind her.\n\nThe big screen is the only light in the room, and the dark consoles carry a faint edge of it. The light catches the silver pendant. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-MISATOO24",
    title: "미사토 원작 24 · 겨울 역 · LoRA 0.5",
    category: "미사토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미사토",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, katsuragi misato, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the concourse floor beneath them at the bottom, with the concourse floor at her feet giving the lens its height.\n\nAn anime illustration of Katsuragi Misato, an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat. A mature slim frame with a narrow waist. The silver cross pendant at her throat is her own signature piece on every card. She is Katsuragi Misato from Neon Genesis Evangelion. Her palette stays purple, deep red and khaki. 1.2::a long oval face, brown eyes and long purple hair with a side-parted fringe stay exactly the same::\n\nA wool coat with a scarf and boots, gloves in one hand. She stands under the station clock with her collar up.\n\nHer mouth opens a little on a word, chin rises past the frame, eyes hold steady and cool.\n\nThe station concourse with the clock above and the doors open to the cold. A scarf pulled loose at her throat, at the frame boundary. The distance stays undisturbed.\n\nCold white light comes in from the street doors, while the floor tiles shine with it. The highlight rests on her small cross. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "스파이 패밀리",
    anime: [
  {
    id: "KA-V102-YORO01",
    title: "요르 포저 원작 01 · 시청 사무복 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the number board above giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nHer beige city-hall jacket with the matching skirt, a cream blouse and a small gold pin at the lapel. She stands at the counter with a stack of forms squared in both hands.\n\nHer mouth relaxes a fraction; her chin swings toward the sound; her eyes travel slowly sideways.\n\nA city-hall service counter with neat stacks of forms and a number board above. A rubber stamp left on its pad, at the frame boundary; the backdrop stays flat and light.\n\nEven office light falls from the ceiling panels, while the counter glass gives a soft sheen. The highlight rests on the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO02",
    title: "요르 포저 원작 02 · 암살자 드레스 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, an 85mm lens, framing from the crown of her head to both shoes and a strip of the slate roof; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nHer black assassin dress with the high slit and long sleeves, black gloves to the elbow and the gold hairband. She crouches on the parapet with one hand braced and the other holding a thin needle.\n\nHer mouth draws thin for an instant and her chin angles over her shoulder; her eyes stay wide and clear.\n\nA rooftop above a stone street with a slate parapet and chimney stacks, a coiled rope by the stair door a stride behind her. The top of the frame breathes.\n\nDusk light lies along the parapet, and the roof tiles hold a dull red glow. The light catches her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO03",
    title: "요르 포저 원작 03 · 빨간 니트 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from hip height, looking up, a 50mm lens, framing from the top of her hair to the middle of her thigh; the rug at her feet fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA deep red knit dress with a wide collar, bare legs and soft house slippers. She stands in the living room with a mug held in both hands.\n\nHer mouth barely moves at all, chin turns from the glare, eyes rest on something small.\n\nA small living room with a low sofa and a rug worn at the edge. A folded newspaper on the cushion, in the open middle; depth runs out behind her.\n\nA warm lamp stands in the corner of the room. The television screen keeps a pale cold square. The brightest edge falls on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO04",
    title: "요르 포저 원작 04 · 앞치마 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens, framing from the top of her hair to the middle of her thigh; the tiles at her feet fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA cream blouse with the sleeves rolled and a plain apron over a dark skirt. She turns from the stove with a wooden spoon still raised.\n\nHer mouth shapes a silent word, her chin lifts with her breath, and her eyes lower under their lashes.\n\nA compact kitchen with a kettle steaming and dishes stacked on the rack. A wooden spoon resting on the board, by her right heel. The far depth reads soft and flat.\n\nWarm light comes off the stove hood, and the kettle keeps a bright curve of it. The light catches her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO05",
    title: "요르 포저 원작 05 · 가든 파티 드레스 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the flagstones, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA pale rose gown with a fitted bodice and a full skirt, long gloves and a small tiara. She stands by the punch table with a glass held at her waist.\n\nHer mouth presses shut and stays shut and her chin settles square to the lens; her eyes find the open sky.\n\nA garden-party terrace with a long table of glass and white cloth and lanterns strung above. A tray of glasses abandoned at the end, at her left hip. Empty air fills the top third.\n\nLantern light comes down warm through the rose arbour, and the glassware answers with small bright points. The light catches the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO06",
    title: "요르 포저 원작 06 · 코트 차림 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the tram floor, the strap rail above carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA camel coat over a black turtleneck and trousers, a leather bag on her shoulder. She holds the tram strap with one gloved hand.\n\nHer mouth stays firmly closed, her chin lifts to the light, and her eyes rest where the light falls.\n\nA tram carriage with wooden seats and a strap rail along the ceiling. A folded ticket on the seat beside her, within a hand of her; a calm margin sits above her.\n\nLate sun comes in flat through the windows. The window glass carries the street in a blur. The brightest edge falls on her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO07",
    title: "요르 포저 원작 07 · 네이비 수트 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the top shelf above carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA navy skirt suit with a white blouse and low heels, a lanyard at her neck. She sorts a tray of files at the back desk.\n\nHer mouth stays gently closed, chin swings toward the sound, eyes hold the lens and stay.\n\nThe back room of the city hall with trays of files stacked on steel shelves. A label half peeled from a drawer, at her left hip. The edges settle into silence.\n\nOne tube light hums over the shelves, and the drawer fronts keep a dull sheen. The light catches the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO08",
    title: "요르 포저 원작 08 · 카디건 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the rug at her heel giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA black long-sleeved top with a grey skirt and a thin belt, a house cardigan over her shoulders. She sits on the sofa arm with one foot tucked under her.\n\nHer mouth opens a little on a word while her chin angles over her shoulder and her eyes fix on a point far off.\n\nThe corner of the living room where the lamp and the sofa meet. A cushion pushed out of place, at the frame boundary. The top of the frame breathes.\n\nThe wall lamp throws a soft cone down the wall, while the window behind her keeps the evening blue. The highlight rests on her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO09",
    title: "요르 포저 원작 09 · 암살 코트 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the cobbles; the crate edge at her waist fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe black assassin dress under a dark long coat, gloves on and the hairband catching a streetlight. She steps out of the alley shadow with one hand behind her back.\n\nHer mouth curves with a trace of irony, her chin turns from the glare, and her eyes follow one slow horizontal line.\n\nA narrow brick alley with a lamp bracket above and crates against one wall. A milk crate turned on its side, at her left hip. The background keeps its distance.\n\nOne lamp throws a small circle into the alley, while the wet brick takes a thin line of it. The highlight rests on the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO10",
    title: "요르 포저 원작 10 · 겨울 외투 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the path stones beneath them at the bottom, with the path at her heels giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA deep red coat with a white scarf and black gloves, dark trousers and boots. She walks the riverside path with her hands in her pockets.\n\nHer mouth flattens and recovers, chin lifts with her breath, eyes hold on a distant point.\n\nA riverside path with a low wall and lamps coming on along the bank, a bicycle propped against the wall between her and the light. The far depth reads soft and flat.\n\nThe last light lies long on the water, and the river returns the lamps in broken lines. The light catches her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO11",
    title: "요르 포저 원작 11 · 블라우스 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the ceiling sign above carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA cream blouse with a ribbon at the throat and a grey pencil skirt, low heels. She leans over the counter to point at a line on a form.\n\nHer mouth warms into a small smile while her chin settles square to the lens and her eyes drift down and away.\n\nThe front of the service counter where the queue rail runs back to the door. A numbered ticket on the rail, at her left hip; the upper register stays empty.\n\nDaylight comes down from the high windows, and the polished counter holds a long white band. The light catches the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO12",
    title: "요르 포저 원작 12 · 훈련복 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rooftop gravel, the stair head above carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA black fitted top and dark trousers with soft shoes, the hairband holding her hair back. She balances on one foot with a needle held like a blade at her shoulder.\n\nHer mouth bites down on a smile; her chin lifts to the light; her eyes keep low and steady.\n\nThe flat part of the rooftop with the gravel swept and the stair head casting a square of shade. A wooden practice stake driven into the gravel, in the open middle; the background keeps its distance.\n\nLow sun rakes across the roof from one side, and the stake keeps a warm line down its edge. The light catches her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO13",
    title: "요르 포저 원작 13 · 검은 원피스 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the pendant light above carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA simple black dress with a round neck and short sleeves, a thin gold necklace. She sets a plate on the table with both hands.\n\nHer mouth gives away only a trace while her chin swings toward the sound and her eyes rest on her own hands.\n\nThe dining end of the living room with a small table set for three. A plate set down slightly off centre, at the frame boundary. The upper band stays plain.\n\nThe pendant light hangs low over the table, and the plates keep a soft white sheen. The light catches the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO14",
    title: "요르 포저 원작 14 · 회색 코트 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the pavement; the kerb at her heels fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA long grey coat with a high collar and a dark scarf, gloves and a small umbrella under one arm. She waits at the tram stop with the umbrella tucked under her arm.\n\nHer mouth stays still and composed, chin angles over her shoulder, eyes meet the viewer steadily.\n\nA tram stop with a shelter of glass and an iron bench. A timetable with one corner lifting, by her right heel; the edges settle into silence.\n\nGrey light comes through the glass shelter, and the shelter glass holds a pale copy of the street. The light catches her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO15",
    title: "요르 포저 원작 15 · 시청 선임복 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the skirting at her heels giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe beige jacket buttoned over a white blouse with the pin at the collar and a watch on her wrist. She stands at the board with a folder under one arm.\n\nHer mouth tightens and eases again; her chin turns from the glare; her eyes fix on the middle distance.\n\nThe corridor notice board with pinned circulars and a clock above. A circular curling at one corner, just past her elbow. The backdrop stays flat and light.\n\nDaylight comes from the corridor windows behind her, while the glass of the board returns it dimly. The highlight rests on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORO16",
    title: "요르 포저 원작 16 · 가든 이브닝 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the stone step; the step at her feet fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA deep green gown with a high neck and long sleeves, a thin gold belt. She stands at the terrace door with one hand on the frame.\n\nHer mouth holds its shape with ease and her chin lifts with her breath; her eyes slide toward the light.\n\nThe terrace door of the garden hall with the light from inside falling through. A dropped glove on the step, by her right heel. Space opens over her head.\n\nWarm interior light spills out over the step, while the door glass keeps a gold rectangle. The highlight rests on her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-YORB01",
    title: "요르 포저 전투 01 · 바늘 세례 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the slate roof; the sky above fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe black assassin dress with the slit riding high and gloves to the elbow. She flicks one hand and a row of thin needles pins the frame edge.\n\nHer mouth keeps its own counsel, chin settles square to the lens, eyes cut sideways and back.\n\nThe rooftop edge where the parapet drops to the street below, a length of rope still tied to the rail in the open middle. A calm margin sits above her.\n\nThe dark city leaves the roof almost black, and the wet slate gives a single line back. The light catches the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB02",
    title: "요르 포저 전투 02 · 벽차기 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the drainpipe at her hip carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe long dark coat open over the black dress, the hairband bright in the dark. She drives her heel into the wall and kicks off into a turn.\n\nHer mouth closes over a held breath, her chin settles toward her shoulder, and her eyes settle out of sight.\n\nThe alley wall where the brick has been chipped and a drainpipe runs down. A broken bottle swept into the gutter, just past her elbow. Depth runs out behind her.\n\nThe lamp above throws one hard circle, while the drainpipe keeps a wet edge. The highlight rests on her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB03",
    title: "요르 포저 전투 03 · 와이어 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the flagstones; the flagstones at her feet fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe gown gathered at one hip with one hand, the other bare of its glove. She sweeps a garrote of fine wire from her sleeve and closes the gap.\n\nHer mouth settles into a considering line, chin swings toward the sound, eyes flick aside and back.\n\nThe rose arbour where the lanterns still burn over the empty terrace. A fallen lantern guttering on the flagstones, a stride behind her; the edges settle into silence.\n\nLantern light comes down through the roses in patches, while the abandoned glasses catch it. The highlight rests on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB04",
    title: "요르 포저 전투 04 · 전차 안 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the tram floor at the bottom, with the seat back at her hip giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe camel coat left behind and the black turtleneck with the sleeves pushed up. She braces between two poles and kicks the far door open.\n\nHer mouth lifts into a knowing smile, chin angles over her shoulder, eyes drift past her shoulder.\n\nThe tram carriage at night with the seats empty and the windows black, a dropped bag spilling on the floor a stride behind her. The distance stays undisturbed.\n\nThe ceiling lamps burn in a row down the carriage, while the black windows mirror the carriage back. The highlight rests on her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB05",
    title: "요르 포저 전투 05 · 단검 투척 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the cobbles at her heels giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe black dress with a glove hanging from her teeth and the coat gone. She hurls a stiletto that bites into the brick just past her shoulder.\n\nHer mouth keeps a steady unconcerned set, chin turns from the glare, eyes wander toward the sound.\n\nThe far end of the alley where the wall turns and the light stops. A stiletto already buried in the mortar, a stride behind her. The back plane falls away quiet.\n\nThe lamp stops short of the turn and the wall goes black, and the buried blade catches one point. The light catches the gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB06",
    title: "요르 포저 전투 06 · 마무리 · LoRA 0.5",
    category: "요르 포저",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the slate roof; the tiles at her heels fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe assassin dress torn at the hem and the gold hairband knocked crooked. She stands alone on the cracked tiles with one needle still in her hand.\n\nHer mouth settles into calm, chin lifts with her breath, eyes stay unreadable.\n\nThe rooftop by the chimney stack where the tiles are cracked. A length of rope cut in two, between her and the light. Depth runs out behind her.\n\nGrey dawn comes up behind the chimney, and the cracked tiles hold a thin silver line. The light catches her gold hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB07",
    title: "요르 포저 전투 07 · 방어 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the path at her heels giving the lens its height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe red coat open and the white scarf loose at her throat. She catches a blade on her forearm and turns it aside with a step.\n\nHer mouth curves as though at a private joke, chin settles square to the lens, eyes hold a point far off.\n\nThe riverside at night with the rail running into the dark. A bent bicycle frame against the wall, a stride behind her. Depth runs out behind her.\n\nThe lamps run out one after another along the bank. The dark water takes them and gives them back broken. The brightest edge falls on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-YORB08",
    title: "요르 포저 전투 08 · 급소 · LoRA 0.5",
    category: "요르 포저",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "요르 포저",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the flagstones at her feet carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nThe gown with the skirt gathered in one hand and the gloves black to the wrist. She drops low and drives an elbow up through the empty air.\n\nHer mouth stays slack and untroubled, chin lifts to the light, eyes hold level and calm.\n\nThe shadowed side of the terrace where the lantern light stops at the pillar, a toppled chair on the flagstones between her and the light. The air above stays open.\n\nThe lantern light stops short of the pillar. The pillar edge keeps one bright line. The brightest edge falls on her thin hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V102-RAIDENO02",
    title: "라이덴 쇼군 원작 02 · 원작 기모노 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the lacquered floor; the lacquer floor at her feet fixes the camera height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nHer violet kimono with the deep indigo obi and pale gold trim, the long braid falling over one shoulder. She stands at the dais with one hand resting on the guard of her sword.\n\nHer mouth stays firmly closed while her chin tips toward the floor and her eyes flick aside and back.\n\nThe great hall of Tenshukaku with a raised dais and red lacquer pillars. A folded fan left on the dais step, at her left hip; the top of the frame breathes.\n\nLantern light comes low across the lacquer. The polished floor doubles the pillars. The brightest edge falls on the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO03",
    title: "라이덴 쇼군 원작 03 · 갑주 차림 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry grass at the bottom, with the spear shaft at her hip giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe violet kimono with the lacquered shoulder plates and the wide sleeves tied back. She sets her naginata point-down in the dust with both hands on the shaft.\n\nHer mouth stays gently closed, her chin stays perfectly level, and her eyes drift past her shoulder.\n\nA plain of dry grass under a low sky with broken spears in the earth. A cracked standard lying in the ash, at her left hip. The far depth reads soft and flat.\n\nA low sun burns through thin smoke, and the spearheads keep small hot points. The light catches her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO04",
    title: "라이덴 쇼군 원작 04 · 다실 기모노 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the tatami at her knees giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono worn loose at the collar with the obi tied at the front, the sleeves pooled at her wrists. She kneels on the tatami with a tea bowl held level in both hands.\n\nHer mouth opens a little on a word while her chin settles toward her shoulder and her eyes wander toward the sound.\n\nA tea-house room with tatami and a hanging scroll at the alcove. A tea whisk drying on a cloth, a stride behind her; the upper band stays plain.\n\nSoft light comes through the paper screen, and the lacquer tray holds a small gleam. The light catches the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO05",
    title: "라이덴 쇼군 원작 05 · 축제 유카타 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone street at the bottom, with the stones at her sandals giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA summer yukata in violet and white with a gold sash and a flower pin at her temple. She pauses under the lanterns with a closed fan at her hip.\n\nHer mouth curves with a trace of irony while her chin lifts toward the open air and her eyes stay unreadable.\n\nA festival street with paper lanterns strung overhead and stalls of sweets, a paper fan dropped on the stones a stride behind her. Space opens over her head.\n\nLantern light comes down warm and uneven, while the lanterns repeat in the puddles. The highlight rests on her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO06",
    title: "라이덴 쇼군 원작 06 · 정원 기모노 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the moss at the bottom, with the lantern top at her waist giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the outer layer open to show the paler under-robe and the braid down her back. She stands under the cherry branches with one hand lifted to a falling petal.\n\nHer mouth flattens and recovers, her chin inclines to one side, and her eyes hold a point far off.\n\nA garden of cherry trees with a stone lantern and petals on the moss. A single petal caught in the lantern grate, just past her elbow. The upper register stays empty.\n\nPetals drift through a shaft of afternoon light, and the raked gravel holds the light flat. The light catches the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO07",
    title: "라이덴 쇼군 원작 07 · 내실 기모노 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the screen top above carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono worn with the obi tied high and the collar crossed, the braid gathered in one hand. She sits at the low desk with a letter held under a paperweight.\n\nHer mouth warms into a small smile; her chin stays tucked down; her eyes hold level and calm.\n\nAn inner chamber with a low desk and a folded screen behind her. An ink stone left open, by her right heel; empty air fills the top third.\n\nOne lamp stands at the corner of the desk, and the ink stone keeps a small dark shine. The light catches her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO08",
    title: "라이덴 쇼군 원작 08 · 항구 차림 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet planks at the bottom, with the mooring post at her hip giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the sleeves tucked back and a straw hat hung at her back. She stands at the harbour rail with the wind pulling at her braid.\n\nHer mouth stays slack and untroubled; her chin tips toward the floor; her eyes narrow against the glare.\n\nA harbour pier with mooring posts and a ship at anchor beyond. A coil of rope at the post, just past her elbow; depth runs out behind her.\n\nSea light comes flat and wide, while the water breaks the light into pieces. The highlight rests on the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO09",
    title: "라이덴 쇼군 원작 09 · 겨울 하오리 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the lacquered floor at the bottom, with the latch at her waist giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA dark haori over the kimono with a pale gold cord and a fur collar. She stands at the shutter with one hand on the latch.\n\nHer mouth curves as though at a private joke, chin stays perfectly level, eyes lift past the camera.\n\nThe shuttered window of the great hall with the town lying grey below. A folded letter slid under the latch, at the frame boundary; empty air fills the top third.\n\nGrey winter light comes through the shutter slats, and the latch keeps a cold line of it. The light catches her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO10",
    title: "라이덴 쇼군 원작 10 · 신사 참배 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone steps at the bottom, with the step at her heels giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the wide sleeves hanging and a formal white cord across the obi. She stands at the offering box with her head bowed.\n\nHer mouth sets firm and even, chin settles toward her shoulder, eyes drop to her wrist.\n\nA shrine courtyard with a torii gate and a rope of white paper streamers. An offering box with its slats half open, between her and the light. The background keeps its distance.\n\nMorning light comes through the torii in a long band, while the stone keeps a cool grey sheen. The highlight rests on the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO11",
    title: "라이덴 쇼군 원작 11 · 연습복 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the raked sand; the post at her hip fixes the camera height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA short-sleeved practice gi in deep indigo with the braid bound back. She holds a wooden practice blade at her side with both hands.\n\nHer mouth stays still and composed, chin lifts toward the open air, eyes settle on the lens.\n\nA swept yard at the side of the shrine with a practice post and raked sand. A wooden practice blade leaning on the post, within a hand of her. The background keeps its distance.\n\nAfternoon light comes over the roof eave, while the sand holds a bright even field. The highlight rests on her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO12",
    title: "라이덴 쇼군 원작 12 · 유카타 저녁 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the stone lane; the stones at her heels fixes the camera height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe yukata with the sash tied at the back and wooden sandals. She walks the lane with a paper bag in one hand.\n\nHer mouth barely moves at all, chin inclines to one side, eyes settle beyond the frame.\n\nThe side lane of the festival with the stalls behind and fewer lanterns, a wooden sandal left against the wall by her right heel. The background keeps its distance.\n\nThe lanterns thin out toward the end of the lane. The wet stones take a little of the glow. The brightest edge falls on the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO13",
    title: "라이덴 쇼군 원작 13 · 독서 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the mat at her knees giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the outer robe folded at her knees and the collar crossed left over right. She reads a scroll by the low lamp with one finger tracing a line.\n\nHer mouth keeps its own counsel, her chin stays tucked down, and her eyes hold steady and cool.\n\nThe low desk in the inner chamber with a scroll stand open. A brush resting across the ink stone, between her and the light. Open air keeps the top clear.\n\nThe lamp throws a warm circle over the scroll. The lacquer stand gives a narrow shine. The brightest edge falls on her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO14",
    title: "라이덴 쇼군 원작 14 · 여행 망토 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the wet stone; the wet step at her heels fixes the camera height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA travelling cloak in deep indigo over the kimono with the hood pushed back. She steps down onto the pier with one hand on the mooring rope.\n\nHer mouth quirks to one side, chin tips toward the floor, eyes travel slowly sideways.\n\nThe stone steps down to the harbour water where a boat is tied. A wet rope trailing on the steps, between her and the light; the back plane falls away quiet.\n\nHarbour light comes off the water in a wide sheet, while the wet steps carry it up to her feet. The highlight rests on the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO15",
    title: "라이덴 쇼군 원작 15 · 신사 등불 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the lantern row above giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the sleeves caught up by a violet cord and the obi tied high. She hangs a paper lantern on its hook with both hands raised.\n\nHer mouth loses its tension by degrees; her chin stays perfectly level; her eyes stay wide and clear.\n\nThe covered corridor of the shrine with lanterns hung in a row. A spare lantern waiting on the bench, by her right heel. Open air keeps the top clear.\n\nThe hanging lanterns warm the corridor one by one. The boards take the light in strips. The brightest edge falls on her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO16",
    title: "라이덴 쇼군 원작 16 · 알현 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the lacquered floor, the lacquer at her feet carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe formal kimono with the long train spread behind her and the fan-shaped pin bright above one ear. She sits on the dais with her hands composed and her eyes level.\n\nHer mouth gives away only a trace and her chin settles toward her shoulder; her eyes rest on something small.\n\nThe dais end of the great hall with the screen painted in gold behind, a fan-shaped pin box open on the step by her right heel. The upper band stays plain.\n\nThe gold screen throws a warm light back into the hall, and the lacquer answers with a long gleam. The light catches the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENO17",
    title: "라이덴 쇼군 원작 17 · 여름 기모노 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet rock at the bottom, with the open water above giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA pale summer kimono with a wave pattern and a thin violet sash. She stands on the rocks with her hem gathered in one hand.\n\nHer mouth keeps a mild curve and her chin lifts toward the open air; her eyes lower under their lashes.\n\nThe rocks below the harbour wall where the tide has drawn back, a coil of mooring rope caught on the rock within a hand of her. The edges settle into silence.\n\nThe sun stands high and the water throws light up, and the wet rock shines in patches. The light catches her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V102-RAIDENB01",
    title: "라이덴 쇼군 전투 01 · 무상의 일심 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the burnt grass, the low cloud above carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the shoulder plates and the sleeves bound back, the braid streaming. She draws the blade in a single line and violet light tears across the field.\n\nHer mouth rests half open and her chin inclines to one side; her eyes find the open sky.\n\nThe open field where the grass has been cut flat by an earlier strike. A scorched line running through the grass, at her left hip; the background keeps its distance.\n\nViolet light gathers along the scorched ground, while the blade edge holds a burning line. The highlight rests on the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB02",
    title: "라이덴 쇼군 전투 02 · 나기나타 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed dirt, the smoke above carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe armour plates over the kimono with the obi cinched tight. She sweeps the naginata in a wide arc and the grass bends flat away from it.\n\nHer mouth eases into something almost kind and her chin stays tucked down; her eyes rest where the light falls.\n\nA low rise in the field with the broken line of a palisade beyond. A split shield lying on its face, just past her elbow; the frame leaves her headroom.\n\nThe smoke thins enough for the sun to burn through, and the shield boss keeps one bright point. The light catches her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB03",
    title: "라이덴 쇼군 전투 03 · 번개 눈 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the lacquered floor at the bottom, with the lacquer at her heels giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the collar open and the long braid swinging free. She steps out of the electro sigil and her eyes burn violet.\n\nHer mouth keeps a steady unconcerned set, chin tips toward the floor, eyes hold the lens and stay.\n\nThe hall with the screen thrown open and the storm light coming in, a lacquer stand knocked on its side a stride behind her. The back plane falls away quiet.\n\nStorm light flashes through the open screen, while the lacquer throws each flash back. The highlight rests on the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB04",
    title: "라이덴 쇼군 전투 04 · 뇌운 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet moss, the lantern stump at her hip carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono sleeves torn at one cuff and the obi loose. She raises both arms and lightning falls in a ring around the cherry trees.\n\nHer mouth parts on a quiet breath, chin stays perfectly level, eyes fix on a point far off.\n\nThe garden under a storm with the cherry branches bending, a stone lantern split by a strike in the open middle. Open air keeps the top clear.\n\nThe storm light comes from every side at once, and the wet moss holds a violet sheen. The light catches her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB05",
    title: "라이덴 쇼군 전투 05 · 신사 결전 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone steps at the bottom, with the gate beam above giving the lens its height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe formal kimono with the white cord snapped at the obi. She cuts through the torii shadow with one hand on the sheath.\n\nHer mouth stays quiet and level, chin rises past the frame, eyes follow one slow horizontal line.\n\nThe torii gate at night with the paper streamers lifting in the wind, a broken lantern on the stone step within a hand of her. The back plane falls away quiet.\n\nOne lamp at the shrine throws the gate in silhouette, and the streamers flash white with each strike. The light catches the violet pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB06",
    title: "라이덴 쇼군 전투 06 · 항구 결전 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet concrete, the bollard at her hip carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe travelling cloak burned at the hem over the kimono. She walks out of the surf with the blade still drawn.\n\nHer mouth settles into a considering line; her chin drops behind her fist; her eyes hold on a distant point.\n\nThe breakwater where the spray comes over the concrete. A snapped mooring line whipping in the wind, just past her elbow. The backdrop stays flat and light.\n\nStorm light comes off the water and the sky, and the wet concrete shines in a long sheet. The light catches her fan-shaped pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB07",
    title: "라이덴 쇼군 전투 07 · 일격 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed earth, the packed earth at her heels carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono with the shoulder plates cracked and the sleeve bound at the elbow. She drives the blade forward and violet arcs spiral around her arm.\n\nHer mouth holds a faint downward pull, chin inclines to one side, eyes drift down and away.\n\nThe middle of the field where the ground has been driven into a shallow pit. A helmet half buried at the rim, just past her elbow. The distance stays undisturbed.\n\nDust hangs in the air and splits the light, while the blade edge burns through it. The highlight rests on the violet hairpin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V102-RAIDENB08",
    title: "라이덴 쇼군 전투 08 · 전후 · LoRA 0.5",
    category: "라이덴 쇼군",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라이덴 쇼군",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the black ash; the ash at her boots fixes the camera height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nThe kimono grey with ash and the obi hanging loose, the braid undone. She stands alone in the burned field with the blade point-down in the earth.\n\nHer mouth tightens and eases again while her chin dips toward her collar and her eyes keep low and steady.\n\nThe field after the strike with the grass burned away to bare earth. A standard fallen across the ash, by her right heel. Depth runs out behind her.\n\nThe last light lies along the ash field, and the ash glows faintly at its edges. The light catches her pale gold pin. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
