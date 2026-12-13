// 카라 애니메(v109) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v109.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 2배치 — 캐릭터 6명 × 24장 = 144장.
// 성인 A형 6명(데히야·무알라니·치샤·파수인·모더니아·수르트).
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 6에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V109_WORKS = [
  {
    title: "니케",
    anime: [
  {
    id: "KA-V109-MODERNIAO04",
    title: "모더니아 원작 04 · 니케 제복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the hangar floor; the hangar floor at her boots fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA white and black Nikke uniform with narrow red seams and the white plates along her shoulders. She stands at the cradle with one hand on its rail.\n\nHer mouth stays quiet and closed; her chin holds with a steady set; her eyes stay open and still.\n\nA hangar with the bay doors open on a grey sky and the racks along the wall. A maintenance cradle standing empty, a pace to her right; the upper frame breathes.\n\nA flat grey light comes in from the open doors. The floor keeps a cold reflection of the sky, and the highlight rests on the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO05",
    title: "모더니아 원작 05 · 사복 재킷 · LoRA 0.5",
    category: "모더니아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the chair leg at her knee giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA cropped dark jacket over a white top and light trousers, the plates hidden at her shoulders. She sits at the table with both hands around the cup.\n\nHer mouth keeps a patient seam, her chin sinks toward the ground, and her eyes stay dark and level.\n\nA street cafe with the small tables out and the awnings half drawn. A paper cup left on the rail, between her and the glow; the distance reads faint.\n\nAfternoon sun comes through the awning in soft bands, and the table top holds a warm edge. The brightest edge falls on the red glow above her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO06",
    title: "모더니아 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the sled edge at her hip giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA long grey coat with a knit scarf at the throat and tall boots, the collar up. She walks the street with the scarf up to her chin.\n\nHer mouth lifts at the very edge, her chin tips into the light, and her eyes hold the open air.\n\nA city street under snow with the lamps lit and the shutters down. A sled left by a doorway, a pace to her right. A broad margin opens above.\n\nLamp light warms the snow in small gold patches; the ice keeps a blue edge under it. The shine gathers at the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO07",
    title: "모더니아 원작 07 · 훈련복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the rubber mat; the rifle at her hip fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA grey training suit with red seams at the shoulder and close trousers, the plates folded down at her shoulders. She runs a slow drill with her hands loose.\n\nHer mouth thins with fatigue; her chin swings left of centre; her eyes rise to meet the view.\n\nA bare training hall with the mats down and the targets along the far wall, a practice rifle set down on the mat within an arm reach. The background lies flat.\n\nOverhead strips run the hall in a cool white light, and the mat keeps a thin line of it. The light pools on the red glow above her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO08",
    title: "모더니아 원작 08 · 하얀 원피스 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the soft grass at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA plain white dress with a narrow red ribbon at the waist and soft shoes. She stands by the fountain with one hand on the rim.\n\nHer mouth opens on a slow breath and her chin lifts off her collar; her eyes settle low and even.\n\nA garden gone wild with the walls broken and the flowers running over the stones. A cracked fountain standing dry, between her and the glow; the backdrop reads soft and plain.\n\nA pale daylight sits even over the garden, while the wet stone keeps a faint shine. The shine gathers at the red glow above her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO09",
    title: "모더니아 원작 09 · 부두 작업복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dock boards, the rope coil at her hip carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA dock work overall in canvas with the sleeves tied at the waist and a towel at her shoulder. She rests against a crate with one boot on its edge.\n\nHer mouth narrows into a seam; her chin stays set and forward; her eyes narrow at the outer corners.\n\nA working quay with the crates stacked and the cranes standing still. A coiled rope left on the boards, by her forward foot. The far field stays open.\n\nA pale afternoon light comes off the water; the wet boards keep a grey sheen. The glow settles on the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO10",
    title: "모더니아 원작 10 · 폐허 순찰복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the dust road; the hollow fronts above fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA dark patrol coat with red seams over a fitted suit, the plates strapped at her shoulders. She walks the street with one hand at her collar.\n\nHer mouth presses thin at the corners, chin lifts to the glow, eyes harden for a moment.\n\nA street of hollow buildings with the dust lying thick on the road. A fallen sign leaning against the kerb, behind her stance. The overhead band stays quiet.\n\nGrey light comes down between the buildings in one band; the cracked glass keeps a dull shine. The shine gathers at the edge of the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO11",
    title: "모더니아 원작 11 · 밤 산책 니트 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the paving; the rail at her hip fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA loose cream knit over a dark skirt with a light scarf at her neck. She walks the rail with one hand above it.\n\nHer mouth turns down a hair; her chin sits square to the lens; her eyes stay quiet and level.\n\nA riverside walk with the lamps lit and the far bank dark. A small boat moored at the steps, beyond the frame corner. The background lies flat.\n\nThe lamps make a long gold chain down the walk, while the water holds each lamp a moment longer. A bright line runs along the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO12",
    title: "모더니아 원작 12 · 격납고 정비복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bay floor, the bench edge at her hip carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA close mechanic suit in dark grey with red piping and the sleeves rolled, the plates folded flat at her shoulders. She crouches by the panel with a tool in her hand.\n\nHer mouth stays even and grave, her chin rises on a breath, and her eyes slide toward the glow.\n\nA repair bay with the panels off and the tool benches lit. A loose panel leaning on the bench, behind her stance. Open air sits above her.\n\nBench lamps throw a hard white light, and the loose panel keeps a cold shine. The shine gathers at the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO13",
    title: "모더니아 원작 13 · 축제 원피스 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet cobbles; the stall edge at her hip fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA white festival dress with a red sash and small flowers in her hair. She bends to lift the paper flower from the cobbles.\n\nHer mouth stays gravely still while her chin swings left of centre and her eyes lift to the glow.\n\nA square strung with paper lanterns with the stalls set back along the wall, a paper flower dropped on the cobbles at her leading edge. The distance reads faint.\n\nLantern colour washes the square in warm gold, while the wet stone holds a soft red sheen. A bright line runs along the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO14",
    title: "모더니아 원작 14 · 리조트 수영복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet sand, the sea line above carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA white two-piece swimsuit with red ties at the hips and a light cover loose at her shoulders. She stands at the waterline with the cover held at one arm.\n\nHer mouth rests in a firm line and her chin angles off the vertical; her eyes rest on the near edge.\n\nA resort beach with the loungers out and the sea running to a flat line, a straw hat set on a low table by her forward foot. The upper frame stays clear.\n\nHigh sun lies on the water in a wide white sheet. The wet sand keeps a pale mirror, and the glow settles on the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO15",
    title: "모더니아 원작 15 · 사령부 예복 · LoRA 0.5",
    category: "모더니아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the chair leg at her knee carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA black command suit with white trim and a red clasp at the collar, the plates polished at her shoulders. She stands at the table with one hand on the rail.\n\nHer mouth holds a level calm while her chin eases down slightly and her eyes keep a cool distance.\n\nA command room with the map table lit and the chairs pushed back. A sealed dossier left on the table, by her forward foot. The backdrop keeps its distance.\n\nThe map table glows from within and lights the ceiling, while the table glass holds a pale grid. The rim of it finds the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO16",
    title: "모더니아 원작 16 · 비 오는 날 재킷 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet paving at the bottom, with the wet paving at her boots giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA short rain jacket in dark grey over a white top and trousers, the hood back. She steps round the puddles with the umbrella closed.\n\nHer mouth rises to a challenge, chin keeps its height, eyes flick aside and back.\n\nA narrow alley under steady rain with the walls dark and the puddles deep, a folded umbrella leaning on the wall beyond the frame corner. The distance stays pale.\n\nRain softens the light to a cool grey. The puddles hold the walls in grey pieces. The rim of it finds the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO17",
    title: "모더니아 원작 17 · 카페 앞치마 · LoRA 0.5",
    category: "모더니아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 28mm lens, framing from the top of her hair to the middle of her thigh; the counter top at her waist fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA cream blouse with a short apron over it and a dark skirt, the red clasp still at her collar. She sets the tray down with both hands.\n\nHer mouth melts into a laugh; her chin comes up level; her eyes stay wide and calm.\n\nA narrow tea shop with the jars on the shelves and the counter of pale wood. A tray of small cakes set on the counter, at the frame edge beside her; depth thins behind her.\n\nWarm kitchen light fills the shop from the back; the jar glass takes small gold points. The shine gathers at the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO18",
    title: "모더니아 원작 18 · 여름 셔츠 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cobbles, the cobble at her sneakers carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA short sleeved white shirt tied at the waist with a light skirt and canvas shoes. She stands at the stall with the bag against her chest.\n\nHer mouth sets with quiet certainty; her chin presses into her fingertips; her eyes hold the foreground.\n\nA market lane with the stalls under cloth awnings and the fruit stacked in crates. A paper bag left on a crate lid, behind her stance; the depth behind her softens.\n\nBright midday light comes through the awnings in stripes, and the fruit crates take a warm line of it. The light catches the seam of the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAO19",
    title: "모더니아 원작 19 · 설원 장갑복 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the masts above giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA sealed cold-weather suit in white with red seams and the plates at her shoulders, the hood down. She stands at the mast base with one hand on the guy wire.\n\nHer mouth parts around an unspoken word, chin comes up level, eyes keep a cool distance.\n\nA snowfield outpost with the antenna masts standing and the drifts banked against the walls. A frosted cable running along the ground, by her forward foot. The backdrop falls off plain.\n\nA flat white sky gives one even light, and the iced cable keeps a blue line. The light catches the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MODERNIAB01",
    title: "모더니아 전투 01 · 중기관총 사격 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the broken concrete; the open fronts above fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA white combat suit with the plates set at the shoulders and the heavy machine gun braced at her hip. She fires from the hip and the belt runs through her hands.\n\nHer mouth eases into something warmer and her chin turns to the far side; her eyes settle on the distance.\n\nA ruined street with the fronts open and the rubble banked along the kerb. A spent belt lying across the rubble, a pace to her right; the background lies flat.\n\nA low sun throws an orange band down the street, and the wet rubble keeps red points of it. The light pools on the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB02",
    title: "모더니아 전투 02 · 붉은 코어 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the dust floor; the dust at her boots fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA black combat suit with the plates open at the chest and the red glow bright at her collar. She lifts her chin and the red glow climbs from her collar.\n\nHer mouth turns up at one edge and her chin rests low at her neck; her eyes stay calm and cool.\n\nA ruin under a red sky with the towers broken and the dust hanging, a shattered core casing lying in the dust past her near arm. The backdrop falls off plain.\n\nThe sky throws a red light over everything. The broken glass keeps the red in pieces. The highlight rests on the plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB03",
    title: "모더니아 전투 03 · 백색 장갑 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wall top, the casing at her hip carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA sealed gauntlet suit in white with red seams down the arms and the plates spread. She drives a gauntlet through the wall of light before her.\n\nHer mouth holds a dry edge; her chin draws back half an inch; her eyes travel back to the camera.\n\nA base wall with the floodlights on and the field beyond dark. A spent casing lying on the wall top, a pace to her right. The far depth falls away.\n\nThe floodlights throw a hard white light over the wall. The wall face keeps a cold line, and the rim of it finds the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB04",
    title: "모더니아 전투 04 · 피격 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken concrete, the rubble at her boots carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nThe suit cracked at one shoulder and the plates dark with soot, the red glow dim at her collar. A blast throws her back and she drops to one knee in the rubble.\n\nHer mouth stays soft and still while her chin turns to the far side and her eyes warm a degree.\n\nA street filled with low smoke where the shop fronts have fallen in. A broken sign lying flat in the debris, a pace to her right. Depth thins behind her.\n\nSmoke thins the light to a flat grey, and the wet rubble keeps a dull shine. A bright line runs along the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB05",
    title: "모더니아 전투 05 · 방어 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the plate at her hip carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA sealed assault suit with the plates set forward and the machine gun braced across her chest. She braces behind the fallen blocks and holds the line.\n\nHer mouth keeps a private curve and her chin comes up level; her eyes hold the lens steady.\n\nA fallen wall with the blocks scattered and the field open beyond, a fallen plate lying on the stone at her leading edge. The backdrop keeps quiet.\n\nGrey daylight lies over the field and the wall stays dark, and the wet stone keeps a thin line. The highlight rests on the red glow above her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB06",
    title: "모더니아 전투 06 · 돌격 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dry ground, the dust cloud above carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA light assault rig over the suit with the weapon carried across the body. She breaks into a run and the dust comes up behind her.\n\nHer mouth loosens as she breathes out while her chin sits square to the lens and her eyes drift down and back.\n\nAn open field of broken ground with the dust rising behind her. A bent antenna lying in the dust, at her free hand. The backdrop keeps its distance.\n\nA hard sun stands overhead in the dust, while the metal keeps a hot white edge. The light pools on the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB07",
    title: "모더니아 전투 07 · 강하 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the upper air at the bottom, with the panel at her hip giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA sealed drop rig in white with the plates locked at the shoulders and red seams at the joints. She drops through the cloud line with the weapon clamped at her back.\n\nHer mouth stays broad and easy, chin tucks toward her collarbone, eyes stay quiet and level.\n\nHigh air above the cloud deck with the wind tearing past. A torn chute panel tumbling away, at her free hand; the far depth falls away.\n\nThe cloud deck below glows with one wide gold light. The plates take the light and hold it, and the highlight rests on the red light at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MODERNIAB08",
    title: "모더니아 전투 08 · 필살 · LoRA 0.5",
    category: "모더니아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모더니아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the ash field at the bottom, with the red horizon above giving the lens its height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nA white ceremonial assault suit with the plates wide and the red glow burning at her collar. She raises the weapon and the whole plain goes red around her.\n\nHer mouth stays shut through her breath and her chin angles to her shoulder; her eyes rest where the light lands.\n\nAn open plain where the horizon burns red and the dust hangs still. A cracked core fragment half buried in the ash, within an arm reach. The far depth falls away.\n\nThe burning horizon throws a red wall of light upward; the ash keeps it in a dull red sheet. The light pools on the red glow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V109-DEHYAO02",
    title: "데히야 원작 02 · 사막 용병 기본복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the hot sand; the track edge at her boots fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nThe flame-mane desert gear in dark cloth and deep red, a cropped top with gold trim, a wide sash and the gold bands around both wrists. She walks beside the cart with one hand resting on its rail.\n\nHer mouth curves with long patience; her chin lifts off her collar; her eyes narrow with interest.\n\nA caravan road crossing open dunes with a worn cart track pressed into the sand, a coiled rope lying beside a cart wheel at the frame edge beside her. Clear air fills the upper band.\n\nHard noon light stands straight overhead. The cart brass takes one white point, and the highlight rests on the gold bands at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO03",
    title: "데히야 원작 03 · 불꽃 갑주 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the post base at her hip giving the lens its height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA heavy flame armour of layered red plates over dark cloth, a red mantle on one shoulder and the gold bands at her wrists. She stands with her shoulders squared and one gauntleted fist closed at her side.\n\nHer mouth turns down a hair; her chin turns from the camera; her eyes rest on the near edge.\n\nA training yard of packed earth with practice posts standing in a row, a battered round shield leaning against a post at her leading edge. A broad margin opens above.\n\nLate afternoon light rakes the yard in long bars; the plate edges hold a dull red shine. The shine gathers at the gold band on her right wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO04",
    title: "데히야 원작 04 · 카르사반 저택 예복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the inlaid stone; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA gold-embroidered evening robe in deep red silk with a fitted bodice and a long skirt, the gold bands at her wrists. She gestures lightly beside the table with one hand turned over in a small salute.\n\nHer mouth curves at the far edge; her chin eases down slightly; her eyes keep a cool distance.\n\nA hall of carved sandstone with lamps set into the wall niches. A jewelled cup left on a low table, beyond the frame corner. The corners stay calm.\n\nLamp light gathers warm in the niches. The polished floor keeps a long amber band. The light catches the gold bands at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO05",
    title: "데히야 원작 05 · 호위 여행 코트 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry road at the bottom, with the road dust at her boots giving the lens its height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA long sand-coloured travel coat over the desert gear, a scarf wound at the throat and a satchel at her hip. She stands at the outpost corner with the satchel held against one hip.\n\nHer mouth stays gravely still, chin angles off the vertical, eyes slide toward the glow.\n\nA hill road where a stone outpost stands at the bend, a folded map weighted under a flat stone at the frame edge beside her. The overhead band stays quiet.\n\nA pale morning sun sits low over the pass, and the outpost glass gives back a flat pale sheet. The shine gathers at the gold earring at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO06",
    title: "데히야 원작 06 · 검투장 시합복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the arena sand, the open gate above carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA strapped arena garb of dark leather and red cloth with her arms bare and the gold bands bright at both wrists. She sets her feet wide and rolls one shoulder loose.\n\nHer mouth lifts at the very edge, chin swings left of centre, eyes stay calm and cool.\n\nA sand arena ringed by a low stone wall with the gates standing open. A discarded practice blade stuck in the sand, just past her knee. The distance stays pale.\n\nA hard overhead sun floods the whole arena, while the stone wall carries a hot white glare. The light pools on the gold bands at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO07",
    title: "데히야 원작 07 · 사막 축제 무용복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the flagstones at the bottom, with the lantern post at her hip giving the lens its height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA festival dance dress of red and gold with a coin fringe at the hem and a light veil at her shoulders. She turns mid step with one arm lifted and the veil trailing.\n\nHer mouth looks cut from stone, her chin settles into a square line, and her eyes hold a stubborn line.\n\nA festival square where paper lanterns hang between the market posts. A dropped ribbon lying on the flagstones, at her leading edge; the top of the frame stays open.\n\nLantern colour washes the square in a soft red gold, while the flagstones hold each lantern as a small pool. The glow settles on the gold band on her right wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO08",
    title: "데히야 원작 08 · 야간 순찰 망토 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cold sand at the bottom, with the stone ring at her hip giving the lens its height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA dark patrol cloak over the desert gear with the hood back and the red sash knotted at her waist. She crouches by the stone ring with one hand flat on the sand.\n\nHer mouth keeps a private curve and her chin angles to her shoulder; her eyes settle on the distance.\n\nA night road under a clear sky with the dunes going blue. A cold camp ring of stones at the roadside, just past her knee. The corners stay calm.\n\nStarlight lies thin and even over the dunes, and the stone ring keeps a faint grey line. The light pools on the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO09",
    title: "데히야 원작 09 · 대장간 작업복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the soot floor, the floor grit at her boots carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA leather smith apron over a sleeveless dark shirt and loose trousers, the gold bands at both wrists. She holds a blade edge up to the forge light.\n\nHer mouth melts into a laugh, chin turns a degree to her left, eyes hold the foreground.\n\nA village smithy with the forge hood black and the tool rack along the wall. A hammer resting on the anvil, behind her stance. The frame holds its air.\n\nThe forge throws a low orange light across the floor. The anvil face keeps a red sheen, and the brightest edge falls on the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO10",
    title: "데히야 원작 10 · 오아시스 휴양복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet bank; the palm crown above fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA deep red one-piece swimsuit with gold clasps at the hips and a light wrap loose over her shoulders. She stands ankle deep with the wrap held at one shoulder.\n\nHer mouth settles into a frown, her chin sits square to the lens, and her eyes stay calm and cool.\n\nA palm oasis with a shallow pool and reeds standing along the bank. A folded towel set on a flat rock, at her free hand; the upper reach stays empty.\n\nMidday sun breaks through the palms in moving patches, while the shallow pool holds the sky in one bright sheet. The glow settles on the gold band above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO11",
    title: "데히야 원작 11 · 사막 도적 추적복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the canyon sand beneath them, the narrow rim above carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA light tracking rig of dark cloth and red cord with the boots laced high and the gold bands at both wrists. She follows the wall with her weight forward and one hand at the rock.\n\nHer mouth keeps a patient seam, her chin sets with her jaw, and her eyes settle low and even.\n\nA canyon floor where the walls narrow and the sand lies in drifts, a snapped strap lying on a flat stone between her and the glow. The distance reads faint.\n\nA single blade of sun reaches the canyon floor. The stone face keeps a warm line of it. The light catches the gold bands at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO12",
    title: "데히야 원작 12 · 아침 훈련 조끼 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the yard sand, the sandbag line at her hip carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA grey training vest over a fitted shirt and cropped trousers, wraps bound around her hands. She stands between sets with her hands loose at her sides.\n\nHer mouth curves very slightly, chin lifts to the glow, eyes hold the foreground.\n\nA yard with a rope climb at one end and a line of sandbags along the fence, a water skin hanging from the fence post within an arm reach. The far depth falls away.\n\nEarly sun comes over the fence in a soft gold, while the water skin holds one bright bead of it. The shine gathers at the gold bands at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO13",
    title: "데히야 원작 13 · 도시 외출 원피스 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the awning line above fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA simple autumn dress of rust linen with a wide belt and a small bag at her shoulder. She pauses by the crates with the bag held in one hand.\n\nHer mouth eases into something warmer and her chin stays proud and high; her eyes slide toward the glow.\n\nA port market lane with the shutters open and crates stacked along the wall, a paper bag set down on a crate lid at her free hand. The backdrop keeps quiet.\n\nAfternoon sun falls between the awnings in warm bands; the shop glass keeps a pale gold edge. The highlight rests on the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO14",
    title: "데히야 원작 14 · 모래폭풍 방진복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the loose sand; the canteen at her hip fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA dust-storm suit of wrapped cloth with goggles pushed up on her brow and a scarf across the lower face. She leans into the wind with one arm raised against the sand.\n\nHer mouth stays broad and easy, her chin draws back half an inch, and her eyes rest where the light lands.\n\nAn open desert under a wall of blowing sand with the light gone amber, a wrapped canteen half buried in the drift by her forward foot. The top of the frame stays open.\n\nThe storm light burns amber across everything. The canteen metal takes a dull copper glow, and the highlight rests on the gold band above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO15",
    title: "데히야 원작 15 · 성소 봉납복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the pale stone, the bowl rim at her hip carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA white temple robe with red embroidery at the hem and a gold band at each wrist. She stands before the bowl with her hands folded.\n\nHer mouth opens on half an answer, chin angles off the vertical, eyes rest on the near edge.\n\nA small desert shrine of pale stone with the pillars worn smooth, a shallow bowl of water set on the step at her free hand. The top of the picture stays bare.\n\nSoft dawn light fills the shrine from the open side. The bowl water holds a still bright disc. A bright line runs along the gold bands at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO16",
    title: "데히야 원작 16 · 야영 담요 · LoRA 0.5",
    category: "데히야",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the mat edge at her heels carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA woven blanket worn over the shoulders above the desert gear with the fire at her back. She sits on the mat with the blanket drawn around her shoulders.\n\nHer mouth holds a level calm and her chin draws back half an inch; her eyes settle low and firm.\n\nA night camp with the fire low and the tent ropes catching the dark, a folded blanket left on the mat within an arm reach. The depth behind her softens.\n\nThe fire gives one warm low light against the dark. The tent pole keeps a thin red edge. The highlight rests on the gold earring at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAO17",
    title: "데히야 원작 17 · 전투 후 정비복 · LoRA 0.5",
    category: "데히야",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the tent floor at her boots carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA worn field shirt with the sleeves rolled and the sash loose, dust grey across her boots. She works oil along a blade resting across her knee.\n\nHer mouth opens once and closes, chin angles off the vertical, eyes fix on the far distance.\n\nA field tent with the cot made and the lantern burning on its hook, a rag and an oil can on the cot edge at her free hand. Open air sits above her.\n\nThe lantern pools warm light on the cot, and the oil can holds a small gold point. A bright line runs along the gold earring at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-DEHYAB01",
    title: "데히야 전투 01 · 불꽃 주먹 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, an 85mm lens, framing from the crown of her head to both shoes and a strip of the hot rock; the hot rock at her boots fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nThe flame-mane gear with the arm guards strapped tight and the sash bound at her waist. She drives a burning fist into the rock face.\n\nHer mouth holds a dry edge, chin tucks toward her collarbone, eyes rest where the light lands.\n\nA canyon pass where the rock glows at the cracks. A split boulder smoking at the seam, a pace to her right; the corners stay calm.\n\nFire in the cracks throws a low orange over the pass; the rock face keeps the heat in a red sheen. The glow settles on the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB02",
    title: "데히야 전투 02 · 대검 강타 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the sliding sand, the shard at her hip carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA heavy greatsword carried in both hands above the desert gear with the gold bands at her wrists. She brings the blade down and the sand lifts in a wave.\n\nHer mouth holds a knowing curl, chin lifts with the inhale, eyes stay open and still.\n\nA dune slope with the sand sliding under each step. A cracked blade shard lying in the sand, past her near arm; the upper frame breathes.\n\nLow sun runs a gold edge along the dune, while the shard takes one bright point. The light catches the gold earring at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB03",
    title: "데히야 전투 03 · 사막 불꽃 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the ruin sand, the broken wall above carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA red mantle over the armour with the gauntlets bright and the sash pulled tight. She opens both palms and fire bursts up through the sand around her.\n\nHer mouth draws in for a heartbeat, chin stays proud and high, eyes narrow at the outer corners.\n\nA ruined desert wall with the blocks blackened at the base. A fallen column lying across the sand, just past her knee. The far depth falls away.\n\nA ring of fire lights the ruin from the ground up. The blackened stone takes the light in patches, and the rim of it finds the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB04",
    title: "데히야 전투 04 · 피격 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the road sand, the smoke above carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nThe armour scuffed grey and one shoulder plate hanging loose, the sash dark with dust. A blast throws her half a step back and she plants one boot to hold.\n\nHer mouth rests in a firm line and her chin holds with a steady set; her eyes keep their own counsel.\n\nA caravan road with smoke lying low and the cart tipped on its side. A broken axle lying in the road, behind her stance; the backdrop falls off plain.\n\nSmoke thins the sun to a flat orange, while the wet sand keeps a dull shine. The light catches the gold band at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB05",
    title: "데히야 전투 05 · 방어 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the stone wall; the wall top above fixes the camera height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nThe armour plates set forward with the gauntlets crossed before her chest. She braces behind the wall and the plate locks into a shield.\n\nHer mouth presses thin at the corners, chin draws back half an inch, eyes hold a steady watch.\n\nA low stone wall with the carts drawn across the gap behind it. A cart wheel leaning on the wall, within an arm reach; the top edge stays calm.\n\nThe late sun sits low and red on the wall. The wheel rim carries a thin gold line. The glow settles on the gold bands at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB06",
    title: "데히야 전투 06 · 돌진 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both boots with the packed floor beneath them, the banner at her hip carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA light flame vest over the desert gear with the boots laced high. She drives forward with her shoulder low and the sand flying.\n\nHer mouth holds a faint amusement; her chin turns to the far side; her eyes rest where the light lands.\n\nA narrow pass with the walls close and the floor packed hard. A torn banner lying in the path, behind her stance. The far depth falls away.\n\nA hard sun cuts the pass in two halves. The stone wall keeps a white edge, and a bright line runs along the gold band on her right wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB07",
    title: "데히야 전투 07 · 야간 매복 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark sand at the bottom, with the tent line above giving the lens its height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nA dark cloak over the gear with the hood up and one gauntlet bare. She waits low behind the tents with her blade held back.\n\nHer mouth rests easy and wide, chin tucks toward her collarbone, eyes rest unblinking.\n\nThe dark side of a camp where the fires sit beyond the tents, a lantern set down in the sand, a pace to her right. The distance stays pale.\n\nOne lantern throws a small circle in the dark. The tent cloth takes a faint red glow, and the light pools on the gold band above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-DEHYAB08",
    title: "데히야 전투 08 · 필살 · LoRA 0.5",
    category: "데히야",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "데히야",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hot sand, the manacle at her hip carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nThe armour open at the shoulders with the mantle streaming and the gold bands bright. She raises both fists and the fire gathers into a single column.\n\nHer mouth parts around an unspoken word; her chin lifts to the glow; her eyes move away and return.\n\nAn open dune field where the air bends over the heat. A black manacle lying on the crest, at the frame edge beside her. The backdrop reads soft and plain.\n\nThe whole dune field glows under a low red sun, while the sand holds the red in every ridge. The light pools on the gold earring at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIO02",
    title: "무알라니 원작 02 · 투어 가이드 복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the warm path, the signpost at her hip carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA teal and ivory guide outfit with shell clasps and a short wrap skirt, the flower ornament above one ear. She points along the path with one arm out and her weight on one hip.\n\nHer mouth rests in a firm line, chin comes up level, eyes keep a private focus.\n\nA coastal village gate where the path opens onto the water. A painted signpost standing at the bend, behind her stance. The top of the picture stays bare.\n\nBright sea light comes off the water in a wide sheet; the signpost paint keeps a clean edge. The shine gathers at the flower clip at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO03",
    title: "무알라니 원작 03 · 서프 슈트 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the moving water, the open sky above carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA fitted teal surf suit with shell stitching at the ribs and the flower ornament fixed above her ear. She rides the swell with both knees bent and one hand low.\n\nHer mouth stays even and grave and her chin sinks toward the ground; her eyes keep a private focus.\n\nOpen water beyond the break with the swell rising in long lines. A floating board leash trailing on the surface, beyond the frame corner. The air clears overhead.\n\nMorning sun runs a white line down each swell. The water throws the light back in pieces. The glow settles on the white flower at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO04",
    title: "무알라니 원작 04 · 해변 축제 드레스 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet sand, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA coral festival dress with a shell belt and a short sleeve, the flower ornament bright above one ear. She lifts the hem clear of the water with both hands.\n\nHer mouth sets with quiet certainty, her chin holds with a steady set, and her eyes slide toward the glow.\n\nA beach festival with lanterns strung from pole to pole along the sand. A straw hat set on a low table, beyond the frame corner. The background lies flat.\n\nLantern light folds warm over the whole beach, while the wet sand keeps a red gold shine. A bright line runs along the white flower at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO05",
    title: "무알라니 원작 05 · 온천 휴양복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet stone at the bottom, with the pine tops above giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA light cotton yukata tied at the waist with a teal sash and a small towel over one shoulder. She sits on the stone rim with her feet in the water.\n\nHer mouth eases into something warmer and her chin angles off the vertical; her eyes hold a dry amusement.\n\nA stone hot spring with the steam rising and the pines standing close. A wooden bucket set on the rim, a pace to her right. The upper reach stays empty.\n\nSteam softens the daylight into a grey glow; the spring water keeps a pale mirror. The brightest edge falls on the flower clip at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO06",
    title: "무알라니 원작 06 · 열대 마을 일상복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the lane dust; the eave line above fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA loose linen top with a coral sash and a light skirt, the flower ornament pinned above one ear. She rests the basket on one hip and turns toward the lane.\n\nHer mouth stays broad and easy; her chin keeps a slight angle; her eyes stay dark and level.\n\nA village lane with the houses on stilts and the fruit crates set out, a woven basket left by a step within an arm reach. The backdrop keeps its distance.\n\nHigh sun falls between the roofs in hot patches, and the fruit crates take the light in a warm line. The light pools on the white flower at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO07",
    title: "무알라니 원작 07 · 카누 경주복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the shingle at the bottom, with the buoy line above giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA close race suit in teal with white side panels and a shell clasp at the shoulder. She holds the paddle across her body with both hands.\n\nHer mouth curves at the far edge and her chin turns a degree to her left; her eyes rest on the near edge.\n\nA shingle beach with the canoes drawn up and the buoys set out. A paddle left across the shingle, past her near arm. The frame holds its air.\n\nFlat morning light lies on the whole bay; the wet shingle keeps a thin pale line. The shine gathers at the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO08",
    title: "무알라니 원작 08 · 야시장 외출복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the stall ropes above fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA short summer dress in ivory with coral trim and a small bag across her body. She stands at the stall with the bag at her hip.\n\nHer mouth looks cut from stone; her chin stays drawn low; her eyes slide toward the glow.\n\nA night market lane with the stalls lit and the boats moving behind. A paper lantern set down on a crate, behind her stance. The distance reads faint.\n\nStall light washes the lane in warm colours. The wet cobble holds each colour apart, and the light catches the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO09",
    title: "무알라니 원작 09 · 폭풍 전 해안 코트 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the awning edge at her hip giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA long storm coat in slate blue over a teal top and trousers, the collar turned up. She walks the shore with the coat pressed flat by the wind.\n\nHer mouth holds a level calm, her chin keeps its height, and her eyes settle on the distance.\n\nA shore under a bruise-coloured sky with the wind already up. A torn awning flapping at the wall, a pace to her right. A broad margin opens above.\n\nThe storm light comes grey and heavy off the water, and the wet sand mirrors the sky in one dull sheet. The light pools on the flower ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO10",
    title: "무알라니 원작 10 · 산호 스노클 복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the reef sand; the coral head at her hip fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA coral and teal dive suit with a short sleeve and a mask pushed up on her brow. She stands waist deep with both hands cupped over the water.\n\nHer mouth loosens as she breathes out and her chin tips into the light; her eyes narrow at the outer corners.\n\nA shallow reef with the coral heads just under the surface, a snorkel mask hanging at her wrist at the frame edge beside her. Clear air fills the upper band.\n\nSunlight breaks through the surface in moving bars. The shallow water throws bands on the sand. The brightest edge falls on the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO11",
    title: "무알라니 원작 11 · 파도 안내복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the path rock at the bottom, with the path rock at her boots giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA crisp guide jacket in ivory over a teal shirt and shorts, a cord at the waist. She leans on the rail and points out over the water.\n\nHer mouth stays still and sure while her chin comes up level and her eyes keep a private focus.\n\nA cliff walk with a rail along the drop and the sea far below. A brass telescope fixed on the rail, past her near arm. The top edge stays calm.\n\nClear noon light opens the whole bay. The telescope brass takes one gold point, and the rim of it finds the ornament at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO12",
    title: "무알라니 원작 12 · 밤 해변 니트 · LoRA 0.5",
    category: "무알라니",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the log at her hip giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA loose cream knit over a teal swimsuit with a light shawl at the elbows. She sits on the log with the shawl around her shoulders.\n\nHer mouth stays gravely still, chin rests low at her neck, eyes narrow with interest.\n\nA dark beach with the waves pale in the starlight. A driftwood log lying above the tide line, at the frame edge beside her. The backdrop falls off plain.\n\nStarlight lies soft over the sand and water. The wet sand keeps one pale edge, and the light pools on the ornament at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO13",
    title: "무알라니 원작 13 · 축제 사냥복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 50mm lens, framing from the top of her hair to both shoes and a strip of the trodden grass; the post base at her hip fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA light festival hunting outfit in coral and teal with a short cape and a quiver at her back. She sets a dart in her fingers and squares to the target.\n\nHer mouth opens on half an answer and her chin tucks toward her collarbone; her eyes soften at the edges.\n\nA festival ground where targets hang on ropes between the posts. A spent dart lying in the grass, at her free hand. The backdrop falls off plain.\n\nAfternoon sun lights the ground in a wide gold; the target rings keep a clean bright edge. A bright line runs along the small flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO14",
    title: "무알라니 원작 14 · 리조트 원피스 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the terrace tile at the bottom, with the sea line above giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA pale linen sundress with a coral sash at the waist and a wide hat held at her side. She stands at the rail with the hat brim against her hip.\n\nHer mouth turns up at one edge; her chin lifts with the inhale; her eyes stay calm and cool.\n\nA resort terrace with the loungers out and the sea running to a flat line, a tall glass set on the rail within an arm reach. The backdrop reads soft and plain.\n\nHigh sun lies on the water in a wide white sheet. The wet tile keeps a pale shine. The brightest edge falls on the small flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO15",
    title: "무알라니 원작 15 · 물안개 망토 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both boots with the wet rock beneath them; the line coil at her hip fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA pale mist cloak over a teal top with a cord at the waist and soft boots. She walks the rocks with one hand out for balance.\n\nHer mouth presses thin at the corners while her chin presses into her fingertips and her eyes stay open and still.\n\nA shore held in low sea mist with the rocks going soft at the edges. A coiled line left on the rock, along her shoulder line; a still band sits overhead.\n\nMist turns the daylight into one even pearl grey; the standing water keeps a faint white line. The glow settles on the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO16",
    title: "무알라니 원작 16 · 보트 정비복 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dock boards, the hull edge above carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA dock work overall in canvas with the sleeves tied at the waist and a towel at her shoulder. She crouches by the hull with a brush in one hand.\n\nHer mouth rises to a challenge while her chin lifts to the glow and her eyes hold a steady watch.\n\nA dock work area with the hulls raised and the ropes coiled along the boards. A paint tin standing open on the boards, within an arm reach; the distance reads faint.\n\nA pale afternoon light comes off the water. The paint tin keeps a bright white lid, and the rim of it finds the small flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIO17",
    title: "무알라니 원작 17 · 비 오는 날 판초 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet road; the wall line at her hip fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA short rain poncho in teal over a coral shirt and light trousers, the hood back. She steps around the puddles with the poncho swinging.\n\nHer mouth lifts at the very edge and her chin rises on a breath; her eyes stay quiet and level.\n\nA shore road under steady rain with the puddles standing deep, a folded umbrella leaning on the wall at her free hand. The upper frame stays clear.\n\nRain softens the light to a cool even grey. The puddles hold the sky in grey pieces. The light pools on the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-MUALANIB01",
    title: "무알라니 전투 01 · 파도 타기 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the breaking water; the crest above fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nThe race surf suit in teal with shell plates at the ribs, the flower ornament fixed above one ear. She carves down the wave face with one hand trailing the water.\n\nHer mouth settles into a grave set and her chin sets with her jaw; her eyes rest past her shoulder.\n\nA breaking wave with the crest curling over the water. A broken board fin spinning in the spray, a pace to her right; a still band sits overhead.\n\nThe sun sits behind the crest and lights the spray, and the water column holds a bright white core. The shine gathers at the white flower at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB02",
    title: "무알라니 전투 02 · 상어 소환 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the moving water, the net float at her hip carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA light dive suit in teal with the plates at the shoulder and the mask at her brow. She lifts one hand and a shark shape rises through the water beside her.\n\nHer mouth keeps a cool discipline, her chin sets with her jaw, and her eyes stay open and grey.\n\nA river mouth where the water turns from green to blue. A torn net floating on the surface, at the frame edge beside her; the upper reach stays empty.\n\nA low sun drives a gold path across the water. The surface breaks it into bright coins. The light catches the small flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB03",
    title: "무알라니 전투 03 · 물 창 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the shallow water, the shallow water at her feet carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA close combat suit in coral and teal with the sash bound and the shell clasps bright. She draws a spear of water back over her shoulder with both hands.\n\nHer mouth thins with fatigue, her chin lifts with the inhale, and her eyes hold the open air.\n\nA waterfall pool with the spray hanging in the air, a smooth stone standing in the shallows along her shoulder line. Open air sits above her.\n\nThe fall throws a white light through the spray; the pool surface holds it in a bright band. The glow settles on the ornament at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB04",
    title: "무알라니 전투 04 · 피격 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken boards at the bottom, with the rope end at her hip giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nThe suit torn at one shoulder and the wrap loose, water running from the hem. A wave throws her back and she catches a post to hold.\n\nHer mouth settles into a frown, her chin settles into a square line, and her eyes rest unblinking.\n\nA broken dock with the boards lifted and the posts leaning. A snapped mooring rope hanging in the water, past her near arm. The backdrop keeps its distance.\n\nGrey light lies flat on the broken dock; the wet boards keep a pale sheen. The glow settles on the flower ornament above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB05",
    title: "무알라니 전투 05 · 방어막 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the sea wall at the bottom, with the buoy at her hip giving the lens its height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA teal barrier suit with the plates spread at the arms and the sash tied high. She sets a standing wall of water across the gap and holds it open.\n\nHer mouth melts into a laugh and her chin turns to the far side; her eyes ease into calm.\n\nA shore outpost with the sea wall running out into the water, a loose buoy rolling on the wall past her near arm. The background lies flat.\n\nThe late sun sits flat on the water behind her, while the wet wall takes a long gold line. The highlight rests on the white flower at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB06",
    title: "무알라니 전투 06 · 잠수 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the open water; the surface far above fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA sealed dive suit in teal with the mask down and the shell plates at the shoulders. She turns in the water with one arm forward.\n\nHer mouth keeps a private curve, her chin eases down slightly, and her eyes lower under the lashes.\n\nDeep blue water with the light narrowing above. A slow bubble stream rising past, within an arm reach. The upper reach stays empty.\n\nThe surface light comes down in one wide shaft. The water keeps it in a soft blue column. A bright line runs along the flower clip at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB07",
    title: "무알라니 전투 07 · 파도 폭발 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet rock; the spray above fixes the camera height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nThe race suit wet at the shoulders with the plates bright and the sash streaming. She stamps one foot and the swell bursts up around the reef.\n\nHer mouth warms into a smile and her chin stays set and forward; her eyes stay quiet and level.\n\nA reef where the swell breaks white over the rocks. A broken coral branch lying on the rock, a pace to her right. The top of the frame stays open.\n\nHard sun lights the spray into white sheets; the wet rock keeps a dark shine. A bright line runs along the flower pinned above one ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-MUALANIB08",
    title: "무알라니 전투 08 · 필살 · LoRA 0.5",
    category: "무알라니",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "무알라니",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wave face, the crest above carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nA white festival suit with coral trim and the flower ornament set above one ear. She rides the crest down with both arms out.\n\nHer mouth holds a dry edge; her chin draws back half an inch; her eyes warm a degree.\n\nA towering wave with the face opening and the sky behind it, a torn sail tumbling down the face by her forward foot. The overhead band stays quiet.\n\nThe sun breaks over the crest in a wide gold fan, and the whole face glows from within. The shine gathers at the ornament at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "명일방주",
    anime: [
  {
    id: "KA-V109-SURTRO01",
    title: "수르트 원작 01 · 붉은 코트 제복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the flagstone; the ledge at her hip fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA long crimson coat with black trim over a dark uniform, the small dark horns above her hair. She stands between the windows with one hand at her coat edge.\n\nHer mouth holds a faint amusement, her chin rests on her knuckles, and her eyes settle on the distance.\n\nA stone corridor with the tall windows open and the banners hanging still. A sealed order left on a ledge, at her free hand. A broad margin opens above.\n\nCool daylight falls from the tall glass in long columns; the polished stone keeps a pale line. The light catches the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO02",
    title: "수르트 원작 02 · 불꽃 검사 예복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dark floor; the floor inlay at her heels fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA black ceremonial coat with crimson lining and gold at the collar, the blade carried at her side. She rests one hand on the blade hilt at the stand.\n\nHer mouth holds a level calm; her chin turns to the far side; her eyes hold the open air.\n\nA great hall with the floor laid in dark stone and the pillars rising into shadow. A ceremonial blade resting on a stand, between her and the glow. A broad margin opens above.\n\nLamp fire warms the hall from the pillars, and the polished floor carries a red band. A bright line runs along the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO03",
    title: "수르트 원작 03 · 용암 탐사복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 24mm lens, framing from the crown of her head to both boots with the hot stone beneath them; the hot rock at her boots fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA heat-worn expedition suit in dark wool with a red wrap at the waist and heavy boots. She steps along the shelf with one hand at the crystal.\n\nHer mouth curves with long patience, chin angles off the vertical, eyes hold a steady watch.\n\nA volcanic cave with the rock glowing at the seams and the air bending. A cracked crystal lying on the rock shelf, a pace to her right. The frame keeps its headroom.\n\nThe seams throw an orange glow along the walls, and the crystal keeps a bright red core. The light catches the dark horn above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO04",
    title: "수르트 원작 04 · 휴양지 원피스 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet sand; the hat edge at her hip fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA light red sundress with a black sash at the waist and flat sandals. She stands at the waterline with the hem lifted clear.\n\nHer mouth turns down a hair and her chin sets with her jaw; her eyes stay level and clear.\n\nA quiet beach with the water clear and the palms leaning over the sand. A straw hat set on a low rock, along her shoulder line; the upper reach stays empty.\n\nHigh sun lies on the water in one bright band. The wet sand holds a pale mirror. The brightest edge falls on the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO05",
    title: "수르트 원작 05 · 사복 니트 · LoRA 0.5",
    category: "수르트",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the counter edge at her waist giving the lens its height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA loose crimson knit over a dark collared shirt and straight trousers. She stands at the shelf with a book held against one arm.\n\nHer mouth eases into something warmer, chin rises on a breath, eyes settle into shadow.\n\nA narrow bookshop with the shelves close and the front daylight falling in, a book left open on the counter within an arm reach. The air clears overhead.\n\nSoft daylight comes from the front glass across the counter. The book page keeps a bright edge, and the light pools on the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO06",
    title: "수르트 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens, framing from the top of her hair to both boots with the packed snow beneath them; the sled edge at her hip fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA long dark coat with a crimson scarf at the throat and boots laced high. She walks the street with the scarf up to her chin.\n\nHer mouth melts into a laugh, chin hangs just below centre, eyes settle low and firm.\n\nA city street under snow with the lamps lit and the roofs white. A sled left by the door, within an arm reach. The upper frame breathes.\n\nLamp light warms the snow in small gold pools. The ice keeps a blue edge under it. The glow settles on the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO07",
    title: "수르트 원작 07 · 여름 축제 의상 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the paving; the paving at her sandals fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA black summer robe with a crimson sash and a light pattern at the hem. She lifts one sleeve with the fan held open.\n\nHer mouth tightens near the centre and her chin hangs just below centre; her eyes keep a cool distance.\n\nA festival street with the paper lanterns strung between the posts. A paper fan dropped on the paving, at the frame edge beside her; open air sits above her.\n\nLantern light floods the street in warm gold, and the paving keeps each lantern as a soft round. The highlight rests on the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO08",
    title: "수르트 원작 08 · 화산 관측복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the ridge rock at the bottom, with the ridge rock at her boots giving the lens its height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA heat-resistant field coat in dark wool with a red cord line at the waist and elbow gloves. She stands at the rail with one hand on the gauge.\n\nHer mouth opens on a slow breath; her chin swings left of centre; her eyes stay dark and level.\n\nA ridge station above a smoking crater with the instruments set along the rail. A cracked gauge glass lying on the bench, within an arm reach; the distance reads faint.\n\nThe crater glow lights the undersides of the smoke, while the gauge metal keeps a red edge. The glow settles on the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO09",
    title: "수르트 원작 09 · 밤 산책 망토 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wall stone, the wall stone at her boots carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA dark cloak over the crimson coat with the hood back on her shoulders. She walks the parapet with one hand on the stone.\n\nHer mouth stays gravely still and her chin rests low at her neck; her eyes stay wide and calm.\n\nA wall walk at night with the lamps burning along the parapet. A loose torch set in a bracket, by her forward foot; the far depth falls away.\n\nThe lamps make a short warm line along the parapet, while the stone keeps a dull gold edge. The highlight rests on the dark horn at her hairline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO10",
    title: "수르트 원작 10 · 검술 연습복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the yard sand, the yard wall above carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA dark practice gi with the sleeves bound at the elbow and a red belt, the horns bare above her hair. She holds a practice blade level with both hands.\n\nHer mouth keeps a private curve and her chin settles into a square line; her eyes narrow with interest.\n\nA training yard with the posts standing in a row and the sand swept flat. A wooden blade leaning on a post, by her forward foot; clear air fills the upper band.\n\nLate sun rakes the yard in long bars, while the wooden blade keeps a warm line. The rim of it finds the horn above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO11",
    title: "수르트 원작 11 · 항구 여행복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the quay stone; the rope coil at her hip fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA belted travel coat in dark grey over a crimson scarf and dark trousers, a small case in one hand. She waits at the quay with the case at her side.\n\nHer mouth drops a fraction; her chin rises on a breath; her eyes settle low and firm.\n\nA quay with the ships tied along the wall and the crates stacked in rows. A coiled rope left on the quay, behind her stance; a wide margin sits above her.\n\nA pale morning light comes off the water. The wet stone carries a thin line. A bright line runs along the small horn at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO12",
    title: "수르트 원작 12 · 연회 드레스 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the inlaid floor, the mirror top above carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA black evening gown with a crimson shawl at the elbows and a thin necklace at her throat. She stands before a mirror with one glove in her hand.\n\nHer mouth draws in and holds; her chin lifts with the inhale; her eyes follow the light down.\n\nA hall with the mirrors set along the walls and the candles in tall stands. A glove left on the rail, at her leading edge. The backdrop keeps quiet.\n\nCandle stands warm the hall from the walls. The mirror doubles every flame in a long row, and the rim of it finds the dark horn above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO13",
    title: "수르트 원작 13 · 비 오는 날 코트 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the wet stone beneath them at the bottom, with the wet stone at her boots giving the lens its height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA dark rain coat with the collar turned up over the crimson scarf, boots dark with rain. She steps under the arch and shakes the rain from one sleeve.\n\nHer mouth curves at the far edge, her chin holds with a steady set, and her eyes settle into a stare.\n\nA gate passage under steady rain with the stone dark and the puddles deep. A folded oil cloak left against the wall, a pace to her right. Clear air fills the upper band.\n\nRain softens the light to a pearl grey. The standing water holds grey pieces of the arch. The light pools on the horn above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO14",
    title: "수르트 원작 14 · 사원 봉납복 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the black stone, the shrine roof above carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA plain black robe with a crimson cord at the waist and a light hood at the shoulders. She stands before the bowl with her hands folded.\n\nHer mouth sets with quiet certainty, chin eases down slightly, eyes follow the light down.\n\nA shrine of black stone at the foot of the volcano with the steps worn smooth. A small offering bowl set on the step, past her near arm. Open air sits above her.\n\nA red glow from the mountain fills the shrine. The bowl water holds a red disc. The light catches the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO15",
    title: "수르트 원작 15 · 숙소 편복 · LoRA 0.5",
    category: "수르트",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the floor board at her bare feet carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA soft grey shirt with the sleeves rolled and a crimson vest over it, dark trousers and soft slippers. She stands by the window with the curtain held back in one hand.\n\nHer mouth loosens as she breathes out and her chin sinks toward the ground; her eyes rise to meet the view.\n\nA small lodging room with the window open and the kit hung along the wall, a spare blade leaning in the corner at the frame edge beside her. The backdrop keeps quiet.\n\nA late lamp throws warm light across the room. The blade edge keeps a thin red line. The glow settles on the dark horn above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRO16",
    title: "수르트 원작 16 · 전투 후 셔츠 · LoRA 0.5",
    category: "수르트",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to a point just above her knees; the cot frame at her hip fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA worn field shirt with the sleeves rolled and the coat across the cot behind her. She works a cloth along a blade resting on her knee.\n\nHer mouth stays broad and easy, chin draws back half an inch, eyes settle into a stare.\n\nA field tent with the lantern burning and the kit laid out on the cot. A rag and an oil can on the cot edge, within an arm reach; the top edge stays calm.\n\nThe lantern pools warm light on the cot, while the oil can holds a small gold point. The rim of it finds the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SURTRB01",
    title: "수르트 전투 01 · 화염 참격 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the broken wall above giving the lens its height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA black combat coat with crimson lining and one sleeve bound, the blade low in her hand. She draws the blade up and the fire follows the cut.\n\nHer mouth holds a dry edge, her chin rises on a breath, and her eyes keep a private focus.\n\nA broken wall with the stones blackened and the sky low, a cracked blade shard in the rubble at her leading edge. Clear air fills the upper band.\n\nFire behind the wall throws a red glow over the stones; the black stone takes the red in patches. The shine gathers at the horn above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB02",
    title: "수르트 전투 02 · 용암 분출 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the hot crust, the shard at her hip carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA heat-worn battle coat with the collar high and the horns bright above her hair. She drives the blade into the crust and the lava bursts up.\n\nHer mouth parts around an unspoken word; her chin tips into the light; her eyes move away and return.\n\nA field of cooling lava with the crust breaking at the seams, a black crust shard standing on end past her near arm. The frame holds its air.\n\nThe lava throws an orange wall of light upward; the crust keeps a dull red line at every seam. The rim of it finds the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB03",
    title: "수르트 전투 03 · 불꽃 회오리 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the rim rock; the smoke column above fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA crimson battle robe with the sleeves wide and the blade raised in both hands. She turns the blade and a ring of fire spins out around her.\n\nHer mouth stays even and grave while her chin drops in thought and her eyes hold the open air.\n\nThe rim of a crater with the smoke column rising and the rock glowing, a floating ember cluster drifting near just past her knee. The top of the picture stays bare.\n\nThe crater lights the smoke from below in pulses, and the rock takes every pulse and holds it. The shine gathers at the small horn at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB04",
    title: "수르트 전투 04 · 피격 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken rock, the broken rock at her boots carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nThe coat torn at one shoulder and the scarf dark with soot, the blade still in her grip. The blast throws her back and she catches a rock to hold.\n\nHer mouth looks cut from stone and her chin tucks toward her collarbone; her eyes rest past the edge of frame.\n\nA canyon pass filled with smoke where the walls have fallen in. A fallen beam lying across the path, at her free hand; the upper frame breathes.\n\nSmoke thins the light to a flat orange, and the wet rock keeps a dull shine. A bright line runs along the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB05",
    title: "수르트 전투 05 · 방어 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the threshold stone, the gate arch above carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA sealed battle coat with the blade held across her chest and the gloves braced. She sets her feet and holds the blade as a wall.\n\nHer mouth turns up at one edge; her chin tips back a touch; her eyes stay calm and cool.\n\nA gate passage with the doors barred and the torches burning at the posts, a spent bolt lying on the threshold beyond the frame corner. The backdrop reads soft and plain.\n\nTorch light burns warm along the passage, and the iron bar keeps a red edge. The brightest edge falls on the dark horn at her hairline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB06",
    title: "수르트 전투 06 · 돌진 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dry ground; the open sky above fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA light battle coat with the sleeves bound and the blade carried low. She breaks into a run with the blade trailing fire.\n\nHer mouth thins with fatigue, chin sets with her jaw, eyes travel back to the camera.\n\nAn open plain where the dry grass runs to the horizon. A broken standard leaning in the grass, just past her knee. The upper frame breathes.\n\nA low sun throws a long gold across the plain, while the grass carries the gold in waves. The brightest edge falls on the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB07",
    title: "수르트 전투 07 · 공중 강하 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the upper air, the smoke column below carrying the lens height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA sealed drop coat in black with crimson seams and the blade clamped at her back. She drops through the smoke line with the blade already drawn.\n\nHer mouth stays soft and still, her chin swings left of centre, and her eyes stay quiet and level.\n\nHigh above a smoking crater with the wind tearing past. A torn heat shield turning in the air, behind her stance. The background lies flat.\n\nThe crater below gives one wide red light, while the heat shield takes the red and throws it back. The shine gathers at the curve of a horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SURTRB08",
    title: "수르트 전투 08 · 필살 · LoRA 0.5",
    category: "수르트",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "수르트",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, surtr, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the burning floor; the ruined roof above fixes the camera height.\n\nAn anime illustration of Surtr, a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip. A tall slim frame with narrow hips. The small dark horns above her hair are her own signature pieces on every card. She is Surtr from Arknights. Her palette stays crimson, violet and black. 1.2::a still oval face, violet eyes and small dark horns stay exactly the same::\n\nA black throne coat with crimson lining open over the robe, the blade held high in both hands. She brings the blade down and the fire runs the length of the hall.\n\nHer mouth holds a knowing curl while her chin stays proud and high and her eyes harden for a moment.\n\nA throne hall in ruins with the fire running along the floor. A broken crown lying on the steps, between her and the glow. The backdrop keeps quiet.\n\nThe floor fire lights the hall from below. The broken stone keeps a red sheen, and the shine gathers at the tip of one horn. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V109-CHISHAO02",
    title: "치샤 원작 02 · 붉은 매듭 제복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dark boards, the floor board at her boots carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA black and gold brocade uniform with a crimson lining and the red cords wrapped around both wrists. She stands with her arms folded and one cord end loose in her fingers.\n\nHer mouth keeps a patient seam, chin draws back half an inch, eyes narrow with interest.\n\nA hall of dark timber where red cords hang in long loops from the beams. A loose cord end lying on the floor, beyond the frame corner. Clear air fills the upper band.\n\nLamp light comes down through the cords in strips. The polished floor keeps a red line. The glow settles on the cord ends at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO03",
    title: "치샤 원작 03 · 금수 예복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the stone floor; the cup at her hip fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA gold-embroidered evening robe in black brocade with a high collar and red cords wound twice at her wrists. She stands before the banner with one hand at her collar.\n\nHer mouth rests easy and wide while her chin tips back a touch and her eyes hold the open air.\n\nA stone hall with gold thread banners hanging between the pillars, a gold cup left on the step just past her knee. Open air sits above her.\n\nBraziers warm the hall from the corners; the gold thread keeps a small bright point. The glow settles on the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO04",
    title: "치샤 원작 04 · 추적 여행복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the track stones, the track stones at her boots carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA close travel coat in charcoal with gold clasps over dark trousers and a red cord at each wrist. She pauses at the bend with her weight on the uphill foot.\n\nHer mouth eases into something warmer; her chin keeps its height; her eyes rest where the light lands.\n\nA mountain track cut into the slope with the valley opening below. A broken spear shaft lying at the bend, behind her stance. Clear air fills the upper band.\n\nA cool grey morning sits over the valley, and the wet stone keeps a dull line. The highlight rests on the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO05",
    title: "치샤 원작 05 · 붉은 장도 훈련복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dark boards, the rack edge at her hip carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA dark training gi with the sleeves bound at the elbow and a red sash, the cords tight at both wrists. She holds a practice blade level with both hands.\n\nHer mouth returns to a calm set, chin lifts to the glow, eyes drift down and back.\n\nA training hall with the floor boards swept and the racks along the wall, a wooden practice blade left on the rack along her shoulder line. A broad margin opens above.\n\nPaper screens soften the daylight to a warm even glow; the polished boards keep a long sheen. The light catches the red cord above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO06",
    title: "치샤 원작 06 · 시장 외출복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paving, the awning edge above carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA black high-necked top with gold buttons and a long skirt, a narrow bag at her shoulder. She stands by the crates with the parcel in one hand.\n\nHer mouth stays quiet and closed while her chin turns from the camera and her eyes turn toward the sound.\n\nA riverside market street with the awnings half drawn and the crates set along the bank, a paper parcel set on a crate lid beyond the frame corner. The distance stays pale.\n\nAfternoon sun falls through the awnings in warm stripes; the river below keeps a pale gold sheet. The light pools on the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO07",
    title: "치샤 원작 07 · 비 오는 날 장옷 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the wet stone; the wall base at her hip fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA dark rain cloak with a gold clasp at the throat over the brocade uniform, the hood back. She steps under the arch and shakes the rain from one sleeve.\n\nHer mouth opens on half an answer and her chin comes up level; her eyes settle low and firm.\n\nA gate passage under steady rain with the stone dark and the puddles deep, a folded oil cloak left against the wall, a pace to her right. The top edge stays calm.\n\nRain softens the light to a cool pearl grey. The standing water holds grey pieces of the arch. The light pools on the red cord above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO08",
    title: "치샤 원작 08 · 금실 야회복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the path gravel at the bottom, with the path gravel at her heels giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA black gown with fine gold thread at the hem and red cords wound at her wrists. She stands at the pond edge with one hand open over the water.\n\nHer mouth stays gravely still, her chin rests on her knuckles, and her eyes stay calm and cool.\n\nA walled garden with the lanterns unlit and the moon over the pond. A floating lantern set on the water, beyond the frame corner; the frame holds its air.\n\nThe moon lays a blue light over the garden and the water. The pond keeps the moon in one bright disc. The highlight rests on the cord ends at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO09",
    title: "치샤 원작 09 · 북부 사냥복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the snow at her boots fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA layered hunting coat in black with fur at the collar and gold toggles, the cords at her wrists. She moves between the trunks with her eyes on the treeline.\n\nHer mouth looks cut from stone, chin sits square to the lens, eyes narrow at the outer corners.\n\nA pine forest under snow with the trunks dark against the white. A snare line hanging slack between two trunks, at her free hand. Depth thins behind her.\n\nFlat snow light fills the forest evenly. The ice on the snare keeps a blue edge. The light pools on the red cords at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO10",
    title: "치샤 원작 10 · 여름 축제 장옷 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paving, the fan at her hip carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA light summer robe in black with a crimson sash and gold thread at the sleeve, the cords at both wrists. She lifts one sleeve with the fan held open.\n\nHer mouth warms into a smile; her chin tips into the light; her eyes stay fixed and sure.\n\nA festival street with paper lanterns hung in long rows. A paper fan dropped on the paving, between her and the glow. A broad margin opens above.\n\nLantern light floods the street in warm gold, while the paving keeps each lantern as a soft round. The light catches the red cords at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO11",
    title: "치샤 원작 11 · 대장간 조복 · LoRA 0.5",
    category: "치샤",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the forge mouth above carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA sleeveless work jacket in dark leather with the brocade shirt beneath, red cords knotted at her wrists. She turns a blade over above the quench tank.\n\nHer mouth opens on a caught note and her chin stays set and forward; her eyes stay open and still.\n\nA smithy where the forge mouth glows and the quench tank steams. A pair of tongs resting on the bench, beyond the frame corner. The far field stays open.\n\nThe forge throws an orange light over the whole room, and the quench water keeps a red ring. A bright line runs along the red cords at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO12",
    title: "치샤 원작 12 · 서고 조사복 · LoRA 0.5",
    category: "치샤",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf base at her boots carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA high-collared black coat with gold piping over a dark skirt, the cords crossing both wrists. She leans over the desk with one finger on a line of script.\n\nHer mouth rises to a challenge, her chin stays proud and high, and her eyes hold the lens steady.\n\nA tall archive room with the shelves running up into the dark. A scroll case left open on the desk, at the frame edge beside her. The distance stays pale.\n\nOne desk lamp pools warm light over the pages. The scroll case keeps a thin gold edge. The rim of it finds the red cord knot at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO13",
    title: "치샤 원작 13 · 강변 야경복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the paving; the rail at her hip fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA long black coat over a crimson dress with a gold belt, cords looped at her wrists. She walks the rail with one hand trailing above it.\n\nHer mouth stays still and sure, chin settles into a square line, eyes settle into shadow.\n\nA riverside walk with the lamps lit and the far bank dark, a small boat moored at the steps at her free hand. A still band sits overhead.\n\nThe lamps make a long gold chain down the walk, while the water holds each lamp a moment longer. The brightest edge falls on the red cords at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO14",
    title: "치샤 원작 14 · 사원 순례복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the step stone at the bottom, with the step stone at her heels giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA plain dark robe with a crimson cord belt and a light shawl at the shoulders. She stands at the bell frame with her hands pressed together.\n\nHer mouth stays firmly shut, her chin lifts off her collar, and her eyes lift to the glow.\n\nA mountain temple yard with the stone steps worn and the bell frame standing at the side, a folded prayer paper on the step, a pace to her right. The air clears overhead.\n\nA soft dawn light comes through the pines; the bell bronze keeps a dull gold. The shine gathers at the red cord knot at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO15",
    title: "치샤 원작 15 · 사절 예복 · LoRA 0.5",
    category: "치샤",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the screen line above giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA formal black robe with a gold crest at the chest and wide sleeves, her wrists wrapped in red cord. She kneels at the table with the letter squared before her.\n\nHer mouth melts into a laugh, her chin draws back half an inch, and her eyes settle into a stare.\n\nA reception room with the screens drawn and the floor laid with mats. A sealed letter set on the low table, beyond the frame corner. The top edge stays calm.\n\nScreened daylight fills the room in a soft even wash. The lacquer table keeps a long black shine, and a bright line runs along the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO16",
    title: "치샤 원작 16 · 모래 사막 여행복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dry sand, the bundle at her hip carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA light desert coat in black over a crimson scarf and loose trousers, the cords bound at her wrists. She stands on the crest with the scarf loose in the wind.\n\nHer mouth stays broad and easy; her chin comes up level; her eyes rise to meet the view.\n\nA dune field with the wind drawing lines along the crests. A wrapped bundle left at the crest, just past her knee; a still band sits overhead.\n\nThe setting sun stretches a long red light over the dunes, while the sand holds the red in every line. The brightest edge falls on the cord ends at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAO17",
    title: "치샤 원작 17 · 비단 잠행복 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from the floor, tilted upward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the roof tiles at the bottom, with the roof tile at her boots giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA close silk wrap in black tied at the waist with a crimson cord, the cords at both wrists. She crouches on the ridge with one hand flat on the tile.\n\nHer mouth stays even and grave, chin eases down slightly, eyes move away and return.\n\nA run of tiled roofs under a dark sky with the street lamps far below. A loose tile lying on the ridge, between her and the glow. The depth behind her softens.\n\nStreet light rises from far below in a dim gold; the wet tiles keep a thin cool line. The rim of it finds the red cords at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-CHISHAB01",
    title: "치샤 전투 01 · 붉은 매듭 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dust floor at the bottom, with the coiled cord at her boots giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nThe brocade uniform with the sleeves bound and the red cords bright at both wrists. She snaps one wrist and a cord lashes out across the hall.\n\nHer mouth turns down a hair and her chin rests on her knuckles; her eyes hold the foreground.\n\nA dark hall where red cords hang down and coil across the floor. A snapped cord end lying in the dust, past her near arm; a still band sits overhead.\n\nA single lantern throws red across the cords. The floor dust carries a dull red line. The highlight rests on the red cords at both wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB02",
    title: "치샤 전투 02 · 장도 발도 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the rubble; the rubble at her boots fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA close combat coat in black with the crimson lining showing, the blade drawn low. She draws the long blade in one motion and steps through the gap.\n\nHer mouth holds a dry edge, her chin eases down slightly, and her eyes stay quiet and level.\n\nA broken wall with the stones fallen outward and the field open beyond. A cracked shield lying in the rubble, behind her stance; the backdrop keeps quiet.\n\nCold daylight lies over the field and the wall stays dark. The cracked shield keeps a thin line, and the light pools on the red cord knot at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB03",
    title: "치샤 전투 03 · 매듭 속박 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the platform stone at the bottom, with the platform stone at her boots giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nThe black brocade robe open at the front with the cords wrapped to the elbow. She spreads both hands and cords run out across the platform.\n\nHer mouth stays shut through her breath, her chin angles to her shoulder, and her eyes keep a slow watch.\n\nA raised platform with the stone stained dark at the centre. A loose ritual cord on the platform edge, past her near arm. The backdrop keeps quiet.\n\nA red glow climbs from the platform seams, and the stone takes the red in long lines. The rim of it finds the cord ends at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB04",
    title: "치샤 전투 04 · 피격 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the stone floor at her boots carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nThe coat torn across one shoulder with the cords loose and the collar dark with dust. The blast throws her back and she catches the wall to stay upright.\n\nHer mouth rests in a firm line while her chin presses into her fingertips and her eyes hold the far corner.\n\nA stone corridor with the roof open and the beams fallen in. A fallen beam lying across the floor, just past her knee; the distance reads faint.\n\nGrey light comes down through the broken roof in one shaft; the wet stone keeps a pale sheen. The brightest edge falls on the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB05",
    title: "치샤 전투 05 · 방어 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the threshold stone at the bottom, with the bar at her hip giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA dark guard coat with the gold clasps set and the cords braced at both wrists. She sets her back to the gate and holds a cord wall across the passage.\n\nHer mouth settles into a frown while her chin sets with her jaw and her eyes flick aside and back.\n\nA gate passage with the doors half closed and the bar set across. A spent arrow lying on the threshold, beyond the frame corner. The overhead band stays quiet.\n\nTorch light burns warm along the passage, and the iron bar keeps a red edge. The shine gathers at the red cord above her hand. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB06",
    title: "치샤 전투 06 · 돌진 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the dry ground; the standard at her hip fixes the camera height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA light fighting robe with the sleeves bound and the crimson sash streaming. She breaks into a run with the blade held back.\n\nHer mouth curves at the far edge, chin sinks toward the ground, eyes settle into a stare.\n\nAn open plain where the dry grass runs to the horizon. A broken standard leaning in the grass, by her forward foot; the top of the frame stays open.\n\nA low sun throws a long gold across the plain. The grass carries the gold in waves. The light catches the red cords at her wrists. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB07",
    title: "치샤 전투 07 · 야간 습격 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stone at the bottom, with the courtyard stone at her boots giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA dark hooded wrap over the brocade with the cords wrapped at both wrists. She comes round the brazier with the cord already uncoiling.\n\nHer mouth settles into a grave set, chin turns to the far side, eyes rest where the light lands.\n\nA temple courtyard at night with the braziers burning low, a dropped torch smoking on the stone between her and the glow. The frame keeps its headroom.\n\nThe braziers throw red light across the courtyard; the wet stone holds the red in pieces. The light catches the cord ends at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-CHISHAB08",
    title: "치샤 전투 08 · 필살 · LoRA 0.5",
    category: "치샤",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "치샤",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the floor stone at the bottom, with the cord ceiling above giving the lens its height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nA white and crimson ceremonial robe with the sleeves wide, the cords burning at both wrists. She raises both arms and every cord in the hall answers.\n\nHer mouth holds a level calm and her chin lifts off her collar; her eyes carry a quiet weight.\n\nA tall shrine hall where the cords run from floor to ceiling. A broken ritual ring lying on the floor, between her and the glow; the corners stay calm.\n\nEvery cord takes the red glow and gives it back; the floor holds a wide red disc. The shine gathers at the red cord at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERO02",
    title: "파수인 원작 02 · 파수인 예복 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the pale floor, the floor ring at her heels carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA long bone-white ceremonial robe with pale blue lining and a silver circlet at her brow, the blue butterflies circling her shoulders. She stands at the rail with one hand turned up above the astrolabe.\n\nHer mouth stays quiet and closed; her chin lifts off her collar; her eyes turn aside and come back.\n\nA high tower room with the walls open to a pale sky and the instruments set along the rail. A brass astrolabe resting on the rail, within an arm reach. The top of the picture stays bare.\n\nA cool sky light fills the room evenly. The brass astrolabe keeps one gold point. The brightest edge falls on the blue wing at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO03",
    title: "파수인 원작 03 · 데이터 바다 망토 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the still water; the shard at her hip fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white and ice-blue mantle over a long dress with silver thread at the hem, the butterflies circling her shoulders. She walks the still water with the mantle trailing.\n\nHer mouth holds a level calm, her chin rises on a breath, and her eyes hold a stubborn line.\n\nA shore where the water stands still and the light breaks into pale threads. A drifting shard of pale glass, behind her stance. The distance stays pale.\n\nThe water glows from below and lights her face, and the surface keeps a slow moving pattern. The light pools on the blue butterfly at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO04",
    title: "파수인 원작 04 · 관측실 제복 · LoRA 0.5",
    category: "파수인",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 24mm lens, framing from the crown of her head to the middle of her thigh; the table edge at her hip fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA fitted white uniform with ice-blue trim and narrow silver buttons, the butterflies drifting at her shoulders. She stands at the table with one finger on the chart.\n\nHer mouth holds a stubborn line and her chin drops in thought; her eyes stay dark and level.\n\nA shore station with the windows open to the sea and the charts laid on the table. A rolled chart fallen by the table leg, within an arm reach; the top edge stays calm.\n\nSea light comes through the windows in a cool wash. The table glass keeps a pale copy of the sea. The rim of it finds the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO05",
    title: "파수인 원작 05 · 달빛 드레스 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wet sand; the wet sand at her feet fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA pale blue evening gown with a trailing hem and a moonstone clasp at the throat, the butterflies alight at her shoulders. She waits at the waterline with her hands folded.\n\nHer mouth presses flat and level, her chin draws back half an inch, and her eyes follow the light down.\n\nA quiet shore under a high moon with the water going silver. A pale shell lying on the wet sand, a pace to her right. The distance reads faint.\n\nThe moon lays a wide even light over the water. The wet sand keeps a silver sheet, and the light pools on a blue butterfly beside her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO06",
    title: "파수인 원작 06 · 해변의 휴양복 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet rock at the bottom, with the bay line above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nAn ice-blue one-piece swimsuit with a sheer wrap loose at her elbows, the butterflies resting at her shoulder. She stands at the water edge with the wrap held at one arm.\n\nHer mouth settles into a grave set, her chin rests low at her neck, and her eyes lift to the glow.\n\nA sheltered bay with the water clear and the rocks pale along the edge. A folded parasol set on the rocks, at her leading edge; the air clears overhead.\n\nHigh sun passes through the shallow water in moving bars. The clear water shows the sand below, and the light catches the butterfly above her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO07",
    title: "파수인 원작 07 · 기록관 정장 · LoRA 0.5",
    category: "파수인",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA narrow white suit jacket over a high-collared blouse and a long skirt, the silver circlet on her brow. She rests one hand on the ledger with the page half turned.\n\nHer mouth narrows into a seam and her chin draws back half an inch; her eyes rest past her shoulder.\n\nA quiet archive with the records bound in pale covers along the shelves, an open ledger resting on the stand within an arm reach. Clear air fills the upper band.\n\nSoft lamp light pools on the ledger. The pale covers keep a warm edge. A bright line runs along the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO08",
    title: "파수인 원작 08 · 꽃밭 원피스 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the soft grass; the meadow line above fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA pale linen dress with ice-blue ribbon at the waist and a light shawl at the elbows. She stands in the flowers with the basket against one hip.\n\nHer mouth stays even and grave and her chin stays set and forward; her eyes flick aside and back.\n\nA meadow above the shore with the small white flowers moving in the wind, a shallow woven basket set in the grass behind her stance. A broad margin opens above.\n\nLate daylight floods the meadow and the flowers go white, while the sky hangs pale and open behind her. The rim of it finds the blue wing at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO09",
    title: "파수인 원작 09 · 별의 바다 코트 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark water at the bottom, with the star field above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA long dark coat cut in white silk at the front over a pale dress, the butterflies bright at her shoulders. She walks the shallows with the coat lifting behind her.\n\nHer mouth stays broad and easy and her chin tips into the light; her eyes keep a private focus.\n\nA dark shore where the water reflects a field of stars. A pale stone standing in the shallows, within an arm reach; a still band sits overhead.\n\nStar light lies over the water in a wide cold sheet, and the surface holds every star apart. The light catches the blue wing at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO10",
    title: "파수인 원작 10 · 겨울 항구 코트 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the frozen quay at the bottom, with the lamp above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA long pale coat with a high fur collar over a white dress, gloves drawn to the wrist. She stands at the quay edge with the coat held closed.\n\nHer mouth stays firmly shut; her chin angles off the vertical; her eyes hold a steady watch.\n\nA small harbour with the boats iced in and the lamps already lit, a frozen rope coiled on the quay just past her knee. The backdrop falls off plain.\n\nLamp light warms the ice in small gold pools, and the ice keeps a blue edge under it. The light pools on the butterfly above her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO11",
    title: "파수인 원작 11 · 여름 리조트 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the terrace tile at the bottom, with the sea line above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white linen jumpsuit with a blue sash at the waist and a wide hat held at her side. She stands at the rail with the hat brim against her hip.\n\nHer mouth draws in and holds, chin eases down slightly, eyes fix on the far distance.\n\nA resort terrace above the water with the white rails running along the edge, a tall glass set on the rail past her near arm. The frame keeps its headroom.\n\nBright sea light bounces up from below. The wet tile keeps a pale sheen, and the brightest edge falls on the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO12",
    title: "파수인 원작 12 · 연회 드레스 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the pale floor at the bottom, with the tall window above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA blue and silver gown with a fitted bodice and a short train, the butterflies moving around her. She stands between the windows with one hand at the sill.\n\nHer mouth looks cut from stone, chin turns from the camera, eyes rise to meet the view.\n\nA high hall with the tall windows open and the floor laid in pale stone. A silver cup standing on the sill, at the frame edge beside her; depth thins behind her.\n\nDaylight falls from the tall glass in three long columns. The pale floor carries each column a little further, and the highlight rests on the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO13",
    title: "파수인 원작 13 · 사원 순례복 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the step stone; the shrine roof above fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA plain white pilgrim robe with a pale blue cord belt and a light hood at the shoulders. She stands before the bowl with her hands together.\n\nHer mouth opens on a caught note, chin drops in thought, eyes stay open and grey.\n\nA cliff shrine with the stone worn smooth and the sea far below. A small offering bowl set on the step, behind her stance; the backdrop keeps its distance.\n\nA soft dawn light comes in from the sea side, while the bowl water holds a still pale disc. The glow settles on the blue butterflies at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO14",
    title: "파수인 원작 14 · 훈련복 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rubber mat, the wall panel above carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA close white training suit with blue seams and the circlet set on her brow, the butterflies still. She moves through a slow form with the staff level.\n\nHer mouth stays gravely still and her chin angles to her shoulder; her eyes lift to the glow.\n\nA bare practice room with the mats down and the pale walls clear. A light practice staff leaning at the wall, at the frame edge beside her; the corners stay calm.\n\nEven white light comes from the ceiling strips; the mat keeps a faint sheen. The shine gathers at the butterfly above her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO15",
    title: "파수인 원작 15 · 비의 망토 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet road, the wet road at her boots carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA pale rain cloak with a high collar over a blue dress, the hood back on her shoulders. She walks the shore road with one hand in the cloak.\n\nHer mouth holds a knowing curl, chin sets with her jaw, eyes stay quiet and level.\n\nA shore road under fine rain with the sea grey beyond, a folded cloak hung on a rail post just past her knee. The distance reads faint.\n\nFine rain turns the light into a soft grey, while the standing water holds the sky in grey discs. The shine gathers at the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO16",
    title: "파수인 원작 16 · 독서실 블라우스 · LoRA 0.5",
    category: "파수인",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the seat edge at her waist carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA cream blouse with a blue ribbon at the collar and a long pale skirt. She sits on the window seat with the book against her knee.\n\nHer mouth eases into something warmer and her chin sets with her jaw; her eyes hold a steady watch.\n\nA round library room with the shelves following the curve of the wall, a book left open on the window seat behind her stance. The far field stays open.\n\nA cool daylight falls from the tall glass across the seat; the book page keeps a bright edge. A bright line runs along the blue wing at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERO17",
    title: "파수인 원작 17 · 정비 정장 · LoRA 0.5",
    category: "파수인",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the lens at her hip giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA narrow white work suit with blue seams and the sleeves turned back, the butterflies resting at her shoulder. She holds the lens up to the bench light.\n\nHer mouth drops a fraction, chin stays set and forward, eyes rest past her shoulder.\n\nA workshop of pale metal where the instruments lie open on the benches, a small lens resting on the bench cloth, a pace to her right. The background lies flat.\n\nBench lamps pool white light on the cloth. The lens keeps one bright point, and a bright line runs along a blue butterfly beside her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V109-SHOREKEEPERB01",
    title: "파수인 전투 01 · 나비 소환 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the still water; the bending air above fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white barrier robe with blue lining and the butterflies gathering at her shoulders. She lifts one hand and a cloud of blue butterflies breaks from the wave.\n\nHer mouth parts around an unspoken word, her chin angles to her shoulder, and her eyes hold a steady watch.\n\nA shore where the wave stands still and the air bends. A pale scale drifting on the still water, at the frame edge beside her. The distance stays pale.\n\nThe standing wave glows from within, while the surface keeps a slow bright ring. The glow settles on the pale wing at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB02",
    title: "파수인 전투 02 · 파동 참격 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wet stone; the wet block at her boots fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA close white combat dress with blue seams and the sleeves bound at the wrist. She draws a line of pale light through the air with one hand.\n\nHer mouth curves very slightly, chin drops in thought, eyes harden for a moment.\n\nA broken breakwater with the blocks tumbled and the swell running through. A cracked stone block lying on its side, along her shoulder line. The upper frame breathes.\n\nGrey light lies flat on the wet blocks. The wet stone keeps a pale line. The shine gathers at the blue butterflies at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB03",
    title: "파수인 전투 03 · 데이터의 바다 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cliff rock at the bottom, with the light threads above giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white mantle over the barrier robe with the butterflies scattered wide around her. She opens both arms and the sea rises in pale threads around the cliff.\n\nHer mouth loosens as she breathes out and her chin lifts with the inhale; her eyes narrow at the outer corners.\n\nA cliff where the pale sea runs out into threads of light. A floating pale fragment turning slowly, by her forward foot. The backdrop keeps its distance.\n\nThe sea below gives a wide pale glow upward; the rock face takes it in a cold wash. The shine gathers at the blue butterfly at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB04",
    title: "파수인 전투 04 · 피격 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken deck at the bottom, with the broken deck at her boots giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nThe white robe torn at one shoulder and the circlet set crooked, the butterflies scattered. A shock throws her back and she catches the rail post.\n\nHer mouth returns to a calm set; her chin rises on a breath; her eyes keep a private focus.\n\nA fallen observation deck with the rail twisted and the sea open beyond, a bent rail section lying on the deck behind her stance. A wide margin sits above her.\n\nEmergency light burns pale blue along the deck edge, while the wet deck carries it in a long band. The brightest edge falls on the blue butterflies at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB05",
    title: "파수인 전투 05 · 방어막 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the sea wall, the wall top at her feet carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white barrier coat with blue seams set forward and both palms turned out. She sets a pale wall of light across the gap and holds it.\n\nHer mouth stays still and sure, chin draws back half an inch, eyes lower under the lashes.\n\nA pale sea wall with the swell breaking over the far end. A loose stone knocked from the wall top, at her feet. A wide margin sits above her.\n\nThe late light sits low on the water behind her; the wet wall takes one long pale line. The glow settles on the butterfly above her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB06",
    title: "파수인 전투 06 · 공중 부양 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the upper air; the open air at her feet fixes the camera height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA long white robe with the sleeves open and the butterflies spread like wings. She rises through the air with both arms open and the robes lifting.\n\nHer mouth melts into a laugh; her chin falls with her shoulders; her eyes travel back to the camera.\n\nOpen air above the shore with the coast lying far below. A torn page turning in the wind, between her and the glow; the distance stays pale.\n\nThe sun above the cloud line gives one wide white light. The cloud tops take the light and hold it. A bright line runs along the blue butterflies at her shoulders. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB07",
    title: "파수인 전투 07 · 치유의 빛 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the flat water at the bottom, with the flat water at her feet giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA pale blue robe with silver thread and the circlet bright, the butterflies circling slowly. She holds both hands over the water and the light gathers there.\n\nHer mouth holds a dry edge while her chin presses into her fingertips and her eyes keep a cool distance.\n\nA calm bay where the water lies flat and pale. A white flower floating on the surface, a pace to her right; the backdrop keeps quiet.\n\nSoft light gathers over the water in a wide even wash. The surface holds a wide white disc, and the highlight rests on a blue butterfly beside her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V109-SHOREKEEPERB08",
    title: "파수인 전투 08 · 필살 · LoRA 0.5",
    category: "파수인",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "파수인",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark water at the bottom, with the dark water at her feet giving the lens its height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nA white and blue ceremonial robe with the wide sleeves open, the butterflies burning bright. She raises the key and the whole sea answers in one wave of light.\n\nHer mouth turns up at one edge and her chin turns a degree to her left; her eyes lower under the lashes.\n\nThe line where the dark sea meets a field of stars. A pale key turning in the open air, a pace to her right. The corners stay calm.\n\nThe stars and the sea give one cold even light, and the water carries every star a moment longer. The brightest edge falls on the blue butterfly at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
