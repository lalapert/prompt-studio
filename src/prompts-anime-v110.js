// 카라 애니메(v110) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v110.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 3배치 — 캐릭터 6명 × 24장 = 144장.
// A형 3명(제이드·에어리스·에스데스) + B형 3명(스파클·푸리나·아스트라 야오).
// A 16+8 · B 20+4(전투 36장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 8에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V110_WORKS = [
  {
    title: "아카메가 벌한다",
    anime: [
  {
    id: "KA-V110-ESDEATHO01",
    title: "에스데스 원작 01 · 제국 장군 제복 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the marble floor, the window arch above carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer imperial general uniform in white with silver epaulettes and a high collar. She walks the corridor with the dispatch held behind her back.\n\nHer mouth holds a stubborn line, chin sinks toward the ground, eyes rise to meet the view.\n\nAn imperial palace corridor of white marble with tall windows set between the columns, a brass seal left on the window ledge just past her knee. The distance reads faint.\n\nCold daylight comes down the corridor in long bars. The polished marble keeps a white band. The shine gathers at the bright epaulette above her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO02",
    title: "에스데스 원작 02 · 흑색 장군 코트 · LoRA 0.5",
    category: "에스데스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 24mm lens, framing from the crown of her head to the middle of her thigh; the map edge at her waist fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer black general coat with the silver braid at the cuffs. She stands at the map table with one finger on a marked line.\n\nHer mouth eases into something warmer and her chin lifts to the glow; her eyes hold the lens steady.\n\nA war room with a great map table and the banners standing along the wall, a pair of dividers left on the map within an arm reach. Headroom stays wide.\n\nLamps over the map throw a warm pool on the paper, and the table varnish keeps a long shine. The brightest edge falls on the silver epaulettes on both shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO03",
    title: "에스데스 원작 03 · 남방 원정 코트 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet mud; the mud at her boots fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA southern campaign coat in white wool with an ice blue lining. She stands at the palisade with the coat open and her arms folded.\n\nHer mouth rests easy and wide; her chin lifts off her collar; her eyes settle on the distance.\n\nA jungle outpost where the palms press against the palisade and the air hangs damp, a machete stuck in the post past her near arm. A still band sits overhead.\n\nGreen light filters down through the palms. The wet leaves carry a heavy shine. The glow settles on the ice blue lining at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO04",
    title: "에스데스 원작 04 · 검술 연무복 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the sanded floor; the blade rack at her hip fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer training uniform with the sleeves rolled and the collar open. She holds a practice saber low with her weight on the back foot.\n\nHer mouth settles into a grave set while her chin tips into the light and her eyes soften at the edges.\n\nA drill hall with a sanded floor and racks of practice blades along the wall. A spare scabbard left on the bench, in the near foreground; the far depth falls away.\n\nHigh windows throw a flat white over the hall; the blade rack keeps a thin line. The glow settles on the bright epaulette above her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO05",
    title: "에스데스 원작 05 · 회의용 정장 · LoRA 0.5",
    category: "에스데스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the desk edge at her hip giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA tailored navy suit jacket over a black shirt. She stands at the desk with the letter open in one hand.\n\nHer mouth stays soft and still and her chin sets with her jaw; her eyes fix on the far distance.\n\nA study with a tall bookcase and a wide desk set before the fireplace, a candle stub burned low on the desk at her free hand. Open air sits above her.\n\nFirelight moves low across the study. The desk leather keeps a red sheen, and the rim of it finds the black shirt at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO06",
    title: "에스데스 원작 06 · 얼음 사냥 코트 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed snow, the branch at her hip carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer ice hunt coat in pale blue wool with a fur collar. She stands on the ridge with the wind pulling at her coat.\n\nHer mouth opens once and closes, her chin comes up level, and her eyes drift down and back.\n\nA snowfield where the wind has cut long ridges into the drift. A frozen branch standing out of the snow, behind her stance; a broad margin opens above.\n\nA pale sun sits low and the snow glows, while the drift keeps a blue edge. A bright line runs along the epaulettes at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO07",
    title: "에스데스 원작 07 · 온천 여관 기모노 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the veranda boards, the inn eaves above carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA pale blue kimono with a dark obi at her waist. She sits on the veranda edge with her feet turned toward the pool.\n\nHer mouth stays still and sure and her chin keeps a slight angle; her eyes settle low and even.\n\nA hot spring inn with a wooden veranda and steam drifting over the pool. A folded towel set on the veranda rail, at her free hand. The far field stays open.\n\nSteam softens the light from the pool, while the wet boards keep a warm shine. The light pools on the dark obi at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO08",
    title: "에스데스 원작 08 · 황궁 무도회 가운 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the polished floor, the crystal lights above carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer ball gown in ice blue satin with silver embroidery. She pauses at the foot of the stair with one hand on the rail.\n\nHer mouth keeps a private curve, her chin turns a degree to her left, and her eyes stay level and clear.\n\nA grand hall with a polished floor and crystal lights hanging in a row. A fallen glove lying near the stair, behind her stance. The upper frame stays clear.\n\nThe crystal lights scatter over the hall; the floor keeps a long bright band. The light catches the silver embroidery at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO09",
    title: "에스데스 원작 09 · 잠행 망토 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet stones at the bottom, with the awning line above giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA dark travelling cloak over the uniform. She draws the hood forward with one hand and keeps to the wall.\n\nHer mouth looks cut from stone, her chin holds with a steady set, and her eyes move away and return.\n\nA back street of the capital where the awnings hang low and the stones stay wet. A tipped crate lying against the wall, between her and the glow; the upper frame stays clear.\n\nOne lamp lights the alley in a small circle, while the wet stone holds a thin gold line. The light pools on the silver braid at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO10",
    title: "에스데스 원작 10 · 전술 재킷 · LoRA 0.5",
    category: "에스데스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the map board at her waist giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer tactical jacket in white with the map case at her belt. She marks a line on the board with a grease pencil.\n\nHer mouth settles into a frown, her chin angles off the vertical, and her eyes keep a cool distance.\n\nA field command post with a map board and a lamp hung from the tent frame. A marked map curling at one corner, between her and the glow; a wide margin sits above her.\n\nThe lamp throws a hard circle on the map. The map paper keeps a warm glow, and the brightest edge falls on the silver braid at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO11",
    title: "에스데스 원작 11 · 행군 대코트 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the frozen road at the bottom, with the hill line above giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer march uniform with the greatcoat across her shoulders. She walks the road with the greatcoat swinging at her back.\n\nHer mouth turns down a hair and her chin stays drawn low; her eyes lift to the glow.\n\nA march road cut through the snow with the hills rising on either side, a dropped standard leaning in the drift just past her knee. Clear air fills the upper band.\n\nA low sun lays a long gold on the snow, while the ice on the road keeps a bright skin. The glow settles on the silver braid at her cuff. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO12",
    title: "에스데스 원작 12 · 휴가 원피스 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wooden step, the wooden step at her heels carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA simple white dress with a thin silver belt. She stands at the mooring post with one hand on the rope.\n\nHer mouth melts into a laugh while her chin tucks toward her collarbone and her eyes turn aside and come back.\n\nA lake village where the houses stand on stilts above the water. A small boat tied at the step, between her and the glow; the backdrop keeps quiet.\n\nThe lake throws the sky back in one pale sheet; the water keeps a soft grey light. The glow settles on the thin silver belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO13",
    title: "에스데스 원작 13 · 겨울 장군 제복 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the post rail at her hip carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer winter uniform with the fur hat and the long gloves. She stands at the post rail with the gloves drawn to her wrists.\n\nHer mouth curves at the far edge; her chin angles off the vertical; her eyes flick aside and back.\n\nA border outpost with a watchtower and the wire running along the ridge. A frosted lantern hung at the post, beyond the frame corner. The top edge stays calm.\n\nThe lantern throws a small warm ring on the snow. The wire picks up a white line. The glow settles on the silver epaulettes on both shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO14",
    title: "에스데스 원작 14 · 마차 여행복 · LoRA 0.5",
    category: "에스데스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the carriage floor at her boots fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer carriage coat in navy wool with a silver clasp. She sits with the map open across one knee.\n\nHer mouth parts around an unspoken word, chin rests on her knuckles, eyes rest past the edge of frame.\n\nThe inside of a carriage with the seats faced and the glass running with rain, a folded timetable on the opposite seat by her forward foot. The frame holds its air.\n\nRain light comes through the glass in streaks. The wet glass keeps a grey shine. The rim of it finds the silver clasp at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO15",
    title: "에스데스 원작 15 · 훈련 셔츠 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed earth, the post base at her hip carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA light field shirt with the collar open and the sleeves rolled. She rests one hand on a post and looks down the row.\n\nHer mouth lifts at the very edge while her chin hangs just below centre and her eyes flick aside and back.\n\nA barrack yard of packed earth with the training posts standing in a row. A wooden sword leaning on a post, past her near arm. The far depth falls away.\n\nA hard overhead sun floods the yard; the post wood keeps a pale edge. The light catches the rolled sleeve at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHO16",
    title: "에스데스 원작 16 · 얼음 정원 드레스 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the frosted path, the fountain rim at her hip carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer ice garden dress in white lace with a blue sash. She stands at the frozen fountain with one hand on the rim.\n\nHer mouth holds a dry edge, chin settles into a square line, eyes settle on the distance.\n\nA palace garden where the fountain stands frozen and the hedges wear frost. A frozen rose standing on the rim, beyond the frame corner. The far depth falls away.\n\nA cold clear light fills the garden, while the ice on the fountain holds a blue glow. The light pools on the blue sash at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ESDEATHB01",
    title: "에스데스 전투 01 · 얼음 창 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the ice; the shard at her hip fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer white uniform with the coat open and the gloves tight. She lifts one hand and a spear of ice forms and flies from her palm.\n\nHer mouth turns up at one edge and her chin draws back half an inch; her eyes rest on the near edge.\n\nAn open snow plain where the wind has scoured the ground to ice, a splintered lance standing on end in the near foreground. The far field stays open.\n\nA cold glare comes off the plain, and the ice throws it back in hard points. The glow settles on the epaulette edge at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB02",
    title: "에스데스 전투 02 · 시간 정지 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the frozen floor, the canyon rim above carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nThe black general coat with the braid loose at the cuffs. She spreads her fingers and the air around her goes still and white.\n\nHer mouth stays shut through her breath, chin angles to her shoulder, eyes slide toward the glow.\n\nA frozen canyon where the falls hang still and the air stands glassy. A frozen spray hanging in the air, past her near arm. The overhead band stays quiet.\n\nThe frozen fall holds the light in a blue wall, and the ice keeps a bright edge. A bright line runs along the silver epaulette on her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB03",
    title: "에스데스 전투 03 · 대검 강타 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the sanded floor at the bottom, with the hall beams above giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nThe training shirt with the sleeves torn back and the collar open. She brings a great saber down and the sand lifts in a wall.\n\nHer mouth stays quiet and closed, her chin sits square to the lens, and her eyes stay calm and cool.\n\nThe drill hall with the sand scored deep and the racks knocked flat. A snapped blade lying on the sand, at her leading edge; the backdrop reads soft and plain.\n\nThe high windows burn white in the dust. The sand holds a pale skin. The highlight rests on the torn sleeve at her elbow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB04",
    title: "에스데스 전투 04 · 기병 돌격 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry ground, the dust line above carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA pale battle coat in ice blue wool over the uniform. She drives forward with one arm out and frost spreading from her feet.\n\nHer mouth stays gravely still, chin turns a degree to her left, eyes slide toward the glow.\n\nAn open plain of dry grass with the dust rising in a long line, a broken lance lying in the grass at her leading edge. The upper reach stays empty.\n\nA low sun turns the dust to gold. The grass carries a long gold line, and the brightest edge falls on the epaulettes at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB05",
    title: "에스데스 전투 05 · 얼음 감옥 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet stone at the bottom, with the cell arch above giving the lens its height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nThe campaign coat with the lining turned out and the collar up. She closes one fist and a cage of ice closes around the cell.\n\nHer mouth presses thin at the corners and her chin keeps its height; her eyes follow the light down.\n\nA stone cell block where the bars stand thick and the floor is wet. A broken chain lying under the bars, between her and the glow. The frame keeps its headroom.\n\nOne torch lights the block from the passage. The wet bars keep a red glint, and the light catches the silver epaulettes on both shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB06",
    title: "에스데스 전투 06 · 피격 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the scorched stone; the smoke above fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer imperial uniform with the epaulettes bright and the collar torn. A blast turns her shoulder and she plants one boot on the parapet.\n\nHer mouth rests in a firm line and her chin holds with a steady set; her eyes lift to the glow.\n\nA fortress wall where the stones are scorched and the smoke rolls along the parapet. A spent shell lying on the walk, within an arm reach; the top edge stays calm.\n\nFire below lights the smoke from beneath. The scorched stone keeps an orange glow, and the shine gathers at the silver epaulette on her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB07",
    title: "에스데스 전투 07 · 필살 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the ice floor, the frost floor at her boots carrying the lens height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nA white riding coat with the collar high. She raises both arms and the whole hall closes in a lattice of ice.\n\nHer mouth warms into a smile, her chin turns to the far side, and her eyes settle into shadow.\n\nA hall of ice with pillars rising clear and the floor laid in frost, a single frozen bloom standing at the centre beyond the frame corner. The depth behind her softens.\n\nThe ice vault carries the light down in a pale wash; the floor throws it back in a mirror. The light pools on the bright epaulette above her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ESDEATHB08",
    title: "에스데스 전투 08 · 검무 · LoRA 0.5",
    category: "에스데스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에스데스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, esdeath, akame ga kill, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the polished floor; the stair rail at her hip fixes the camera height.\n\nAn anime illustration of Esdeath, a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders. A tall strong frame with long limbs. The silver epaulettes at her shoulders are her own signature pieces on every card. She is Esdeath from Akame ga Kill. Her palette stays ice blue, bone white and navy. 1.2::a long narrow face, ice-blue eyes and long pale blue hair from a centre part stay exactly the same::\n\nHer ball gown with the skirt torn at the hem. She turns through a blade arc and the frost follows the hem.\n\nHer mouth tightens near the centre and her chin stays proud and high; her eyes stay open and still.\n\nThe grand hall with the floor swept clear and the lights gone low. A fallen glove lying on the polished floor, at her leading edge; the far depth falls away.\n\nThe few remaining lights make long bars on the floor, while the polish keeps a thin white line. The light pools on the torn hem of her skirt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V110-ASTRAO01",
    title: "아스트라 야오 원작 01 · 무대 의상 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the rig above carrying the lens height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer stage outfit in silver and violet with a short cape. She stands at the mark with the microphone held low.\n\nHer mouth narrows into a seam, her chin presses into her fingertips, and her eyes hold a dry amusement.\n\nA concert stage with the rig lowered and the boards marked at the centre. A coiled cable left at the mark, behind her stance; the top of the picture stays bare.\n\nThe rig throws a clean white column on the mark. The boards answer in a pale band, and the light catches the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO02",
    title: "아스트라 야오 원작 02 · 리허설 복 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the studio floor at the bottom, with the bench edge at her hip giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA rehearsal set in grey jersey with loose trousers. She checks a step in the mirror with one arm out.\n\nHer mouth stays even and grave; her chin lifts off her collar; her eyes travel back to the camera.\n\nA dance studio with a long mirror and a barre running along the wall, a towel left on the bench at her free hand. The upper reach stays empty.\n\nThe mirror wall spreads the light evenly. The floor holds a clean reflection, and the highlight rests on the silver feather at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO03",
    title: "아스트라 야오 원작 03 · 스트리트 재킷 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet paving; the wet paving at her boots fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer street jacket in violet leather over a black top. She walks the paving with the jacket open and her hands in her pockets.\n\nHer mouth keeps a cool discipline; her chin rests low at her neck; her eyes warm a degree.\n\nA city street where the signs burn in colour and the rain lies on the paving, a dropped flyer stuck to the kerb beyond the frame corner. A still band sits overhead.\n\nNeon spills across the wet paving in colour. The paving carries every sign a long way, and the shine gathers at the feathered pin above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO04",
    title: "아스트라 야오 원작 04 · 녹음실 셔츠 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 50mm lens, framing from the crown of her head to a point just above her knees; the stand base at her hip fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA recording studio shirt with the sleeves rolled. She leans to the microphone with the headphones around her neck.\n\nHer mouth stays soft and still, chin rises on a breath, eyes stay quiet and level.\n\nA recording booth with a microphone on its stand and the glass dark behind it. A spare pop filter left on the stool, at her leading edge. The upper frame stays clear.\n\nThe booth lamp throws a soft ring on the stand; the glass keeps a dull grey face. The brightest edge falls on the silver feather at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO05",
    title: "아스트라 야오 원작 05 · 호텔 로브 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the suite carpet; the suite carpet at her bare feet fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer hotel suite robe in silver silk. She sits on the sofa arm with the tray across her knee.\n\nHer mouth stays gravely still and her chin sets with her jaw; her eyes settle low and even.\n\nA hotel suite with a wide window and a low sofa set before it. An empty flute on the low table, behind her stance. The overhead band stays quiet.\n\nThe city burns low beyond the glass, while the window holds it in a wide sheet. The light catches the ornament in her dark waves. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO06",
    title: "아스트라 야오 원작 06 · 카페 원피스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 28mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA cafe dress in silver knit with a dark skirt. She sits at the table with the cup held in both hands.\n\nHer mouth melts into a laugh; her chin tucks toward her collarbone; her eyes carry a quiet weight.\n\nA small cafe with a corner table and the window running with rain. A folded napkin set on the saucer, beyond the frame corner; the top of the picture stays bare.\n\nRain light comes through the glass in streaks. The cup keeps a white point, and the light pools on the silver ornaments in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO07",
    title: "아스트라 야오 원작 07 · 공항 코트 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the lounge carpet, the glass wall above carrying the lens height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer airport coat in silver grey with a long scarf. She stands at the glass with the pass in one hand.\n\nHer mouth eases into something warmer, chin falls with her shoulders, eyes settle low and even.\n\nAn airport lounge with rows of seats and the wide glass running to the runway, a folded newspaper left on the seat at her free hand. A wide margin sits above her.\n\nA cold daylight comes off the runway glass, while the floor takes a pale band. The glow settles on the silver feather at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO08",
    title: "아스트라 야오 원작 08 · 옥상 드레스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the rooftop tile; the wall top at her hip fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA rooftop dress in violet satin with a thin belt. She leans on the wall with the glass in one hand.\n\nHer mouth holds a level calm while her chin turns from the camera and her eyes keep a cool distance.\n\nA hotel rooftop with a low wall and the skyline standing beyond it. A low planter set on the wall top, at the frame edge beside her; the distance reads faint.\n\nThe city glows below and the sky goes deep. The wall stone keeps a warm edge, and the glow settles on the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO09",
    title: "아스트라 야오 원작 09 · 앨범 재킷 수트 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the studio floor; the studio floor at her feet fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer album cover suit in black with silver pins. She stands before the backdrop with one shoulder turned.\n\nHer mouth holds a faint amusement and her chin comes up level; her eyes hold a dry amusement.\n\nA photo studio with a paper backdrop and the lights standing on their stands, a lens cap lying on the floor behind her stance. The upper frame breathes.\n\nThe studio lights blaze white across the backdrop; the paper keeps a flat bright face. The rim of it finds the silver ornaments in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO10",
    title: "아스트라 야오 원작 10 · 비 코트 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet paving, the wet paving at her boots carrying the lens height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA rainy day coat in violet with a wide hood. She stands at the step with the hood back and the umbrella closed.\n\nHer mouth stays firmly shut while her chin lifts off her collar and her eyes turn aside and come back.\n\nA street under steady rain with the shop lights running down the wet paving. A wet flyer stuck to the step, just past her knee. The backdrop keeps its distance.\n\nShop light runs down the wet paving in colour; the paving holds it in long bands. The brightest edge falls on the feathered pin above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO11",
    title: "아스트라 야오 원작 11 · 겨울 코트 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer winter coat in silver wool with a fur collar. She stands at the bench with her hands in her pockets.\n\nHer mouth curves at the far edge and her chin stays proud and high; her eyes stay level and clear.\n\nA street under snow with the lamps hooded and the awnings heavy. A snow covered bench pushed against the wall, a pace to her right; headroom stays wide.\n\nLamp light sifts through the falling snow. The snow holds the light in a soft field, and the brightest edge falls on the ornament in her dark waves. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO12",
    title: "아스트라 야오 원작 12 · 연습 재킷 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 24mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the room rug at her feet giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA practice leotard under a loose jacket. She sits on the stool with a note sheet across her knee.\n\nHer mouth parts around an unspoken word, chin eases down slightly, eyes slide toward the glow.\n\nA small practice room with a keyboard in the corner and a mirror on one wall. A pencil stub left on the keyboard lid, between her and the glow. The overhead band stays quiet.\n\nThe mirror spreads the lamp in a wide wash. The keyboard lid keeps a clean shine. The light pools on the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO13",
    title: "아스트라 야오 원작 13 · 정원 원피스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the deck boards; the sky above fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer garden dress in violet cotton with a straw hat. She stands at the bed with the hat held at her side.\n\nHer mouth settles into a frown; her chin rises on a breath; her eyes hold a stubborn line.\n\nA rooftop garden with raised beds and a low rail around the edge. A watering can set on the rail, behind her stance. The backdrop keeps quiet.\n\nThe evening light lies low across the beds; the leaves hold a warm edge. The highlight rests on the feathered pin above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO14",
    title: "아스트라 야오 원작 14 · 기차 정장 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the saloon carpet at her feet fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA train suit in silver with a violet scarf. She sits by the window with the magazine closed in her lap.\n\nHer mouth curves very slightly while her chin falls with her shoulders and her eyes hold a stubborn line.\n\nA train saloon with a table under the window and the countryside running past, a coffee cup left on the table, a pace to her right. Clear air fills the upper band.\n\nThe passing light moves across the saloon, and the table keeps a long pale band. A bright line runs along the feathered pin above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO15",
    title: "아스트라 야오 원작 15 · 해변 원피스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the boardwalk; the sea line above fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer beach dress in black with a violet sash. She walks the boards with the sandals in one hand.\n\nHer mouth turns up at one edge, chin stays drawn low, eyes settle on the distance.\n\nA boardwalk along a pale beach with the sea running flat to the horizon, a straw hat left on the boards beyond the frame corner. Depth thins behind her.\n\nA broad sea light fills the whole sky. The wet boards keep a silver sheen, and the shine gathers at the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO16",
    title: "아스트라 야오 원작 16 · 파티 드레스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the ballroom carpet; the carpet at her heels fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA party dress in black sequins with a short hem. She rests one shoulder against the table with her glass raised.\n\nHer mouth drops a fraction, chin presses into her fingertips, eyes slide toward the glow.\n\nA hotel ballroom with the tables set back and the lights turned low. A place card standing on the nearest table, between her and the glow. The backdrop keeps quiet.\n\nThe low lights warm the room in gold; the glasses catch them in points. The light pools on the silver feather at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO17",
    title: "아스트라 야오 원작 17 · 주얼리 화보 드레스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the set floor at the bottom, with the tray edge at her hip giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer jewelry ad dress in black with silver chains. She stands before the backdrop with one hand lifted to her ear.\n\nHer mouth turns down a hair, chin settles into a square line, eyes narrow with interest.\n\nA small shoot set with a black backdrop and the lights close in. A velvet tray of rings left on the stool, by her forward foot; the far field stays open.\n\nThe close lights make a bright pool on the backdrop. The velvet tray keeps a soft sheen. The highlight rests on the silver ornaments in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO18",
    title: "아스트라 야오 원작 18 · 팬미팅 블라우스 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the platform boards at the bottom, with the stage edge at her hip giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA fan meeting blouse in violet with a soft neck bow. She sits on the stage edge with the gift box in her lap.\n\nHer mouth opens on half an answer, chin draws back half an inch, eyes travel back to the camera.\n\nA small event stage with a low platform and the chairs set out in rows. A ribbon spool left on the stage edge, by her forward foot. The distance stays pale.\n\nThe hall lights fall warm on the platform, and the boards keep a soft gold shine. The brightest edge falls on the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO19",
    title: "아스트라 야오 원작 19 · 화보 재킷 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the lot ground, the stand base at her hip carrying the lens height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer magazine shoot jacket in black leather. She leans on the painted wall with one boot flat against it.\n\nHer mouth curves with long patience and her chin keeps a slight angle; her eyes rest unblinking.\n\nAn open lot with a painted wall and the lights set on their stands. A reflector leaning on its stand, past her near arm; the background lies flat.\n\nThe lights bounce off the painted wall in a warm wash; the wall keeps a bright face. The shine gathers at the silver ornaments in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAO20",
    title: "아스트라 야오 원작 20 · 야간 카디건 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the step edge at her hip giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA late night cardigan over a plain dress. She sits on the step with the bag beside her.\n\nHer mouth rests in a firm line, chin turns to the far side, eyes drift down and back.\n\nA small alley where the sign light spills across the paving, a dropped receipt set on the step by her forward foot. A broad margin opens above.\n\nSign light spills a hard white across the alley, and the wet paving carries it in a band. The highlight rests on the ornament in her dark waves. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-ASTRAB01",
    title: "아스트라 야오 전투 01 · 음파 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stage boards at the bottom, with the fallen rig above giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer stage outfit with the cape torn free. She lifts the microphone and a ring of sound rolls out across the hall.\n\nHer mouth rises to a challenge while her chin rests low at her neck and her eyes lift to the glow.\n\nThe stage where the rig has fallen and the boards stand bare. A broken monitor lying at the mark, in the near foreground; the top of the picture stays bare.\n\nOne work lamp burns on the empty stage; the boards carry a white line. A bright line runs along the silver ornaments in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ASTRAB02",
    title: "아스트라 야오 전투 02 · 마이크 스탠드 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cracked paving at the bottom, with the dark boards above giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nThe album suit with the jacket open. She swings the stand down and a shock runs along the paving.\n\nHer mouth draws in for a heartbeat; her chin eases down slightly; her eyes rise to meet the view.\n\nThe street where the signs have gone dark and the paving is cracked. A fallen sign box lying in the road, beyond the frame corner; open air sits above her.\n\nOne sign still burns at the corner; the wet paving holds it in pieces. The light pools on the feathered ornament in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ASTRAB03",
    title: "아스트라 야오 전투 03 · 스포트라이트 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the roof deck; the stand base at her hip fixes the camera height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nA battle jacket in silver with violet piping. She points one hand up and a spotlight beam sweeps the roof.\n\nHer mouth sets with quiet certainty and her chin angles to her shoulder; her eyes follow the light down.\n\nA rooftop set with the lights rigged and the city dark behind, a light stand tipped on its side just past her knee. The distance stays pale.\n\nThe spotlights cut the night in black lines, while the deck takes each line. The shine gathers at the ornament in her dark waves. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-ASTRAB04",
    title: "아스트라 야오 전투 04 · 하모니 · LoRA 0.5",
    category: "아스트라 야오",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스트라 야오",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, astra yao, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the booth floor at the bottom, with the booth floor at her boots giving the lens its height.\n\nAn anime illustration of Astra Yao, a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair. A tall hourglass frame with a narrow waist. The feathered ornaments in her hair are her own signature pieces on every card. She is Astra Yao from Zenless Zone Zero. Her palette stays violet, black and silver. 1.2::a soft oval face, violet eyes and feathered ornaments in long dark waves stay exactly the same::\n\nHer rehearsal set with the sleeves pushed up. She throws both arms wide and the booth fills with a single ringing tone.\n\nHer mouth returns to a calm set, her chin angles to her shoulder, and her eyes rest unblinking.\n\nThe booth where the glass has cracked and the stand stands bare. A cracked headphone lying on the floor, past her near arm; a still band sits overhead.\n\nThe booth lamp flares and the glass goes white; the floor throws it back in a pool. A bright line runs along the pale feathers above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V110-JADEO02",
    title: "제이드 원작 02 · 검은 테일러드 수트 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the green felt, the chip stack at her wrist carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer black tailored suit jacket over a pale gold blouse and a long black skirt. She stands behind the table with one hand resting on the rail.\n\nHer mouth presses flat and level; her chin stays set and forward; her eyes settle low and even.\n\nA casino floor of green baize tables with crystal chandeliers hanging low over the felt. A stack of chips squared at the table rail, at the frame edge beside her. Headroom stays wide.\n\nChandelier light falls in warm pools across the felt. The polished rail carries a thin gold edge, and the glow settles on the jade ring above her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO03",
    title: "제이드 원작 03 · 에메랄드 이브닝 드레스 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the marble floor; the column base at her hip fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer emerald evening gown in deep green silk with a beaded bodice. She pauses between the columns with one gloved hand at her waist.\n\nHer mouth stays still and sure, her chin sets with her jaw, and her eyes turn aside and come back.\n\nA ballroom with tall mirrors between the columns and a marble floor laid in a dark pattern. A crystal glass left on a side table, at her free hand. The far field stays open.\n\nMirror light doubles every lamp in the room. The marble keeps a long pale band, and the light catches the jade ring on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO04",
    title: "제이드 원작 04 · 딜러 제복 · LoRA 0.5",
    category: "제이드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 28mm lens, framing from the crown of her head to the middle of her thigh; the low lamp above fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA dealer vest of dark green wool with a green shirt and a bow tie. She deals a card across the felt with a steady wrist.\n\nHer mouth holds a dry edge while her chin tucks toward her collarbone and her eyes travel back to the camera.\n\nA card table under a low lamp with the chairs pushed in and the rail wiped clean. A fresh deck squared beside the shoe, at her free hand. The top of the picture stays bare.\n\nThe low lamp throws one bright circle on the cards, while the card backs give a small green shine. The highlight rests on the jade ring above her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO05",
    title: "제이드 원작 05 · 금고 감독관 복 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the steel floor; the steel floor at her heels fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer vault supervisor coat in black wool with brass buttons. She stands at the open vault door with a ledger under one arm.\n\nHer mouth curves very slightly; her chin angles off the vertical; her eyes keep their own counsel.\n\nA vault corridor of steel doors with the lamps set in a line along the ceiling, a brass key ring hanging from the wall hook behind her stance. The distance stays pale.\n\nLamp light runs the corridor in an even white line. The steel doors hold a cold sheen, and the rim of it finds the jade ring above her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO06",
    title: "제이드 원작 06 · 여행 코트 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the pale paving; the bench back at her hip fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA long travelling coat of bottle green with a leather belt. She walks the boulevard with the coat open and her hands at her sides.\n\nHer mouth narrows into a seam; her chin settles into a square line; her eyes soften at the edges.\n\nA wide boulevard of pale stone where the shop fronts stand in a curved row. A folded newspaper left on a bench, past her near arm; headroom stays wide.\n\nA soft morning light comes down the boulevard. The shop glass keeps a pale sheet of it. The shine gathers at the green gem on her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO07",
    title: "제이드 원작 07 · 오피스 블라우스 · LoRA 0.5",
    category: "제이드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the desk leg at her knee giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer gold-trimmed office blouse with a high collar and a black pencil skirt. She stands at the desk with one finger on a line of the ledger.\n\nHer mouth turns up at one edge, her chin settles into a square line, and her eyes warm a degree.\n\nA narrow office with auction ledgers stacked on the desk and a tall cabinet behind. A brass paperweight left at the desk corner, a pace to her right; depth thins behind her.\n\nDaylight comes through the tall cabinet glass, and the desk varnish keeps a small warm shine. The light pools on the green stone at her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO08",
    title: "제이드 원작 08 · 실크 로브 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the suite rug at the bottom, with the rug at her bare feet giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA silk wrap robe in moss green with a wide sash. She sits on the sofa arm with the sash loose at her waist.\n\nHer mouth opens on half an answer and her chin angles to her shoulder; her eyes stay calm and cool.\n\nA hotel suite with a low sofa and the curtains drawn across the long glass. A tea tray set on the low table, a pace to her right. The depth behind her softens.\n\nA single lamp warms the corner of the suite. The tea pot keeps one bright point, and the brightest edge falls on the green gem on her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO09",
    title: "제이드 원작 09 · 승마 재킷 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the yard sand, the yard sand at her boots carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer riding jacket in dark green tweed with a stock tie. She stands at the fence with the crop held against her palm.\n\nHer mouth holds a faint amusement, her chin turns a degree to her left, and her eyes stay fixed and sure.\n\nA riding yard of pale sand with a low rail fence and a stable block behind. A spare glove left on the fence rail, a pace to her right; a broad margin opens above.\n\nA clear afternoon light falls flat across the yard. The fence rail keeps a thin white line, and the light pools on the jade band on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO10",
    title: "제이드 원작 10 · 캐시미어 카디건 · LoRA 0.5",
    category: "제이드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, an 85mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the rug at her heels giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA soft cashmere cardigan in gold over a dark skirt. She sits in the chair with the book closed over one knee.\n\nHer mouth loosens as she breathes out; her chin drops in thought; her eyes hold a steady watch.\n\nA parlour with high windows and a small round table between two chairs, a folded shawl left over the chair by her forward foot. Clear air fills the upper band.\n\nAfternoon daylight fills the parlour from the tall glass, while the round table holds a pale disc of it. The light catches the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO11",
    title: "제이드 원작 11 · 오페라 드레스 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the box carpet; the carpet at her hem fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer black opera dress with long gloves and a jewelled clasp. She stands at the box rail with the programme held in one glove.\n\nHer mouth curves at the far edge and her chin rests low at her neck; her eyes soften at the edges.\n\nA theatre box with a velvet rail and the house going dark beyond it. An opera glass left on the box rail, at her free hand. The backdrop reads soft and plain.\n\nThe stage below throws a wide gold wash upward. The gilt rail answers in a warm line, and the brightest edge falls on the jade band on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO12",
    title: "제이드 원작 12 · 화이트 셔츠 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the archive floor, the ladder rung at her hip carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA crisp green shirt with the sleeves rolled and a dark waistcoat. She reaches for a box on the high shelf with one arm lifted.\n\nHer mouth holds a knowing curl; her chin holds with a steady set; her eyes keep their own counsel.\n\nAn archive room with shelves running to the ceiling and a rolling ladder on its rail. A stack of folders left open on the floor, behind her stance. The backdrop keeps quiet.\n\nA hanging lamp lights the aisle in a narrow band, while the dust covers hold a faint shine. The glow settles on the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO13",
    title: "제이드 원작 13 · 겨울 코트 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the bench back at her hip giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer winter coat in emerald wool with a fur collar. She stands at the kerb with her hands deep in her pockets.\n\nHer mouth holds a level calm while her chin stays proud and high and her eyes settle low and firm.\n\nA street under fresh snow with the lamps hooded and the shutters closed, a snow covered bench at the kerb in the near foreground. Clear air fills the upper band.\n\nLamp light sifts through the falling snow. The snow holds the light in a wide soft field. The rim of it finds the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO14",
    title: "제이드 원작 14 · 퀼트 재킷 · LoRA 0.5",
    category: "제이드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to a point just above her knees; the carpet at her slippers fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA quilted house jacket in deep green over loose trousers. She sits at the desk with a pen resting in her hand.\n\nHer mouth curves at a thought; her chin presses into her fingertips; her eyes rest where the light lands.\n\nA quiet hotel room with a writing desk and a folded blanket on the bed. A letter left open on the desk, just past her knee. The upper reach stays empty.\n\nA bedside lamp gives one small warm pool; the writing desk keeps a soft amber sheen. The brightest edge falls on the jade ring above her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO15",
    title: "제이드 원작 15 · 재단 재킷 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the fitting room floor, the stool seat at her hip carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer tailor fitting jacket with pins along the seam. She stands before the mirror with one shoulder turned to the glass.\n\nHer mouth opens once and closes, her chin turns from the camera, and her eyes warm a degree.\n\nA fitting room with a long mirror and bolts of cloth stacked along the wall. A tape measure looped over the stool, within an arm reach. The upper frame stays clear.\n\nMirror bulbs ring the glass in a warm loop, and the mirror doubles the cloth bolts behind her. The rim of it finds the jade band on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO16",
    title: "제이드 원작 16 · 랩 드레스 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the lounge carpet at the bottom, with the counter edge at her hip giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA dark green wrap dress with a gold chain belt. She leans on the counter with one hand around the cup.\n\nHer mouth looks cut from stone, chin turns to the far side, eyes hold the open air.\n\nA lounge with deep chairs and a long counter of dark stone. A folded napkin set on the counter, beyond the frame corner; the corners stay calm.\n\nLow lamps warm the lounge from the counter; the dark stone keeps a long amber line. The rim of it finds the green stone at her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEO17",
    title: "제이드 원작 17 · 셰프 앞치마 · LoRA 0.5",
    category: "제이드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the bench edge at her hip carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer chef apron over a black shirt with the sleeves pushed up. She sets a tasting plate down with one hand steady.\n\nHer mouth settles into a grave set; her chin tips back a touch; her eyes keep a slow watch.\n\nA hotel kitchen with steel benches along the wall and pans hanging overhead. A small fork set on the bench, in the near foreground; the distance reads faint.\n\nBench lights run the kitchen in a clean white, while the steel bench throws a flat bright sheet. The shine gathers at the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-JADEB01",
    title: "제이드 전투 01 · 카드 투척 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the hall carpet; the swinging light above fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer black suit with the jacket open and the sleeves pushed back. She flicks one hand and a fan of cards cuts through the air.\n\nHer mouth holds a stubborn line, chin presses into her fingertips, eyes rest past the edge of frame.\n\nA casino hall where the tables stand overturned and the chandeliers swing, a spilled chip stack across the carpet just past her knee. The background lies flat.\n\nThe swinging chandeliers throw moving light across the hall, and the overturned baize keeps a green shine. The shine gathers at the jade ring on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB02",
    title: "제이드 전투 02 · 계약의 실 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the steel floor; the vault edge at her hip fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nThe emerald gown with the train taken up and the gloves off. She draws one hand back and a green thread of light snaps taut across the corridor.\n\nHer mouth keeps a cool discipline; her chin comes up level; her eyes stay calm and cool.\n\nThe vault door standing open with the corridor lights gone red, a broken key ring lying on the steel floor behind her stance. The frame keeps its headroom.\n\nRed corridor light washes the vault face. The steel door carries a long red band. The shine gathers at the green stone at her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB03",
    title: "제이드 전투 03 · 도박장 결전 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the torn felt at the bottom, with the table rim at her hip giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer dealer vest with the bow tie loose and the cuffs turned back. She sweeps both hands across the table and the cards rise in a spiral.\n\nHer mouth returns to a calm set while her chin angles off the vertical and her eyes stay calm and cool.\n\nA card table split down the middle with the chips scattered across the felt, a cracked chip lying at the table edge, a pace to her right. A wide margin sits above her.\n\nOne lamp still burns over the broken table; the scattered chips catch it in small points. The brightest edge falls on the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB04",
    title: "제이드 전투 04 · 금고 봉인 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the vault floor; the vault floor at her boots fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nThe vault coat with the collar up and the belt pulled tight. She presses one palm against the vault wall and green light spreads in a ring.\n\nHer mouth settles into a frown; her chin comes up level; her eyes keep a private focus.\n\nInside the vault where the shelves stand empty and the lamps fail one by one. An empty strongbox lying open on its side, in the near foreground; the far depth falls away.\n\nThe last lamp throws a narrow gold line, while the empty boxes keep a dull glow. The glow settles on the jade ring on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB05",
    title: "제이드 전투 05 · 카지노 추격 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the tilting paving at the bottom, with the tilted paving at her boots giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer evening dress with the skirt gathered in one hand. She runs the boulevard with one hand out and a trail of cards behind her.\n\nHer mouth thins with fatigue; her chin keeps its height; her eyes drift down and back.\n\nA dream boulevard where the shop signs flicker and the paving tilts. A fallen sign sparking on the stones, within an arm reach; the frame keeps its headroom.\n\nFlickering sign light jumps across the stones. The wet paving breaks it into pieces, and the light catches the jade band on her finger. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB06",
    title: "제이드 전투 06 · 피격 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken floor at the bottom, with the broken glass at her boots giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA dark battle coat in green wool with the lapels turned. A blast throws her back half a step and she catches herself on one heel.\n\nHer mouth stays shut through her breath; her chin rises on a breath; her eyes narrow with interest.\n\nA ballroom with the mirrors cracked and the chandelier down across the floor, a broken chandelier arm lying in the rubble within an arm reach. The air clears overhead.\n\nMirror shards catch the light in scattered points; the cracked glass shows her many times over. The brightest edge falls on the green stone at her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB07",
    title: "제이드 전투 07 · 필살 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the black marble; the rig above fixes the camera height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nThe green shirt with the collar open and the sleeves rolled high. She spreads both arms and the whole deck rises around her in a slow ring.\n\nHer mouth sets with quiet certainty while her chin eases down slightly and her eyes narrow at the outer corners.\n\nA stage of black marble with the curtain drawn wide and the house dark, a single card standing on the boards at the frame edge beside her. The upper reach stays empty.\n\nOne spotlight narrows to a bright column on the marble. The polished stone throws it back in a white pool, and a bright line runs along the ring at her knuckle. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-JADEB08",
    title: "제이드 전투 08 · 계약 이행 · LoRA 0.5",
    category: "제이드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제이드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the box carpet at the bottom, with the gilt arch above giving the lens its height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nThe black opera dress with one glove drawn tight. She lays one hand on the rail and green threads fan out across the house.\n\nHer mouth presses thin at the corners; her chin turns to the far side; her eyes rest past her shoulder.\n\nA theatre box with the velvet torn and the stage below in ruins. A snapped curtain rope hanging loose, at her free hand; the air clears overhead.\n\nStage fire below lights the box from beneath, and the gilt arch holds a red edge. The rim of it finds the green gem on her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-SPARKLEO02",
    title: "스파클 원작 02 · 무대 의상 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stage boards, the boards at her feet carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer stage costume in crimson silk with a black sash. She takes a bow with one arm swept out wide.\n\nHer mouth holds a stubborn line, chin draws back half an inch, eyes settle low and even.\n\nA theatre stage with the curtain drawn back and the boards scuffed at the centre mark. A paper confetti pile swept to the wing, past her near arm; the upper frame stays clear.\n\nFootlights throw a warm wall up her front. The polished boards answer in a long band. The light pools on the fox mask above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO03",
    title: "스파클 원작 03 · 여우 가면 축제복 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet cobbles, the lantern rows above carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA fox mask festival dress in crimson and gold. She spins on the cobbles with the fox mask tipped up above her brow.\n\nHer mouth holds a dry edge, her chin angles to her shoulder, and her eyes keep a slow watch.\n\nA festival street where the lanterns hang in rows and the stalls stand open. A paper fan dropped on the cobbles, at her leading edge. The upper frame stays clear.\n\nLantern colour washes the street in red gold, and the wet stone holds a soft glow. The highlight rests on the white mask pushed up in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO04",
    title: "스파클 원작 04 · 붉은 치파오 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the parquet floor; the parquet at her heels fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer crimson high-collared dress with gold piping and a narrow waist. She stands before the mirror with one hand at her collar.\n\nHer mouth curves very slightly, chin sinks toward the ground, eyes rest past the edge of frame.\n\nA theatre salon with panelled walls and a long mirror between the doors. A folded programme on the side table, at her free hand; the air clears overhead.\n\nTwo lamps make warm pools on the parquet. The mirror holds the room twice over. The brightest edge falls on the little fox mask at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO05",
    title: "스파클 원작 05 · 패치워크 코트 · LoRA 0.5",
    category: "스파클",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the cloth line above giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA patchwork coat of red and black squares. She pulls a thread through a hem with the coat across her knee.\n\nHer mouth rests in a firm line while her chin stays set and forward and her eyes rest past her shoulder.\n\nA workshop lane where the shutters stand open and the cloth scraps hang on a line, a pair of shears on the step within an arm reach. The backdrop falls off plain.\n\nA hard morning light falls down the lane, while the hanging cloth takes it in strips. A bright line runs along the little fox mask at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO06",
    title: "스파클 원작 06 · 곡예사 의상 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the rehearsal mat; the mat at her feet fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer acrobat costume in black with red ribbons. She balances on one foot with the hoop held at her side.\n\nHer mouth stays shut through her breath and her chin sinks toward the ground; her eyes stay fixed and sure.\n\nA rehearsal hall with mats on the floor and a low barre along the wall. A rosin box left on the mats, beyond the frame corner. The far depth falls away.\n\nWork light comes from the high windows in a flat white; the hoop metal keeps a thin shine. The brightest edge falls on the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO07",
    title: "스파클 원작 07 · 여행 망토 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the platform stone, the bench edge at her hip carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA light travelling cloak over the costume. She stands at the platform edge with a ticket held in one hand.\n\nHer mouth draws in for a heartbeat, chin sinks toward the ground, eyes fix on the far distance.\n\nA station platform where the lamps stand in a row and the rails run away straight, a suitcase set down on the bench within an arm reach. The overhead band stays quiet.\n\nLamp light lies along the platform in even pools, while the rail heads catch a thin shine. The glow settles on the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO08",
    title: "스파클 원작 08 · 다도 예복 · LoRA 0.5",
    category: "스파클",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to a point just above her knees; the scroll rod above fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer tea ceremony robe in muted red. She kneels at the table with the whisk set before her.\n\nHer mouth settles into a frown and her chin keeps a slight angle; her eyes flick aside and back.\n\nA tea room with a low table and a scroll hanging on the wall, a tea bowl set on the table just past her knee. Clear air fills the upper band.\n\nA soft daylight comes through the paper screen; the bowl glaze holds a quiet shine. The glow settles on the fox mask above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO09",
    title: "스파클 원작 09 · 인형극 드레스 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the little stage boards, the stage boards at her feet carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA puppet show dress in red with a black apron. She lifts a marionette by its cross with both hands.\n\nHer mouth lifts at the very edge; her chin turns a degree to her left; her eyes settle on the distance.\n\nA small puppet theatre with the stage lit and the curtain half drawn, a coil of string lying on the stage edge at her side. The backdrop reads soft and plain.\n\nThe stage lamp throws a narrow warm column, and the painted backdrop keeps a dull glow. The light catches the white fox mask on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO10",
    title: "스파클 원작 10 · 잠행 두건 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet ground, the awning line above carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer hooded sneak outfit in dark red cloth. She draws the hood low and slips past the stall.\n\nHer mouth narrows into a seam, her chin turns from the camera, and her eyes carry a quiet weight.\n\nA night market where the awnings hang low and the lamps stand close together. A tipped basket lying in the aisle, just past her knee; the backdrop keeps its distance.\n\nLamp light gathers under the awnings. The wet ground carries a red sheen, and the rim of it finds the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO11",
    title: "스파클 원작 11 · 겨울 코트 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the marquee above fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA winter coat in crimson wool with a fur hood. She stands at the poster case with the hood back.\n\nHer mouth opens on a slow breath, chin turns to the far side, eyes carry a quiet weight.\n\nA theatre forecourt under snow with the poster cases lit. A snow covered ash pot at the door, past her near arm; the top of the picture stays bare.\n\nThe poster cases throw warm squares on the snow; the snow holds them in soft pools. The highlight rests on the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO12",
    title: "스파클 원작 12 · 시장 원피스 · LoRA 0.5",
    category: "스파클",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 35mm lens, framing from the top of her hair to a point just above her knees; the bench edge at her hip fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer market dress in red cotton with a white collar. She sits on the bench with the cup between both hands.\n\nHer mouth loosens as she breathes out, chin rises on a breath, eyes drift down and back.\n\nA street of food stalls with the steam rising and the benches set along the wall. A bakery box left on a bench, past her near arm. The corners stay calm.\n\nStall lamps warm the steam to gold. The wet stone keeps a soft shine. The highlight rests on the white fox mask on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO13",
    title: "스파클 원작 13 · 별의 방 로브 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the dark floor; the chart edge at her hip fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA star room robe in black silk with gold stars. She sits on a floor cushion with the robe drawn close at her knees.\n\nHer mouth settles into a grave set; her chin presses into her fingertips; her eyes hold a dry amusement.\n\nA round room where the ceiling is painted with stars and the floor is dark and smooth, a star chart spread open on the floor just past her knee. The top of the frame stays open.\n\nA single lamp hangs at the centre of the room. The dark floor holds a faint reflection. The light catches the white fox face above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO14",
    title: "스파클 원작 14 · 무대 뒤 셔츠 · LoRA 0.5",
    category: "스파클",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the sandbag at her hip carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer backstage shirt with the sleeves rolled. She checks a prop chair with one hand on its back.\n\nHer mouth holds a knowing curl, chin turns from the camera, eyes travel back to the camera.\n\nBehind the curtain where the ropes run down and the sandbags hang in rows, a sandbag tied at the wing between her and the glow. The depth behind her softens.\n\nOne work lamp lights the wing in a flat white, while the rope fibres take a thin gold line. The shine gathers at the fox mask above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO15",
    title: "스파클 원작 15 · 광대 의상 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the ring sand; the stool seat at her hip fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA clown costume in red and white panels. She sits on the stool with one ball balanced on her fingertip.\n\nHer mouth holds a level calm and her chin angles to her shoulder; her eyes keep their own counsel.\n\nA small circus tent with the ring raked and a low stool at its centre, a tumbling pin left on the ring sand at the frame edge beside her. The corners stay calm.\n\nA warm lamp hangs over the ring. The sand takes a soft amber. A bright line runs along the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO16",
    title: "스파클 원작 16 · 정원 원피스 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the garden path at the bottom, with the path stone at her feet giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer garden dress in red linen with a straw hat. She stands under the trellis with the hat held at her side.\n\nHer mouth stays quiet and closed and her chin turns from the camera; her eyes hold the foreground.\n\nA garden with a stone path and a trellis heavy with red blooms, a small watering can on the path just past her knee. A still band sits overhead.\n\nA clear afternoon light lies over the garden, while the leaves keep a thin bright edge. The shine gathers at the white fox face above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO17",
    title: "스파클 원작 17 · 기차 정장 · LoRA 0.5",
    category: "스파클",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the luggage rack above carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA train suit in grey wool with a red scarf. She sits by the window with a card turning in her fingers.\n\nHer mouth sets with quiet certainty while her chin rests on her knuckles and her eyes keep a cool distance.\n\nA train saloon with velvet seats and a table fixed under the window. A folded handbill standing on the table, in the near foreground; the frame keeps its headroom.\n\nThe ceiling lamps burn low and gold; the window holds the passing dark. The brightest edge falls on the white fox face above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO18",
    title: "스파클 원작 18 · 서점 카디건 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the board floor at the bottom, with the board floor at her feet giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer bookshop cardigan over a dark dress. She stands on the ladder rung with a book in one hand.\n\nHer mouth keeps a cool discipline while her chin comes up level and her eyes hold a stubborn line.\n\nA narrow bookshop with the shelves running to the ceiling and a ladder on its rail. A stack of returns left on the counter, by her forward foot. The backdrop reads soft and plain.\n\nA lamp on the counter warms the aisle; the book spines hold a soft glow. The shine gathers at the little fox mask at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO19",
    title: "스파클 원작 19 · 축배 드레스 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the ballroom carpet at the bottom, with the carpet at her heels giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA toast dress in gold silk with a red sash. She lifts a glass with one hand at the table edge.\n\nHer mouth turns down a hair; her chin comes up level; her eyes stay open and still.\n\nA hotel ballroom with a low stage and the tables set back along the wall. A silver tray on the nearest table, just past her knee; the frame keeps its headroom.\n\nThe chandelier spreads a wide gold over the room. The glasses catch it in points. A bright line runs along the white fox face above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO20",
    title: "스파클 원작 20 · 소품 상자 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the prop room floor at the bottom, with the mask rail above giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer prop box outfit in black with red trim. She sits on the crate edge with a spare mask turned in her hands.\n\nHer mouth opens once and closes, her chin rests low at her neck, and her eyes hold a steady watch.\n\nA prop store where the boxes stand stacked and the masks hang on the wall, a painted fan resting on an open crate just past her knee. The frame holds its air.\n\nA bare bulb hangs over the crates, while the mask paint keeps a dull shine. The rim of it finds the fox mask above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEO21",
    title: "스파클 원작 21 · 종이 부채 로브 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the stage floor; the stage lip at her hip fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA paper fan robe in red with gold lining. She opens a fan across her face with one hand.\n\nHer mouth draws in and holds, her chin stays drawn low, and her eyes hold a dry amusement.\n\nAn underground theatre with a low stage and the walls painted red, a prop candle lying on the stage behind her stance. The upper frame breathes.\n\nA row of lamps runs the stage lip, while the red walls keep a warm glow. The brightest edge falls on the fox mask above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-SPARKLEB01",
    title: "스파클 전투 01 · 가면 환영 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stage boards; the stage lip at her hip fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer stage costume with the sash torn loose. She snaps the mask up and a ring of pale figures spins out of the air.\n\nHer mouth warms into a smile while her chin keeps a slight angle and her eyes keep their own counsel.\n\nA festival stage where the flags hang torn and the lanterns swing. A torn playbill lying on the boards, at the frame edge beside her; a still band sits overhead.\n\nThe lanterns swing and throw moving light, and the boards carry a shifting glow. The light pools on the mask edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-SPARKLEB02",
    title: "스파클 전투 02 · 종이 부채 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the corridor carpet; the mirror row above fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nThe acrobat costume with the ribbons flying. She sweeps a fan wide and a gust cuts down the corridor.\n\nHer mouth opens on half an answer while her chin turns to the far side and her eyes settle on the distance.\n\nA theatre corridor where the doors stand open and the mirrors have gone dark, a loose ribbon lying on the carpet at the frame edge beside her. A wide margin sits above her.\n\nOne lamp still burns at the far end; the dark mirrors hold a faint line. The rim of it finds the little fox mask at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-SPARKLEB03",
    title: "스파클 전투 03 · 폭죽 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet ground at the bottom, with the aisle at her feet giving the lens its height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer festival dress with the sleeves pushed up. She flings one hand up and a string of firecrackers bursts across the awnings.\n\nHer mouth keeps a patient seam, chin rises on a breath, eyes stay fixed and sure.\n\nA night market where the stalls stand empty and the awnings flap, a spent firework lying in the aisle within an arm reach. Depth thins behind her.\n\nSparks from above light the market in bursts, while the wet ground takes each burst. The light catches the little fox mask at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-SPARKLEB04",
    title: "스파클 전투 04 · 인형 행렬 · LoRA 0.5",
    category: "스파클",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "스파클",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the little stage boards; the torn curtain above fixes the camera height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nA battle coat of red brocade with black edges. She lifts both hands and a rank of puppets steps down from the stage.\n\nHer mouth stays firmly shut, chin lifts off her collar, eyes rest past the edge of frame.\n\nThe puppet theatre with the stage broken open and the curtain hanging by one ring. A marionette crossbar snapped on the stage, at her side; a wide margin sits above her.\n\nThe stage lamp gutters and flares, and the painted backdrop glows red. The rim of it finds the white fox face above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V110-FURINAO02",
    title: "푸리나 원작 02 · 재판관 예복 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the court tiles; the bench edge at her waist fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer judge coat in pale blue with silver trim. She stands at the bench with the gavel in one hand.\n\nHer mouth turns down a hair, her chin keeps its height, and her eyes rest unblinking.\n\nA courtroom of pale stone with a tall bench and the gallery rising behind it. A sealed writ left on the bench edge, just past her knee; the top of the picture stays bare.\n\nCold daylight falls from the high windows, and the bench stone keeps a white edge. The highlight rests on the little top hat tilted at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO03",
    title: "푸리나 원작 03 · 오페라 가운 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the prompt box at her hip carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer opera gown in pale blue silk with a long train. She stands at the mark with one hand lifted for the first note.\n\nHer mouth holds a dry edge; her chin rests on her knuckles; her eyes hold the lens steady.\n\nAn opera stage with the curtain at the wings and a single mark chalked on the boards. A score book left on the prompt box, beyond the frame corner. The overhead band stays quiet.\n\nThe house lights come up in a slow amber rise; the boards take a warm sheen. The light catches the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO04",
    title: "푸리나 원작 04 · 무대 의상 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the rehearsal boards; the crate edge at her hip fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA stage costume of white and blue with ruffles. She turns through a step with the fan open in one hand.\n\nHer mouth tightens near the centre while her chin turns to the far side and her eyes rise to meet the view.\n\nA rehearsal stage with the flats stacked at the back and the work lights on, a rosin box lying on a crate, a pace to her right. The frame holds its air.\n\nWork light lies flat across the stage. The flats keep a dull white face, and a bright line runs along the hat brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO05",
    title: "푸리나 원작 05 · 일상 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, an 85mm lens, framing from the crown of her head to both shoes and a strip of the flagstones; the fountain rim at her hip fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer everyday dress in pale blue with a white collar. She sits on the fountain rim with the letter in her lap.\n\nHer mouth holds a faint amusement, her chin draws back half an inch, and her eyes hold the lens steady.\n\nA city square with a great fountain at the centre and the masts of boats beyond. A pressed flower left on the fountain rim, by her forward foot; the upper reach stays empty.\n\nClean daylight breaks in the fountain spray, while the water throws small sparks. The highlight rests on the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO06",
    title: "푸리나 원작 06 · 테일러드 재킷 · LoRA 0.5",
    category: "푸리나",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the awning line above carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA small tailored jacket in silver grey over a blue dress. She sits at the table with the cup held in both hands.\n\nHer mouth parts around an unspoken word, her chin stays set and forward, and her eyes stay open and still.\n\nA street cafe with a small round table and a striped awning overhead. A small spoon left on the table, at her leading edge. The top of the picture stays bare.\n\nSunlight comes through the awning in warm stripes, while the cup keeps a white point. A bright line runs along the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO07",
    title: "푸리나 원작 07 · 정원 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the gravel path, the bare sky above carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer garden dress in white linen with a blue sash. She walks the path with one hand brushing the hedge.\n\nHer mouth curves very slightly, her chin angles to her shoulder, and her eyes harden for a moment.\n\nA formal garden where the hedges are cut square and the path runs between them. A pair of shears left on the path, at her free hand; the top of the picture stays bare.\n\nA soft morning light lies over the garden, and the hedge leaves hold a pale line. The light pools on the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO08",
    title: "푸리나 원작 08 · 겨울 망토 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the bridge stone at the bottom, with the wall top at her hip giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA winter cloak in pale blue wool with white fur. She stands at the bridge wall with the package held to her chest.\n\nHer mouth curves at the far edge while her chin holds with a steady set and her eyes rest past her shoulder.\n\nA stone bridge over a canal with the lamps lit and the water dark below. A sealed note set on the bridge wall, in the near foreground; clear air fills the upper band.\n\nLamp light falls in a soft ring on the bridge; the canal holds each lamp a long way down. The light catches the small hat at the crown of her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO09",
    title: "푸리나 원작 09 · 찻집 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the floor boards at her heels carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer teahouse dress in soft blue with lace cuffs. She kneels at the table with the pot in both hands.\n\nHer mouth rests in a firm line, chin lifts to the glow, eyes move away and return.\n\nA tea house over the water with the windows open and a low table set, a folded cloth resting on the table at the frame edge beside her. The air clears overhead.\n\nDaylight comes across the water into the room. The teapot keeps a small bright line, and the shine gathers at the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO10",
    title: "푸리나 원작 10 · 여행 코트 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the quay boards at the bottom, with the mast line above giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA traveller coat in pale grey with a blue lining. She stands at the quay edge with a case in one hand.\n\nHer mouth stays even and grave, her chin stays drawn low, and her eyes fix on the far distance.\n\nA harbour quay with the crates stacked and the ships tied in a row, a rope coil left on the boards by her forward foot. The corners stay calm.\n\nA pale morning light comes off the water. The wet boards keep a grey sheen. The shine gathers at the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO11",
    title: "푸리나 원작 11 · 서재 가운 · LoRA 0.5",
    category: "푸리나",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer study gown in deep blue velvet. She stands at the desk with a page turned in one hand.\n\nHer mouth sets with quiet certainty; her chin tucks toward her collarbone; her eyes rest where the light lands.\n\nA library with the shelves running to the ceiling and a ladder resting against them. A case file open on the desk, at her leading edge. Headroom stays wide.\n\nA lamp on the desk lights the file, while the glass doors keep a warm reflection. The rim of it finds the small top hat on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO12",
    title: "푸리나 원작 12 · 해변 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the breakwater stone; the wall top at her hip fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA seaside dress in white and blue stripes. She sits on the breakwater wall with the hat beside her.\n\nHer mouth rests easy and wide, her chin rests low at her neck, and her eyes flick aside and back.\n\nA stone breakwater with the sea running under it and the sky wide above, a small bag left on the wall at the frame edge beside her. The upper reach stays empty.\n\nA bright sea light fills the whole sky; the water keeps a long white line. The light pools on the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO13",
    title: "푸리나 원작 13 · 연회 가운 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the polished floor at the bottom, with the floor at her hem giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer ball gown in silver white with blue gems. She stands at the chair with the dance card in one hand.\n\nHer mouth loosens as she breathes out while her chin falls with her shoulders and her eyes turn toward the sound.\n\nA mansion ballroom with the chandeliers lit and the floor polished to a mirror. A programme left on a side chair, by her forward foot. Depth thins behind her.\n\nThe chandeliers fill the room with gold, while the floor doubles every light. The highlight rests on the small top hat on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO14",
    title: "푸리나 원작 14 · 연습 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the rehearsal floor; the floor at her bare feet fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA rehearsal dress in plain blue cotton. She stretches at the barre with one arm raised.\n\nHer mouth keeps a private curve, chin tips into the light, eyes follow the light down.\n\nA rehearsal room with a long mirror and a barre along the wall. A hair pin lying on the floor, in the near foreground. The upper reach stays empty.\n\nMirror light floods the room evenly. The mirror holds the room a second time, and the glow settles on the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO15",
    title: "푸리나 원작 15 · 비 코트 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet paving; the lamp bracket above fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer rain coat in pale blue with a wide hood. She stands under the lamp bracket with the hood back.\n\nHer mouth narrows into a seam; her chin tips back a touch; her eyes rest on the near edge.\n\nA canal side under steady rain with the paving shining and the boats covered. A folded umbrella left against the wall, at her free hand. The far field stays open.\n\nRain fills the canal side with a grey wash; the wet paving holds a pale sheet. The light catches the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO16",
    title: "푸리나 원작 16 · 극장 로비 정장 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the lobby marble; the great lamp above fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA theatre lobby suit in blue with a short cape. She pauses at the foot of the stair with one hand on the rail.\n\nHer mouth opens on half an answer, chin draws back half an inch, eyes hold the open air.\n\nA theatre lobby with a great stair and the lamps burning along the walls, a playbill left on the stair rail past her near arm. The far field stays open.\n\nThe lamps warm the marble from both sides, and the marble keeps a long gold band. A bright line runs along the small top hat on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO17",
    title: "푸리나 원작 17 · 법정 예복 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the hall floor; the hall floor at her heels fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer court dress in white lace with blue ribbon. She stands before the bench with the rulings held in one arm.\n\nHer mouth opens once and closes and her chin stays drawn low; her eyes settle low and even.\n\nA great hall with the bench raised and the record desks set below it, a stack of case files on the desk between her and the glow. The top edge stays calm.\n\nA tall window throws one wide blade of light. The desk wood keeps a dark shine, and the glow settles on the silver band around her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO18",
    title: "푸리나 원작 18 · 아침 로브 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the balcony tile at the bottom, with the awning edge above giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA morning robe in pale blue with a sash. She leans on the balcony rail with the cup in one hand.\n\nHer mouth keeps a patient seam while her chin turns from the camera and her eyes ease into calm.\n\nA balcony over the canal with a small table and a potted fern. A folded paper set on the balcony rail, between her and the glow. The upper frame breathes.\n\nEarly light comes along the canal in one band. The water carries it under the balcony, and the light catches the small top hat on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO19",
    title: "푸리나 원작 19 · 축제 원피스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the flagstones at the bottom, with the flagstones at her heels giving the lens its height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer festival dress in blue with silver bells. She lifts one hand and the bells on her hem swing.\n\nHer mouth opens on a caught note and her chin holds with a steady set; her eyes stay level and clear.\n\nA festival square with ribbons strung overhead and the fountain running bright, a ribbon end fallen from the line at the frame edge beside her. A broad margin opens above.\n\nRibbon colour drifts over the square, while the wet stone holds a soft glow. The highlight rests on the hat brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO20",
    title: "푸리나 원작 20 · 승마 의상 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the dry road; the wall top at her hip fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA dark blue riding habit with a fitted jacket. She stands by the wall with the crop held behind her.\n\nHer mouth turns up at one edge, chin rests low at her neck, eyes rise to meet the view.\n\nA country road between low stone walls with the hills rising beyond, a pair of gloves hung on the wall just past her knee. The distance stays pale.\n\nA clear afternoon light falls along the road, and the wall stone keeps a pale edge. The shine gathers at the small top hat on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAO21",
    title: "푸리나 원작 21 · 초상 드레스 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the parquet floor, the rope stanchion at her hip carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer portrait dress in white satin with blue trim. She stands before a frame with her hands folded.\n\nHer mouth stays broad and easy while her chin angles off the vertical and her eyes settle into shadow.\n\nA gallery room with paintings hung in a line and a velvet rope at the wall. A frame leaning against the skirting, past her near arm; the corners stay calm.\n\nA tall glazed panel throws light down the gallery; the varnish keeps a deep warm shine. The light pools on the hat brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-FURINAB01",
    title: "푸리나 전투 01 · 물의 검 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wet flagstones; the spray above fixes the camera height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer judge coat with the sleeves torn back. She draws a blade of water out of the air and holds it level.\n\nHer mouth warms into a smile; her chin drops in thought; her eyes stay quiet and level.\n\nThe square where the fountain has burst its rim and the water stands in sheets. A cracked paving stone lifted by the water, by her forward foot; the upper frame stays clear.\n\nThe fountain throws a white wall of light. The water holds every lamp in pieces. The rim of it finds the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-FURINAB02",
    title: "푸리나 전투 02 · 무대 연출 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the footlight at her hip carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nThe opera gown with the train gathered up. She lifts both arms and a ring of water rises around the stage.\n\nHer mouth settles into a frown; her chin settles into a square line; her eyes warm a degree.\n\nThe stage with the curtain fallen and the house lights gone. A broken footlight lying across the boards, past her near arm. The top edge stays calm.\n\nOne work lamp burns at the centre of the stage. The boards carry a long pale band, and the shine gathers at the hat brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-FURINAB03",
    title: "푸리나 전투 03 · 재판의 물결 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the court tiles, the gallery rail above carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nA pale battle coat in blue with silver edging. She sweeps one hand and a wave rolls up the courtroom floor.\n\nHer mouth draws in and holds while her chin stays proud and high and her eyes soften at the edges.\n\nThe courtroom where the desks are overturned and the bench stands bare, a fallen gavel lying by the bench at her leading edge. The backdrop falls off plain.\n\nThe high windows burn white through the dust, while the tiles hold a cold gleam. The brightest edge falls on the hat edge above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-FURINAB04",
    title: "푸리나 전투 04 · 피격 · LoRA 0.5",
    category: "푸리나",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "푸리나",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the fountain base at her hip carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer festival dress with the sash pulled tight. A blast throws her back and she catches the fountain base with one hand.\n\nHer mouth keeps a cool discipline and her chin drops in thought; her eyes soften at the edges.\n\nThe square where the fountain is dry and the paving has broken open. A fallen stone lying in the crack, at her free hand. The backdrop keeps its distance.\n\nSmoke thins the daylight to a flat grey. The wet stone keeps a dull shine. The light catches the hat brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "파이널 판타지 VII",
    anime: [
  {
    id: "KA-V110-AERITHO01",
    title: "에어리스 원작 01 · 핑크 코튼 원피스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the shop tiles, the counter edge at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer pink cotton dress with the buttoned bodice and a wide leather belt. She ties a bunch of blooms at the counter with both hands busy.\n\nHer mouth lifts at the very edge; her chin rests on her knuckles; her eyes hold a steady watch.\n\nA small flower shop with buckets of blooms set along the front and a wooden counter inside. A ribbon spool left on the counter, at her side. Clear air fills the upper band.\n\nMorning daylight comes in through the open front, while the wet stems keep a clean shine. The light pools on the ribbon at the crown of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO02",
    title: "에어리스 원작 02 · 가드닝 오버올 · LoRA 0.5",
    category: "에어리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to a point just above her knees; the soil bed at her knees fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer gardening overalls in faded denim over a white shirt. She kneels at the bed with soil on both gloves.\n\nHer mouth draws in for a heartbeat, chin tips back a touch, eyes narrow at the outer corners.\n\nA narrow back lane where a raised bed of soil runs along the brick wall. A trowel stuck upright in the soil, just past her knee. The distance reads faint.\n\nSoft afternoon light falls into the lane. The wet brick keeps a dark sheen. The shine gathers at the pink ribbon above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO03",
    title: "에어리스 원작 03 · 교회 원피스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the old floorboards, the pew back at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer church dress in pale pink with a white collar. She stands in the light shaft with her hands folded.\n\nHer mouth keeps a cool discipline and her chin sets with her jaw; her eyes move away and return.\n\nAn old church with a broken roof and flowers growing through the floorboards. A wooden pew pushed against the wall, past her near arm. The top of the picture stays bare.\n\nA wide shaft of daylight falls from the roof gap, and the wet boards hold a pale pool. The light pools on the pink ribbon above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO04",
    title: "에어리스 원작 04 · 여행 코트 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the square stone; the well rim at her hip fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA long travelling coat in dusty rose over her dress. She stands by the well with the bag strap across her shoulder.\n\nHer mouth holds a level calm; her chin swings left of centre; her eyes drift down and back.\n\nA village square with a stone well at the centre and the houses set back in a ring. A folded parasol set on the well rim, behind her stance. The corners stay calm.\n\nA clear late light lies over the square, while the well water keeps a bright disc. The rim of it finds the pink ribbon above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO05",
    title: "에어리스 원작 05 · 꽃수레 앞치마 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the crate edge at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer flower stall apron over a cream blouse with the sleeves tied. She lifts a crate of blooms onto the stall with both arms.\n\nHer mouth holds a dry edge, chin turns a degree to her left, eyes stay wide and calm.\n\nA market street with the stalls set under striped awnings along both sides. A crate of cut flowers set at the stall corner, past her near arm; clear air fills the upper band.\n\nSunlight comes through the awnings in warm stripes; the flower water holds a thin gold line. The shine gathers at the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO06",
    title: "에어리스 원작 06 · 초록 카디건 · LoRA 0.5",
    category: "에어리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, an 85mm lens, framing from the crown of her head to a point just above her knees; the wall top above fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA soft green cardigan over a white blouse and a pleated skirt. She stands in the alley with one hand on the planter.\n\nHer mouth keeps a patient seam, her chin turns a degree to her left, and her eyes turn toward the sound.\n\nA slum alley of patched metal walls with a pipe running along the top. A trowel set on the step, at her free hand; the far field stays open.\n\nA thin daylight reaches down between the walls, while the wet pipe keeps a faint shine. The glow settles on the pink ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO07",
    title: "에어리스 원작 07 · 축제 드레스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the flagstones, the flagstones at her heels carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer festival dress in rose silk with a ribbon at the waist. She turns on the platform with the skirt swinging wide.\n\nHer mouth stays firmly shut, her chin lifts to the glow, and her eyes harden for a moment.\n\nA festival square strung with small paper flags and a raised platform at one end, a paper lantern sitting on the platform edge by her forward foot. The far field stays open.\n\nLantern light warms the square in soft gold, while the flagstones hold a small bright pool. The light catches the pink ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO08",
    title: "에어리스 원작 08 · 니트 숄 · LoRA 0.5",
    category: "에어리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the tank base above giving the lens its height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA knitted shawl over a plain ivory dress. She sits on the platform edge with the shawl around her shoulders.\n\nHer mouth holds a faint amusement; her chin tips into the light; her eyes settle low and firm.\n\nThe base of a rusted water tower with the ladder running up one side. A folded blanket left on the platform, past her near arm. The backdrop reads soft and plain.\n\nLate sun comes under the tank in one band. The tank metal keeps a warm rust glow, and a bright line runs along the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO09",
    title: "에어리스 원작 09 · 가죽 재킷 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry road, the open sky above carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer market jacket in brown leather over a light blouse. She walks the road edge with one hand trailing the fence.\n\nHer mouth rests in a firm line, chin turns to the far side, eyes rest past her shoulder.\n\nAn old road running out of the town with the fence posts leaning in the grass. A road sign bent at the shoulder, beyond the frame corner; the far depth falls away.\n\nLow evening light runs along the road, and the sign face holds a pale band. The rim of it finds the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO10",
    title: "에어리스 원작 10 · 비 코트 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet cobbles; the wet cobbles at her boots fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA dark rain coat with the hood folded back. She stands under the eave with the umbrella closed in one hand.\n\nHer mouth stays shut through her breath, her chin falls with her shoulders, and her eyes settle into a stare.\n\nA narrow lane under steady rain with the gutters running full. A fallen leaf caught on the step, past her near arm; the air clears overhead.\n\nRain softens the lane into one grey wash. The standing water holds a pale sheet, and the rim of it finds the ribbon in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO11",
    title: "에어리스 원작 11 · 레이스 원피스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the pale stone; the chapel roof above fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer Sunday dress in cream lace with a satin sash. She pauses on the step with the hymn book against her chest.\n\nHer mouth holds a knowing curl and her chin stays proud and high; her eyes keep a private focus.\n\nA small chapel with a low stone step and a wooden door standing open. A folded shawl left on the step, by her forward foot. The distance stays pale.\n\nA soft morning light fills the doorway, and the step stone keeps a clean white edge. The shine gathers at the ribbon tied at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO12",
    title: "에어리스 원작 12 · 체크 블라우스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hill grass, the open sky above carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA picnic blouse in checked cotton with a dark skirt. She sits on the blanket with her knees drawn up.\n\nHer mouth turns down a hair, chin tips into the light, eyes fix on the far distance.\n\nA grassy hill with a lone tree at the crest and the town far below. A straw hat set on the grass, by her forward foot; the top of the frame stays open.\n\nA high sun lights the whole hill evenly. The grass holds the light in pale tips. The light catches the ribbon tied at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO13",
    title: "에어리스 원작 13 · 겨울 코트 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the post box at her hip giving the lens its height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer winter coat in forest green with a wool scarf. She stands at the verge with her scarf wound to her chin.\n\nHer mouth presses thin at the corners; her chin eases down slightly; her eyes move away and return.\n\nA road under snow with the fences buried and the sky low and white. A snow capped post box at the verge, at her leading edge. The upper frame breathes.\n\nA flat white light lies over the snow field; the snow gives it back unbroken. The highlight rests on the pink ribbon above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO14",
    title: "에어리스 원작 14 · 이브닝 드레스 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the lobby marble, the stair at her heels carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer evening dress in deep rose with a lace collar. She pauses on the stair with one hand on the rail.\n\nHer mouth draws in and holds while her chin draws back half an inch and her eyes ease into calm.\n\nA theatre lobby with a broad stair and a great lamp hanging over it, a playbill left on the stair rail within an arm reach. The frame keeps its headroom.\n\nThe great lamp burns gold over the stair; the marble keeps a long warm band. The light pools on the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO15",
    title: "에어리스 원작 15 · 작업 셔츠 · LoRA 0.5",
    category: "에어리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the bed edge at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA work shirt in grey cotton with the sleeves rolled. She waters a bed with the can held low.\n\nHer mouth turns up at one edge while her chin rises on a breath and her eyes lower under the lashes.\n\nA glasshouse with the panes fogged and the beds running in long rows, a coil of hose set on the path within an arm reach. The backdrop keeps quiet.\n\nDaylight comes through the fogged panes in a soft wash, and the wet leaves catch small points. A bright line runs along the pink ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHO16",
    title: "에어리스 원작 16 · 승마 스커트 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the hill path; the tree crown above fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer riding skirt and a fitted jacket in moss green. She climbs the path with one hand on the wall.\n\nHer mouth settles into a grave set and her chin rests low at her neck; her eyes hold the open air.\n\nA hill path that climbs between low stone walls to a wind bent tree. A walking stick leaning on the wall, by her forward foot; the frame holds its air.\n\nWind keeps the light moving on the hill; the stone wall holds a pale line. A bright line runs along the ribbon tied at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V110-AERITHB01",
    title: "에어리스 전투 01 · 꽃의 파동 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken boards, the broken boards at her boots carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer pink dress with the jacket gone and the belt loose. She sweeps both arms forward and a wave of petals rolls down the aisle.\n\nHer mouth melts into a laugh, chin angles to her shoulder, eyes hold the open air.\n\nThe church floor where the boards have given way and the flowers stand tall, a fallen roof beam lying across the aisle beyond the frame corner. A wide margin sits above her.\n\nThe roof shaft flares wide and white. The wet flowers throw small sparks, and the light pools on the pink ribbon at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB02",
    title: "에어리스 전투 02 · 지팡이 방어 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the square stone, the well rim at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nThe church dress with the sleeves pushed up and the collar open. She plants her staff and a pale barrier spreads across the square.\n\nHer mouth parts around an unspoken word and her chin draws back half an inch; her eyes travel back to the camera.\n\nThe square where the stalls have been pushed back and the well stands bare. A broken crate lying at the well rim, between her and the glow; open air sits above her.\n\nThe square sits in a hard flat light. The well water keeps a bright disc, and the highlight rests on the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB03",
    title: "에어리스 전투 03 · 홀리 발동 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dust road at the bottom, with the dust at her boots giving the lens its height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer travelling coat with the front torn and the buckle snapped. She raises the staff overhead and a great white glow opens above the street.\n\nHer mouth loosens as she breathes out; her chin lifts off her collar; her eyes narrow with interest.\n\nA ruined street where the walls stand in stumps and the dust hangs still. A cracked sign lying in the dust, at the frame edge beside her; a wide margin sits above her.\n\nA cold white light gathers above the ruin; the dust holds it in a wide halo. The highlight rests on the ribbon in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB04",
    title: "에어리스 전투 04 · 바람 마테리아 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the hill grass, the bent grass at her boots carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nA light battle jacket in rose wool over the dress. She holds a green stone aloft and the wind gathers into a spiral.\n\nHer mouth stays broad and easy and her chin tucks toward her collarbone; her eyes settle into a stare.\n\nThe hill crest where the grass bends flat and the tree leans hard. A loose shingle turning on the path, between her and the glow. The distance reads faint.\n\nThe wind carries the light in long streaks. The grass answers in waves. The highlight rests on the ribbon tied at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB05",
    title: "에어리스 전투 05 · 회복의 빛 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stream stones, the wet stones at her boots carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer gardening overalls with one strap slipped from her shoulder. She kneels at the stream and green light runs from her hands into the water.\n\nHer mouth stays even and grave, her chin tucks toward her collarbone, and her eyes stay level and clear.\n\nA shallow stream where the stones stand clear and the bank is soft with moss, a dropped flask lying on the bank in the near foreground. A wide margin sits above her.\n\nThe water throws moving light up the bank, while the wet stones keep a soft green glow. The glow settles on the pink bow above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB06",
    title: "에어리스 전투 06 · 피격 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken cobbles, the broken crate at her boots carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer festival dress with the skirt hitched at one hip. A blast turns her aside and she keeps her feet with the staff braced.\n\nHer mouth stays gravely still and her chin sits square to the lens; her eyes hold a stubborn line.\n\nA market street where the awnings hang torn and the smoke lies low, a fallen crate broken across the cobbles between her and the glow. The frame holds its air.\n\nSmoke thins the sun to a dull gold; the wet cobbles carry a faint shine. The light catches the pink ribbon above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB07",
    title: "에어리스 전투 07 · 수호의 꽃 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dark soil, the brick ledge at her hip carrying the lens height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nThe work shirt with the collar open and a leather guard at her wrist. She sets both hands to the soil and flowers rise in a wall around her.\n\nHer mouth holds a stubborn line and her chin keeps its height; her eyes stay open and still.\n\nThe raised bed where the blooms stand tall and the brick wall runs behind. A fallen trowel lying in the soil, by her forward foot. The top edge stays calm.\n\nA wide low light fills the lane behind the blooms; the wet brick keeps a dark glow. The light catches the ribbon in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V110-AERITHB08",
    title: "에어리스 전투 08 · 필살 · LoRA 0.5",
    category: "에어리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "에어리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aerith gainsborough, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the old floorboards; the boards at her boots fixes the camera height.\n\nAn anime illustration of Aerith Gainsborough, a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid. A slim frame with soft shoulders. The pink ribbon at the crown of her braid is her own signature piece on every card. She is Aerith Gainsborough from Final Fantasy VII. Her palette stays pink, chestnut and deep green. 1.2::a round face, emerald eyes and a chestnut braid with a pink ribbon stay exactly the same::\n\nHer evening dress with the lace collar turned up. She lifts the staff and the whole shaft turns into a ring of white light.\n\nHer mouth opens once and closes, her chin sits square to the lens, and her eyes follow the light down.\n\nThe centre of the church where the light shaft meets the floor, a single white bloom standing on the boards behind her stance. Headroom stays wide.\n\nThe shaft opens into one wide white column; the boards give it back in a pale pool. The glow settles on the ribbon tied at her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
