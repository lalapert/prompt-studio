// 카라 애니메(v108) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v108.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 3차 로드맵(잔여 57명) 1배치 — 캐릭터 6명 × 24장 = 144장.
// 인기·수요 상위 성인 A형 6명(감우·클로린드·히메코·반디·이블린·라피).
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 6에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V108_WORKS = [
  {
    title: "니케",
    anime: [
  {
    id: "KA-V108-RAPIO04",
    title: "라피 원작 04 · 니케 제복 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both boots with the steel deck beneath them; the crate top at her hip fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA fitted grey and black uniform with a short jacket and the strap across her chest, boots laced high. She stands by the crate with the slate held at her side.\n\nHer mouth curves at the far corner while her chin settles low against her neck and her eyes settle near the ground.\n\nA hangar of grey steel with the transport bay open and the crates stacked along the wall. A maintenance slate left on a crate, across her shoulder line. The overhead band stays quiet.\n\nBay lights run the deck in a hard white line, with the deck keeps a cold reflection of it; the light catches the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO05",
    title: "라피 원작 05 · 홍후드 코트 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ash road, the broken roofs above carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA long red hooded coat worn open over dark tactical gear, the hood down and the strap tight. She walks the ash street with one hand at her belt.\n\nHer mouth stays gravely composed while her chin angles off the vertical and her eyes ease into calm.\n\nA ruined street with the fronts collapsed and the ash drifting between the walls. A bent traffic sign standing in the ash, just past her knee. The distance stays pale.\n\nA low sun through the dust turns the whole street amber, and the sign metal keeps a dull shine. The light pools on the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO06",
    title: "라피 원작 06 · 원피스 수영복 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the wet sand; the horizon above fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark one-piece swimsuit with a short pareo tied at the waist and the strap over one shoulder. She stands at the waterline with the pareo loose in the wind.\n\nHer mouth eases into a small smile and her chin tucks toward her chest; her eyes keep their own counsel.\n\nA quiet beach with the water flat and the umbrellas folded along the sand. A folded towel set on a low rock, beyond the frame corner; a broad margin opens above.\n\nHigh sun lies across the water in one wide band, while the wet sand mirrors it in a long sheet. The glow settles on the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO07",
    title: "라피 원작 07 · 사복 재킷 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the pavement; the kerb at her sneakers fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark bomber jacket over a grey top and slim trousers, canvas sneakers. She leans on the kerb with the bag held by the handle.\n\nHer mouth eases back to neutral, her chin keeps a quiet angle, and her eyes lower beneath the lashes.\n\nA city street in the evening with the shop lights on and the traffic stopped at the corner. A takeaway bag set on the kerb, beyond the frame corner; the background lies flat.\n\nShop light spills warm across the pavement, with the wet kerb keeps a thin gold line; the light catches the black strap across her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO08",
    title: "라피 원작 08 · 겨울 코트 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 50mm lens, framing from the top of her hair to both boots with the packed snow beneath them; the can top at her hip fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA long parka with a fur lined hood over the uniform and thick gloves, boots wrapped for the cold. She stands by the door with the hood back.\n\nHer mouth holds an amused tilt, chin turns from the frame, eyes narrow at the corners.\n\nA snow covered base with the antenna masts white and the door lamps burning, a frozen fuel can standing by the door a step to her right. A wide margin sits above her.\n\nDoor lamps warm the snow in two gold pools, with the ice on the step keeps a blue edge; the rim of it finds the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO09",
    title: "라피 원작 09 · 훈련복 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed gravel at the bottom, with the marker at her hip giving the lens its height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA grey training top with the sleeves pushed up and fitted trousers, a light vest and running shoes. She walks the gravel with her hands loose and her eyes ahead.\n\nHer mouth turns down at the very edge, chin rests against her hand, eyes hold a dry amusement.\n\nAn outdoor training ground with the obstacles laid out and the target frames in rows, a stoppage marker lying on the gravel between her and the glow. The top of the picture stays bare.\n\nMorning light comes across the ground in a low even wash. The metal frames keep a pale edge. The rim of it finds the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO10",
    title: "라피 원작 10 · 흰 셔츠 반바지 · LoRA 0.5",
    category: "라피",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the locker top at her waist giving the lens its height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA loose white shirt with the sleeves rolled and shorts at the thigh, the strap set at an angle. She sits on the bunk edge with the helmet in her hands.\n\nHer mouth draws taut for a breath; her chin lifts toward the light; her eyes hold the lens level.\n\nA small dormitory room with a bunk and a locker and the window open to the yard, a helmet left on the locker top at her leading side. The upper frame stays clear.\n\nGrey morning light comes through the window in a soft square, and the locker metal keeps a faint sheen. The highlight rests on the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO11",
    title: "라피 원작 11 · 검은 드레스 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the inlaid floor, the lamp top above carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA black evening dress with a high neck and a short cape, the strap worked into the neckline. She stands at the rail with both hands folded.\n\nHer mouth opens and closes once, her chin draws back by an inch, and her eyes hold the lens level.\n\nA hall with the tables laid and the tall lamps burning along the wall, a glass set down on the rail just past her knee. The corners stay calm.\n\nLamp light warms the hall in a soft gold glow. The inlay carries a long amber line. The shine gathers at the buckle at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO12",
    title: "라피 원작 12 · 정비 작업복 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the concrete floor, the bench leg at her knee carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark overall tied at the waist over a fitted shirt and heavy gloves tucked into the belt. She leans over the bench with a wrench in one hand.\n\nHer mouth stays firmly closed; her chin lifts clear of her collar; her eyes hold a stubborn line.\n\nA workshop with the parts laid out on benches and the lamps glowing overhead. An open toolbox set on the bench, by her front foot. The corners stay calm.\n\nBench lamps throw a hard white light on the parts, with the steel keeps a sharp bright edge; a bright line runs along the webbing at her ribs. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO13",
    title: "라피 원작 13 · 비 오는 날 판초 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the wet road beneath them at the bottom, with the wet road at her boots giving the lens its height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark rain poncho over the gear with the hood up and boots dark with water. She walks the road with the poncho heavy at her shoulders.\n\nHer mouth holds a dry humour and her chin draws back by an inch; her eyes drift down and back.\n\nA bog road under steady rain with the reeds standing in the water. A fallen marker post lying in the reeds, within a hand reach. A still band sits overhead.\n\nRain flattens the light and the water goes grey, and the puddles hold the grey in a long line. A bright line runs along the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO14",
    title: "라피 원작 14 · 축제 원피스 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed earth, the bench edge at her hip carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark red sundress with a thin sash and a short cardigan at the elbows, flat sandals. She stands by the bench with the cardigan loose.\n\nHer mouth holds a small knowing curl, her chin lifts clear of her collar, and her eyes stay calm and grey.\n\nA yard with the strings of lights and the long tables set out for the evening, a paper cup left on a bench within a hand reach. The upper frame stays clear.\n\nThe strings of lights make a warm ceiling over the yard, while the paper cup keeps a small glow. The light pools on the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO15",
    title: "라피 원작 15 · 스포츠 재킷 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dry path; the path at her sneakers fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark sports jacket with white stripes at the shoulder and shorts, running shoes. She stops on the path with her hands on her hips.\n\nHer mouth thins with weariness, chin comes up even, eyes stay fixed and sure.\n\nA city park with the trees in leaf and the path running round the pond, a water bottle set down on the path at her leading side. Clean air fills the upper band.\n\nLate afternoon light comes through the leaves in patches, and the pond holds the sky in one pale sheet. The glow settles on the webbing at her ribs. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO16",
    title: "라피 원작 16 · 밤 순찰복 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 35mm lens; the frame opens on the crown of her head and closes at both boots with the wet road beneath them, the fence rail at her hip carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark patrol jacket with a high collar and the strap sitting square, trousers tucked into boots. She walks the fence line with one hand on the rail.\n\nHer mouth drops open a fraction; her chin angles toward her shoulder; her eyes hold the open air.\n\nA perimeter road at night with the fence running out and the floodlights low. A torn sign hanging from the fence, at her leading side; the top edge stays calm.\n\nThe floodlights throw a cold white band along the fence, and the wet road carries it in a long line. The shine gathers at the black strap across her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO17",
    title: "라피 원작 17 · 여름 니트 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the paving stone; the paving at her sandals fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA light knit top with a short sleeve and a long pale skirt, flat sandals. She walks the promenade with the hat in one hand.\n\nHer mouth presses flat and still and her chin sits level with the lens; her eyes slide toward the light.\n\nA promenade above the beach with the railing and the sea beyond. A straw hat left on the rail, across her shoulder line; depth thins behind her.\n\nThe late sun lies on the water in a wide gold band. The wet rail keeps a thin bright line. The highlight rests on the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO18",
    title: "라피 원작 18 · 사령부 예복 · LoRA 0.5",
    category: "라피",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 35mm lens, framing from the crown of her head to a point just above her knees; the screen frame above fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA fitted grey dress uniform with medals at the chest and a belt at the waist, low boots. She stands at the table with the sealed order in one hand.\n\nHer mouth curves by slow degrees, chin lifts on the inhale, eyes follow the light down.\n\nA command hall with the screens dark and the long table set with papers. A sealed order lying on the table, at the near frame edge. The backdrop reads soft and plain.\n\nThe ceiling panels run a cold even light down the hall, with the polished floor holds a long white line; a bright line runs along the buckle on her chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIO19",
    title: "라피 원작 19 · 산책 코트 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to both boots with the wet paving beneath them; the far bank line above fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark grey walk coat with the collar down and a simple scarf, trousers and low boots. She walks the path with both hands in her pockets.\n\nHer mouth looks carved and calm and her chin settles into a square line; her eyes hold a steady watch.\n\nA riverside path with the reeds high and the water slow beyond, a fishing float snagged on the rail between her and the glow. Headroom stays wide.\n\nEvening light goes soft and the water takes the grey, and the river holds a pale band of sky. The brightest edge falls on the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-RAPIB01",
    title: "라피 전투 01 · 소총 사격 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the broken road; the rubble at her boots fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nThe grey uniform with the jacket off and the strap crossed at her chest, the rifle up at her shoulder. She fires from the shoulder and the shot rolls down the street.\n\nHer mouth opens on a quiet word while her chin stays lifted and proud and her eyes move off and return.\n\nA street of collapsed fronts with the rubble pushing into the road, a bent sign lying flat in the rubble at her free hand. The far field stays open.\n\nDust turns the low sun into one flat amber sheet, while the sign metal keeps a dull point. The highlight rests on the webbing at her ribs. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB02",
    title: "라피 전투 02 · 엄호 사격 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel girder, the far span above carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark combat vest over the uniform and the gloves tight, the rifle braced on the girder. She lays down a line of fire along the far span.\n\nHer mouth sets with quiet resolve, her chin swings right of centre, and her eyes narrow at the corners.\n\nA bridge with the span broken and the girders open to the water below, a snapped cable hanging from the girder across her shoulder line. The upper reach stays empty.\n\nGrey light comes off the water in a moving sheet, while the steel takes it in a cold line. The glow settles on the clasp of the chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB03",
    title: "라피 전투 03 · 근접 격투 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet brick; the fire escape above fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nThe uniform sleeves rolled and the strap square at her chest, a short blade in her right hand. She steps in and turns the strike aside with her forearm.\n\nHer mouth tightens at the centre; her chin tips back a degree; her eyes keep a slow watch.\n\nA narrow alley with the walls close and the debris piled at the end. A fallen pipe lying across the ground, between her and the glow; a broad margin opens above.\n\nOne lamp at the alley mouth throws a yellow square. The wet brick holds a thin gold line. The rim of it finds the buckle on her chest strap. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB04",
    title: "라피 전투 04 · 피격 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken asphalt at the bottom, with the broken road at her boots giving the lens its height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nThe uniform torn at the flank and the strap pulled loose, the rifle still in her hands. The blast throws her back and she rolls up onto one knee.\n\nHer mouth softens as she exhales; her chin comes up even; her eyes keep a slow watch.\n\nA street with the smoke lying low and the shop fronts blackened. A fallen beam blocking the road, by her front foot; a wide margin sits above her.\n\nFires behind the smoke give a low orange glow, while the wet road carries red points of it. The brightest edge falls on the buckle at her collarbone. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB05",
    title: "라피 전투 05 · 방어 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, an 85mm lens, framing from the top of her hair to both shoes and a strip of the cleared ground; the wall foot at her boots fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA heavy vest over the uniform with the plates set forward, the rifle held across. She sets her shoulder behind the plate and holds the line.\n\nHer mouth stays closed under her breath, chin turns a touch to the left, eyes hold a stubborn line.\n\nA concrete wall with the panels scored and the ground cleared before it. A spent canister lying at the wall foot, at her leading side. The background lies flat.\n\nThe floodlights throw a hard white line along the wall. The scored concrete keeps a pale edge. The glow settles on the black strap across her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB06",
    title: "라피 전투 06 · 폐허 잠입 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet concrete; the pipe roof above fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA dark infiltration suit with the strap tight and a compact rifle slung low. She moves along the wall with the rifle kept close.\n\nHer mouth narrows into a line and her chin lifts on the inhale; her eyes settle into a stare.\n\nA service tunnel with the pipes running along the roof and the lamps broken, a loose grate leaning on the wall behind her stance. The top edge stays calm.\n\nOne working lamp throws a small circle far down the tunnel, while the wet floor carries it in a thin line. The rim of it finds the webbing at her ribs. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB07",
    title: "라피 전투 07 · 기동 돌격 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both boots with the cracked earth beneath them; the cracked earth at her boots fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA light combat rig over the uniform and the boots laced high, the rifle carried across the body. She breaks into a run and the dust comes up behind her.\n\nHer mouth settles into a frown, chin turns to the near side, eyes hold a steady watch.\n\nAn open plain of cracked earth under a dust filled sky. A cracked slab standing on end, behind her stance; the far field stays open.\n\nThe dust thins the light to one even gold. The flat rock takes it and holds it. A bright line runs along the strap plate at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-RAPIB08",
    title: "라피 전투 08 · 필살 · LoRA 0.5",
    category: "라피",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "라피",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the deck plate, the dawn sky above carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nA grey combat coat over the uniform with the strap bright at her chest, the rifle raised. She takes the shot as the light breaks over the field.\n\nHer mouth parts around a slow breath and her chin rests against her hand; her eyes hold a dry amusement.\n\nA forward base at first light with the masts standing and the field beyond empty. A spent casing lying on the deck, beyond the frame corner; the backdrop reads soft and plain.\n\nFirst light comes over the field in one wide gold band. The deck takes the band in a long shine, and a bright line runs along the black strap across her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V108-EVELYNO01",
    title: "이블린 원작 01 · 검은 턱시도 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dark carpet, the piano edge at her hip carrying the lens height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black tuxedo cut close at the waist over a white shirt and a red ribbon tied at the throat. She stands by the piano with one hand resting on the lid.\n\nHer mouth lifts with a challenge, chin stays firm and forward, eyes rest on the near edge.\n\nA dark lounge with the tables set back and a low stage under one warm lamp. A silver tray left on the piano, at the near frame edge; open air sits above her.\n\nThe stage lamp pools warm light on the piano and the room stays dim, while the piano lid keeps a long gold streak. The light pools on the red bow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO02",
    title: "이블린 원작 02 · 붉은 이브닝 드레스 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the inlaid floor; the rail at her waist fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA deep crimson gown with a fitted bodice and a short train, the red ribbon bright at her throat. She stands at the open glass with one hand on the frame.\n\nHer mouth stays gentle and shut while her chin settles into a square line and her eyes stay fixed and sure.\n\nA ballroom with the chandeliers lit and the tall glass open to the city night. A champagne glass set on the rail, beyond the frame corner; the backdrop falls away plain.\n\nChandelier light falls in warm scattered points. The inlay keeps a long amber line. The brightest edge falls on the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO03",
    title: "이블린 원작 03 · 바텐더 조끼 · LoRA 0.5",
    category: "이블린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to the middle of her thigh; the counter edge at her waist fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black waistcoat over a white shirt with the sleeves rolled and a slim black tie, the ribbon at her collar. She stands behind the counter with the shaker in one hand.\n\nHer mouth parts around a slow breath while her chin tilts into the light and her eyes narrow with interest.\n\nA narrow bar with the bottles lit from behind and the stools pushed in. A shaker left open on the counter, at her free hand. The far depth falls off.\n\nBacklit bottles throw amber and green across the counter. The counter top holds a wet gold shine. The glow settles on the ribbon ends at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO04",
    title: "이블린 원작 04 · 경호 제복 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the dark marble; the lobby glass above fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA fitted black security uniform with silver at the shoulders and gloves, the ribbon tucked at the collar. She stands by the desk with her hands folded in front.\n\nHer mouth draws taut for a breath, her chin tips back a degree, and her eyes rest unblinking.\n\nA hotel lobby of dark marble with the desk lit and the doors turning. A brass key left on the desk, past her near shoulder; depth thins behind her.\n\nWarm lamps light the desk and the marble takes a deep sheen, while the brass key keeps a bright point. A bright line runs along the red knot at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO05",
    title: "이블린 원작 05 · 흰 셔츠 수트 · LoRA 0.5",
    category: "이블린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the tile at her heels carrying the lens height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA white shirt buttoned high under a black suit with a narrow tie, low heels. She pauses in the corridor with the folder in one hand.\n\nHer mouth stays closed under her breath, her chin lifts on the inhale, and her eyes hold the foreground.\n\nA plain office corridor with the doors numbered and the lights in a row. A dropped folder lying open on the floor, between her and the glow. The backdrop keeps quiet.\n\nOverhead strips run the corridor in an even white light. The polished tile keeps a faint line, and the rim of it finds the red knot at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO06",
    title: "이블린 원작 06 · 무대 드레스 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the stand base at her hip carrying the lens height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black stage dress with a high slit and a short cape, the ribbon red against the black. She stands in the light with one hand on the stand.\n\nHer mouth stays gravely composed, her chin settles low against her neck, and her eyes rest past the shoulder.\n\nAn open air stage with the lights rigged and the seats empty in rows, a microphone stand left at the edge a step to her right. A wide margin sits above her.\n\nThe rig throws one hard white column onto the boards. The microphone stand keeps a thin silver line. The glow settles on the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO07",
    title: "이블린 원작 07 · 밤거리 코트 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 35mm lens, framing from the crown of her head to both boots with the wet paving beneath them; the wet paving at her boots fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA long black coat belted at the waist over a dark dress, heeled boots. She walks the wet street with her coat open.\n\nHer mouth sets with quiet resolve, her chin turns a touch to the left, and her eyes ease into calm.\n\nA night street with the neon signs burning and the rain just stopped, a torn poster hanging from a wall bracket behind her stance. A broad margin opens above.\n\nNeon colour runs down the wet street in long streaks. Each puddle holds a different sign, and the glow settles on the red ribbon at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO08",
    title: "이블린 원작 08 · 여름 원피스 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wooden boards at the bottom, with the rail at her hip giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA pale summer dress with a thin strap at the shoulder and a light wrap, flat sandals. She stands at the rail with the wrap loose at her elbows.\n\nHer mouth softens into a laugh while her chin is held level and calm and her eyes follow the light down.\n\nA beach promenade with the palms and the sea running flat to the line. A straw hat set on the rail, behind her stance. The distance reads faint.\n\nHigh sun lies across the water in a wide white sheet, and the wet boards take a pale shine. The glow settles on the red knot at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO09",
    title: "이블린 원작 09 · 훈련복 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens, framing from the top of her hair to both shoes and a strip of the rubber mat; the bench edge at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black training top with a zip at the front and fitted trousers, wraps on her hands. She works a straight combination into the mirror.\n\nHer mouth keeps a faint curve and her chin stays firm and forward; her eyes follow the light down.\n\nAn indoor training hall with the mats down and the mirrors along one wall. A towel left on the bench, at her free hand; a wide margin sits above her.\n\nCeiling panels light the hall in a flat white, with the mirror doubles the room and the light; the light catches the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO10",
    title: "이블린 원작 10 · 은색 드레스 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the patterned carpet at the bottom, with the carpet at her heels giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA silver sheath dress with a narrow belt and a short sleeve, the ribbon dark red at her throat. She stands at the table edge with one chip between her fingers.\n\nHer mouth holds a dry humour while her chin hangs a moment below centre and her eyes move off and return.\n\nA casino floor with the tables lit and the low ceiling dark above. A stack of chips left on the rail, at her free hand; the distance reads faint.\n\nThe table lamps throw green circles across the felt. The chips keep a bright edge, and the rim of it finds the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO11",
    title: "이블린 원작 11 · 카지노 수트 · LoRA 0.5",
    category: "이블린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the table rim at her waist giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black double breasted suit with a silk pocket square and a white shirt, the ribbon at her neck. She stands behind the chair with one hand on its back.\n\nHer mouth settles into a frown and her chin droops in thought; her eyes settle into a stare.\n\nA private room behind the floor with a round table and a single lamp above it. A deck of cards spread on the felt, at her free hand; the frame holds its air.\n\nThe lamp lays one bright circle over the table, and the cards take a thin white edge. The light pools on the red ribbon at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO12",
    title: "이블린 원작 12 · 검은 니트 · LoRA 0.5",
    category: "이블린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the ledge at her hip giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black fine knit with the collar of a shirt beneath and dark trousers, low boots. She leans on the ledge with both elbows.\n\nHer mouth draws in and holds, chin settles into a square line, eyes rest beyond the frame.\n\nA rooftop bar with the city lights below and the heaters glowing at the rail. An empty glass left on the ledge, beyond the frame corner; the far field stays open.\n\nCity light rises from below and warms the deck, while the glass keeps a small white point. The shine gathers at the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO13",
    title: "이블린 원작 13 · 비 오는 밤 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 35mm lens, framing from the crown of her head to both boots with the wet stone beneath them; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA dark raincoat with the collar up over the ribbon and a short skirt, tall boots. She stands on the bridge with the rain running off the coat.\n\nHer mouth drops open a fraction; her chin swings right of centre; her eyes lower beneath the lashes.\n\nA stone bridge over a canal with the rain falling and the lamps doubled below. A folded umbrella left at the parapet, at the near frame edge; the far depth falls off.\n\nThe lamps burn through the rain in soft circles. The canal breaks each circle into a long line. The light catches the red ribbon at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO14",
    title: "이블린 원작 14 · 축제 드레스 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the dry paving; the fountain rim at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA dark red festival dress with a black sash and a short cape, heeled shoes. She stands at the fountain with the fan held closed.\n\nHer mouth keeps a cool reserve; her chin dips toward the ground; her eyes lower beneath the lashes.\n\nA plaza with the paper lanterns and the fountain running at the centre. A paper fan lying on the fountain rim, behind her stance. The distance reads faint.\n\nLantern light warms the plaza and the sky keeps the last blue, with the fountain water catches every colour; the brightest edge falls on the red bow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO15",
    title: "이블린 원작 15 · 여행 코트 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the platform concrete beneath them at the bottom, with the platform edge at her heels giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA grey travel coat belted at the waist over a black dress and a silk scarf, heeled boots. She waits by the bench with one hand on the case.\n\nHer mouth softens as she exhales; her chin angles off the vertical; her eyes rest where the light falls.\n\nA station platform with the boards lit and the train waiting at the edge. A small case set down by the bench, across her shoulder line; the upper reach stays empty.\n\nThe boards throw a white glow over the platform, while the train glass keeps a pale line. The rim of it finds the red ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNO16",
    title: "이블린 원작 16 · 라운지 가운 · LoRA 0.5",
    category: "이블린",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens, framing from the crown of her head to a point just above her knees; the curtain rail above fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA long black satin robe belted at the waist over a matching nightdress, soft slippers. She sits on the sofa arm with the book against her knee.\n\nHer mouth opens on a held note; her chin is held level and calm; her eyes carry a quiet weight.\n\nA hotel suite with the curtains half drawn and the city filling the tall glass, a book left open on the low table across her shoulder line. The top edge stays calm.\n\nThe city glow comes through the curtains in a soft band. The table glass holds a pale line of it. The rim of it finds the red bow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-EVELYNB01",
    title: "이블린 전투 01 · 권총 사격 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the concrete floor at the bottom, with the painted line at her boots giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black combat suit with the jacket cut short and gloves tight, one pistol raised. She fires from the hip and the shot cracks down the level.\n\nHer mouth eases into a small smile while her chin droops in thought and her eyes slide toward the light.\n\nA parking level with the pillars in rows and the lights half out. A dropped key lying by a tyre, past her near shoulder. The distance stays pale.\n\nHalf the strip lights are out and the rest throw hard white pools, and the car glass mirrors each pool. A bright line runs along the red bow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB02",
    title: "이블린 전투 02 · 화염 탄환 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet concrete; the smoke above fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA scorched jacket over the dark suit and the gloves black, the pistol low at her side. She turns and a line of flame follows the shot across the floor.\n\nHer mouth curves by slow degrees, chin lifts toward the light, eyes hold the far corner.\n\nA warehouse with the crates burning and the smoke gathering under the roof. A burned crate split open on the floor, beyond the frame corner; a wide margin sits above her.\n\nFire under the roof lights the smoke from inside, while the wet floor carries a long orange band. The highlight rests on the red bow at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB03",
    title: "이블린 전투 03 · 근접 격투 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet brick, the bin edge at her hip carrying the lens height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA fitted combat jacket with the sleeves pushed up and the ribbon still at her throat. She catches a strike on her forearm and turns it aside.\n\nHer mouth holds a stubborn set, chin lifts on the inhale, eyes ease into calm.\n\nA back alley with the walls close and the bins lined along one side. A fallen bin lid lying on the ground, within a hand reach. A still band sits overhead.\n\nOne lamp at the alley mouth throws a yellow square inward, with the wet brick holds a thin gold line; the shine gathers at the red knot at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB04",
    title: "이블린 전투 04 · 그림자 이동 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet paving; the sign edge at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA dark combat coat with the collar high and the ribbon bright, both pistols out. She steps through the shadow and comes out behind the sign line.\n\nHer mouth thins with weariness and her chin eases down a little; her eyes stay open and quiet.\n\nA narrow street with the neon signs alive and the steam rising from a grate. A torn sign hanging by one wire, at her free hand; clean air fills the upper band.\n\nThe neon throws magenta and blue over the wet stone. The steam takes the colour and spreads it, and the highlight rests on the red ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB05",
    title: "이블린 전투 05 · 피격 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the marble dust, the broken frame above carrying the lens height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nThe suit torn at one shoulder and the ribbon loose, the pistol still in her grip. A blow sends her back into the desk and she catches the edge.\n\nHer mouth lifts into a warm smile, chin settles into a square line, eyes stay quiet and level.\n\nA lobby with the glass front broken and the marble dust white on the floor. A cracked reception sign lying flat, past her near shoulder. The corners stay calm.\n\nGrey street light comes through the broken front, with the dust catches it in a pale haze; a bright line runs along the red ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB06",
    title: "이블린 전투 06 · 방어 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stair carpet at the bottom, with the banister at her hip giving the lens its height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black combat coat over the suit with the collar up, both arms crossed before her. She takes the strike on her forearms and holds the landing.\n\nHer mouth opens on a quiet word, chin comes up even, eyes settle on the distance.\n\nA grand stair with the carpet worn and the chandelier dark above. A fallen chandelier crystal on the step, beyond the frame corner. The backdrop reads soft and plain.\n\nOne lamp at the landing throws a long shadow up the stair. The banister keeps a thin gold line. A bright line runs along the ribbon ends at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB07",
    title: "이블린 전투 07 · 옥상 추격 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the rooftop gravel; the vent pipe at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA fitted raid suit in black with the jacket open and the ribbon bright at her neck. She crosses the gap at a run and lands with the pistol already up.\n\nHer mouth stays firmly closed and her chin tucks toward her chest; her eyes follow the light down.\n\nA rooftop gap with the next roof close and the city lights far below. A loose vent pipe rattling at the edge, beyond the frame corner; the backdrop holds its distance.\n\nCity light rises and leaves the roof edges black. The wet gravel keeps a scattered shine, and the shine gathers at the ribbon ends at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-EVELYNB08",
    title: "이블린 전투 08 · 필살 · LoRA 0.5",
    category: "이블린",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이블린",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, evelyn chevalier, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the stage boards; the light can at her hip fixes the camera height.\n\nAn anime illustration of Evelyn Chevalier, a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat. A lean tall frame with square shoulders. The red ribbon at her throat is her own signature piece on every card. She is Evelyn Chevalier from Zenless Zone Zero. Her palette stays silver, black and crimson. 1.2::a narrow face, red eyes and a short silver cut with a blunt fringe stay exactly the same::\n\nA black stage suit with the ribbon red at her throat and both pistols raised together. She empties both pistols into the column of light.\n\nHer mouth holds an amused tilt; her chin stays lifted and proud; her eyes hold the open air.\n\nA stage with the lights rigged low and the curtains burned back on both sides. A fallen light can lying on the boards, at her leading side; clean air fills the upper band.\n\nThe remaining cans throw one hard white column through the smoke. The boards take the light in a long shine. The highlight rests on the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V108-HIMEKOO02",
    title: "히메코 원작 02 · 붉은 드레스 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the carpeted floor, the seat edge at her knee carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA scarlet dress split high at the leg with a black coat over it and the gold chain at her glasses. She stands by the table with the cup lifted halfway.\n\nHer mouth opens and closes once and her chin stays drawn in and low; her eyes settle on the distance.\n\nA parlour car with deep red seats and the long windows open on a field of stars. A coffee cup resting on the window table, at the near frame edge. The top edge stays calm.\n\nStar field light comes through the glass in a cold wash. The polished table holds a warm island of lamplight, and the brightest edge falls on the gold frame at her eye. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO03",
    title: "히메코 원작 03 · 정비 작업복 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the steel plate at the bottom, with the floor plate at her boots giving the lens its height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA dark utility overall with the sleeves tied at the waist over a fitted shirt, heavy gloves tucked in the belt. She leans over the rail with one hand on a valve wheel.\n\nHer mouth curves by slow degrees and her chin angles toward her shoulder; her eyes travel back to the viewer.\n\nAn engine room of copper pipes and gauges with the floor plates bolted down. A wrench left across the rail, by her front foot. Depth thins behind her.\n\nThe gauge lamps throw green and amber points into the dark. The copper pipes keep a low warm glow, and the glow settles on the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO04",
    title: "히메코 원작 04 · 승무원 제복 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the metal step; the door rail at her waist fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA white and red conductor uniform with gold buttons, a short cape and gloves, the cap under one arm. She stands in the doorway with a hand on the frame.\n\nHer mouth turns down at the very edge; her chin settles low against her neck; her eyes stay quiet and level.\n\nThe boarding platform of the express with the doors open and the star field beyond. A folded timetable left on the step, behind her stance; the far field stays open.\n\nCold platform light comes in from the open door, with the polished handrail takes a thin bright line; the rim of it finds the gold rim of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO05",
    title: "히메코 원작 05 · 연회 드레스 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the carpeted floor at the bottom, with the chair back at her knee giving the lens its height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA black evening gown with a red shawl at the shoulders and long gloves. She stands at the head of the table with one hand on the chair back.\n\nHer mouth opens on an answer half given, her chin settles low against her neck, and her eyes stay fixed and sure.\n\nA small dining hall with a long table laid and the chandelier dimmed. A wine glass standing on the cloth, just past her knee; depth thins behind her.\n\nThe chandelier throws a warm scatter over the cloth, with the glass keeps a single bright point; the shine gathers at the gold chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO06",
    title: "히메코 원작 06 · 커피 하우스 원피스 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 24mm lens, framing from the top of her hair to the middle of her thigh; the table base at her knee fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA warm brown day dress with a cream collar and a thin belt, low shoes. She sits with her hands around a cup and the planet behind her.\n\nHer mouth stays closed under her breath while her chin angles off the vertical and her eyes turn toward the sound.\n\nA cafe on the station ring with round tables and the great view of the planet filling the glass. A paper cup sleeve left on the table, just past her knee. The top edge stays calm.\n\nThe planet swings its blue light slowly across the room. The table top catches the blue and holds it, and a bright line runs along the gold rim of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO07",
    title: "히메코 원작 07 · 흰 셔츠 정장 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her waist carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA white shirt with the collar open and a charcoal waistcoat, dark trousers and the glasses on. She leans over the desk with the pencil between her fingers.\n\nHer mouth softens as she exhales and her chin stays firm and forward; her eyes hold a cool distance.\n\nA small library car with the shelves fitted between brass rails and a reading lamp lit. An open notebook with a pencil across it, beyond the frame corner. Depth thins behind her.\n\nThe reading lamp pools warm light on the desk and the stars stay cold, while the brass rail keeps a gold line. The glow settles on the chain at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO08",
    title: "히메코 원작 08 · 별빛 코트 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the deck plate beneath them, the deck plate at her boots carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA long black coat with silver thread at the hem over a red dress, gloves and tall boots. She stands at the rail with the chart held open.\n\nHer mouth looks carved and calm and her chin settles into a square line; her eyes turn aside and return.\n\nAn observation deck under a dome of stars with the rail running round the glass. A star chart left unrolled on the rail, past her near shoulder; headroom stays wide.\n\nThe star field lays a cold light over everything. The glass keeps a faint mirror of the deck, and the light catches the gold rim of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO09",
    title: "히메코 원작 09 · 리조트 원피스 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the terrace tile, the terrace tile at her sandals carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA pale linen dress with a red sash at the waist and a wide hat, flat sandals. She stands with the hat brim held against the sun.\n\nHer mouth rests in a calm line, chin eases down a little, eyes turn aside and return.\n\nA resort terrace with the loungers out and the sea running to a flat line. A straw hat set on a low table, across her shoulder line; the top of the picture stays bare.\n\nHigh sun lies on the water in a wide white sheet. The wet tile keeps a pale shine. The rim of it finds the gold chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO10",
    title: "히메코 원작 10 · 겨울 트렌치 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the lamp above giving the lens its height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA long camel trench over a black turtleneck and dark trousers, boots laced high. She walks the frozen street with her hands in her pockets.\n\nHer mouth turns up in one corner, chin comes up even, eyes narrow at the corners.\n\nA frozen street with the snow banked against the shop fronts and the lamps burning. A frozen bench along the wall, across her shoulder line; the backdrop reads soft and plain.\n\nShop light warms the snow in small yellow pools, with the ice on the bench keeps a blue edge; the light pools on the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO11",
    title: "히메코 원작 11 · 연구 가운 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the bench top at her waist carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA white research coat worn open over a dark shirt and trousers, the sleeves rolled to the elbow. She stands at the bench with one hand on the coil.\n\nHer mouth stays softly parted and her chin stays lifted and proud; her eyes rest on the near edge.\n\nA laboratory car with the benches bolted down and the sample jars lit from below. A cooling coil standing on the bench, behind her stance. Open air sits above her.\n\nCold bench light comes up from the jars and the room stays dim, while the steel bench keeps a green sheen. The shine gathers at the gold frame at her eye. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO12",
    title: "히메코 원작 12 · 승객실 블라우스 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the window ledge at her waist carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA cream blouse with the cuffs unbuttoned and a grey skirt, a thin necklace at her throat. She sits on the bunk with the book held against one knee.\n\nHer mouth stays still and certain, chin comes up even, eyes rise to meet the view.\n\nA private cabin with a wide window and the star streaks running past, a book left face down on the bunk between her and the glow. The top edge stays calm.\n\nStar streaks pull long white lines across the glass, with the glass throws a moving shine on the wall; the light catches the thin gold chain from her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO13",
    title: "히메코 원작 13 · 붉은 니트 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the sofa arm at her hip carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA deep red knit sweater with the collar of a shirt showing and dark trousers, soft slippers. She sits on the arm of the sofa with the mug at her knee.\n\nHer mouth lifts at one edge while her chin holds its height and her eyes turn aside and return.\n\nA lounge nook with a low sofa and the coffee machine humming at the wall. A mug set on the arm of the sofa, across her shoulder line; a broad margin opens above.\n\nA wall lamp throws a warm soft light over the sofa, and the mug keeps a small white rim of it. The highlight rests on the gold frame at her eye. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO14",
    title: "히메코 원작 14 · 역 여행복 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the platform concrete at the bottom, with the platform edge at her heels giving the lens its height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA belted travel coat in grey over a red scarf and dark trousers, a small case in one hand. She waits at the platform edge with the case at her side.\n\nHer mouth curves with old patience; her chin turns to the near side; her eyes hold a dry amusement.\n\nA station platform with the departure boards lit and the steam rising from the tracks, a pushed-out luggage cart standing empty a step to her right. A broad margin opens above.\n\nThe boards throw a white glow over the platform, and the wet rail takes a thin bright line. The shine gathers at the gold rim of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO15",
    title: "히메코 원작 15 · 축제 드레스 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the lantern pole at her hip carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA red festival dress with a short cape and gold trim at the hem, heeled shoes. She steps round the dropped mask with a hand at her skirt.\n\nHer mouth holds a dry humour and her chin tips back a degree; her eyes keep a slow watch.\n\nA festival street with the paper lanterns and the band playing at the corner, a dropped mask lying on the cobbles at her leading side. The depth behind her softens.\n\nLantern colour washes the street and the sky stays deep blue, while the wet stone holds a soft red sheen. The light catches the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO16",
    title: "히메코 원작 16 · 밤하늘 케이프 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the platform stone beneath them, the star field above carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA black cape with a red lining over a long dress, gloves and low boots. She walks the platform with the cape lifting behind her.\n\nHer mouth curves at a memory; her chin rests against her hand; her eyes keep a slow watch.\n\nAn open platform under a deep star field with the express waiting at the far end. A loose coupling pin lying by the track, just past her knee; the backdrop reads soft and plain.\n\nThe stars give one cold even light over the platform. The train glass keeps a pale line of it, and the shine gathers at the chain at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOO17",
    title: "히메코 원작 17 · 정장 수트 · LoRA 0.5",
    category: "히메코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the map table at her waist giving the lens its height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA black tailored suit with a red silk shirt beneath and the glasses on, low heels. She stands at the map table with one hand on the rail.\n\nHer mouth thins with weariness, chin angles toward her shoulder, eyes slide toward the light.\n\nA conference car with the map table lit and the chairs pushed back. A marker left on the map rail, at her leading side. A wide margin sits above her.\n\nThe map table glows from within and lights the ceiling, and the table glass holds a pale grid of light. The light catches the gold frame at her eye. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-HIMEKOB01",
    title: "히메코 전투 01 · 톱날 참격 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wreck plating; the torn panel at her hip fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nThe black coat cut short at the hip and the sleeves bound, a long saw blade folded at her side. She swings the blade out and the teeth open in a wide arc.\n\nHer mouth holds a small knowing curl while her chin turns to the near side and her eyes hold a cool distance.\n\nA drifting wreck field with the hull plates turning slow and the stars beyond, a torn panel spinning loose nearby at her free hand. The top of the picture stays bare.\n\nA cold engine glow lights the plates from below. The torn metal keeps a hot orange edge, and the highlight rests on the thin gold chain from her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB02",
    title: "히메코 전투 02 · 화염 궤도 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the steel plate, the pipe joint at her hip carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA scorched combat coat over the red dress and the gloves black with soot. She lifts one hand and a ring of fire spins out around her.\n\nHer mouth holds a stubborn set, chin tucks toward her chest, eyes carry a quiet weight.\n\nA ruptured engine room with the steam venting and the pipes glowing at the joints, a blown valve wheel lying on the plate by her front foot. The top of the frame stays open.\n\nFire behind the vent lights the room in pulses, with the steel takes every pulse and holds it; the rim of it finds the chain at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB03",
    title: "히메코 전투 03 · 드론 소환 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hangar deck, the open doors above carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA dark flight jacket over the uniform with the rig straps at her shoulders and gloves on. She raises a hand and a small drone lifts from the deck beside her.\n\nHer mouth holds an amused tilt, chin settles into a square line, eyes lower beneath the lashes.\n\nA hangar with the bay doors open on open space and the docking arms folded. A docking clamp left unlatched, a step to her right; the far depth falls off.\n\nBay lights run the deck in a hard white line. The deck keeps a cold reflection of the doors. The shine gathers at the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB04",
    title: "히메코 전투 04 · 열차 위 전투 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the metal roof; the hatch edge at her hip fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA close combat coat with the collar high and the sleeves bound, the saw blade carried low. She runs the roof and cuts through the hatch line.\n\nHer mouth rests easy and open while her chin comes up even and her eyes hold a stubborn line.\n\nThe roof of the moving express with the star streaks tearing past overhead. A loose roof hatch rattling open, within a hand reach. The frame keeps its room above.\n\nStar streaks flood the roof with moving white light. The steel keeps a long bright smear, and the highlight rests on the gold rim of her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB05",
    title: "히메코 전투 05 · 피격 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the broken tile; the broken tile at her boots fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nThe uniform torn at the shoulder and the cape gone, the blade still in her grip. The blast throws her back and she catches the rail to stay upright.\n\nHer mouth opens on a quiet word and her chin presses into her fingertips; her eyes hold a steady watch.\n\nA station platform with the roof fallen in and the signs hanging by one bolt. A fallen sign panel lying on the track, across her shoulder line. Depth thins behind her.\n\nEmergency light burns red along the platform edge. The wet tile carries the red in a long band, and the highlight rests on the gold chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB06",
    title: "히메코 전투 06 · 방어막 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the plaza stone, the lamp base at her hip carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA long coat over the dress and the gloves braced, both palms turned out. She sets a burning barrier across the plaza and holds it with both hands.\n\nHer mouth draws in and holds, chin comes up even, eyes soften at the edges.\n\nA wide plaza with the fountain still and the tall lamps standing round. A fallen lamp head rolling on the stone, at her leading side. The backdrop reads soft and plain.\n\nThe lamps burn steady and the sky behind them goes dark. The fountain water holds a white line, and the rim of it finds the thin gold chain from her glasses. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB07",
    title: "히메코 전투 07 · 궤도 강하 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the upper air; the shield edge at her hip fixes the camera height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA sealed entry suit in black with red seams and the helmet back, the blade clamped at her back. She drops through the cloud line with the blade already drawn.\n\nHer mouth stays even and grave and her chin tilts into the light; her eyes stay open and quiet.\n\nHigh above a planet with the cloud deck glowing below and the wind tearing at her coat, a torn heat shield tumbling past past her near shoulder. The upper frame breathes.\n\nThe planet below gives one wide gold light, while the cloud deck takes the light and opens it. The brightest edge falls on the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-HIMEKOB08",
    title: "히메코 전투 08 · 필살 · LoRA 0.5",
    category: "히메코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "히메코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the open dark, the open space at her boots carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nA white combat coat with red lining and the chain at her glasses, the saw blade raised in both hands. She brings the blade down and the fire follows the cut.\n\nHer mouth eases back to neutral and her chin hangs a moment below centre; her eyes rest past the shoulder.\n\nAn orbit above a red star with the corona breaking over the horizon. A drifting beam of hull debris, behind her stance. The top edge stays calm.\n\nThe red star breaks over the limb in a wide burning band, and the debris metal takes the red and throws it back. The rim of it finds the chain running to her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYO02",
    title: "반디 원작 02 · 은빛 원피스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the garden path; the path stone at her heels fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA silver white dress with a green jacket over the shoulders, the hairband dark above her fringe. She walks the path with one hand brushing the flowers.\n\nHer mouth curves by slow degrees and her chin dips toward the ground; her eyes rest where the light falls.\n\nA garden of pale flowers under a soft grey sky with a stone path winding through. A folded umbrella lying on the bench, behind her stance. The top of the frame stays open.\n\nSoft daylight sits even over the garden and the flowers stay bright. The wet stones keep a thin sheen, and a bright line runs along the hairband knot. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO03",
    title: "반디 원작 03 · 초록 재킷 일상복 · LoRA 0.5",
    category: "반디",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the awning above carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA cropped green jacket over a white top and light trousers, sneakers on the pavement. She sits at the table with both hands around the cup.\n\nHer mouth drops open a fraction, her chin turns to the near side, and her eyes narrow at the corners.\n\nA street cafe with the small tables out and the awnings half drawn, a paper cup left on the rail behind her stance. Depth thins behind her.\n\nAfternoon sun comes through the awning in soft bands. The table top holds a warm edge, and the glow settles on the black hairband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO04",
    title: "반디 원작 04 · 해변 원피스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet sand; the horizon above fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA light blue sundress with a white sash and a soft cardigan loose at the shoulders, flat sandals. She stands at the waterline with the hem lifted clear of the waves.\n\nHer mouth draws taut for a breath, chin sets with her jaw, eyes hold a cool distance.\n\nA pale beach with the waves slow and the far horizon soft in haze. A straw hat set on the sand, at her leading side; the backdrop reads soft and plain.\n\nThe morning sun lies on the water in one wide band, while the wet sand holds a mirror of it. The glow settles on the dark band across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO05",
    title: "반디 원작 05 · 겨울 코트 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA long grey coat with a knit scarf at the throat and a small bag on her shoulder, boots laced high. She stands by the sled with the scarf up to her chin.\n\nHer mouth presses into a thin seam; her chin swings right of centre; her eyes narrow with interest.\n\nA small town under snow with the roofs white and the lamps already lit. A sled left by the door, at the near frame edge. A wide margin sits above her.\n\nLamp light warms the snow in small gold patches, while the ice keeps a blue edge under it. The brightest edge falls on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO06",
    title: "반디 원작 06 · 카페 앞치마 · LoRA 0.5",
    category: "반디",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to the middle of her thigh; the shelf above fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA cream blouse with a short apron over it and a dark skirt, the hairband bright against her hair. She sets the tray down with both hands and smiles at the room.\n\nHer mouth narrows into a line; her chin draws back by an inch; her eyes travel back to the viewer.\n\nA narrow tea shop with jars on the shelves and a counter of pale wood. A tray of small cakes set out on the counter, by her front foot. The upper reach stays empty.\n\nWarm kitchen light fills the shop from the back. The jar glass takes small gold points, and a bright line runs along the dark band across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO07",
    title: "반디 원작 07 · 세일러 블라우스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the quay stone; the mast line above fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white blouse with a wide navy collar and a green ribbon, a pleated skirt and low shoes. She stands at the quay edge with her hands behind her back.\n\nHer mouth holds an amused tilt, chin holds its height, eyes settle low and steady.\n\nA quiet harbour with the small boats tied and the water flat under a pale sky. A coiled rope left on the quay, a step to her right. The background lies flat.\n\nSoft morning light comes off the water in one pale sheet, and the wet stone carries it in a thin line. The glow settles on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO08",
    title: "반디 원작 08 · 항해복 · LoRA 0.5",
    category: "반디",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the bunk edge at her knee carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white and teal navigation uniform with gold trim and a short jacket, boots soft at the ankle. She sits on the bunk with the chart opened across her knees.\n\nHer mouth looks carved and calm, chin lifts toward the light, eyes settle into shadow.\n\nA small cabin of the express with a round window and the star field beyond. A folded star chart on the bunk, just past her knee; the distance stays pale.\n\nStar light comes through the round glass in a cold wash, while the polished rail keeps a thin bright line. The light catches the black hairband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO09",
    title: "반디 원작 09 · 흰 니트 · LoRA 0.5",
    category: "반디",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the tall shelf above giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA soft white knit with the sleeves past her wrists and a dark skirt, the hairband in place. She sits on the window seat with the book against her knee.\n\nHer mouth opens and closes once, chin turns to the near side, eyes ease into calm.\n\nAn old library with the tall shelves and a wide window seat. A book left face down on the seat, beyond the frame corner. The corners stay calm.\n\nGrey daylight comes through the tall glass in a wide sheet. The polished table keeps a pale shine, and the brightest edge falls on the black hairband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO10",
    title: "반디 원작 10 · 검은 드레스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the inlaid floor, the mirror top above carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black evening dress with a teal ribbon at the collar and a small cape at the shoulders. She stands before a mirror with one glove in her hand.\n\nHer mouth holds a level stillness, her chin rests against her hand, and her eyes keep a private focus.\n\nA hall with the mirrors at the walls and the candles set in tall stands. A glove left on the rail, a step to her right. The distance reads faint.\n\nCandle stands warm the hall from the walls, while the mirror doubles every flame in a long row. The light catches the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO11",
    title: "반디 원작 11 · 꽃밭 원피스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the soft grass at the bottom, with the grass at her feet giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA pale green dress with a white collar and short sleeves, a thin belt at the waist. She stands in the flowers with the basket against one hip.\n\nHer mouth stays closed under her breath, chin stays drawn in and low, eyes stay open and grey.\n\nA low hill covered in small white flowers with the wind running through. A woven basket set down in the grass, beyond the frame corner. The far depth falls off.\n\nLate daylight floods the hill and the flowers go white. The sky hangs pale and open behind her, and the brightest edge falls on the hairband knot. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO12",
    title: "반디 원작 12 · 비 오는 날 코트 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both boots with the wet paving beneath them at the bottom, with the awning above giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA pale raincoat buttoned to the throat with the hood back over the hairband, dark trousers and boots. She walks under the awning with the umbrella still closed.\n\nHer mouth stays even and grave, her chin draws back by an inch, and her eyes hold the open air.\n\nA narrow street under steady rain with the awnings dripping and the windows lit. A folded umbrella leaning on the wall, behind her stance; a wide margin sits above her.\n\nShop light warms the rain in soft gold patches, with the standing water holds each patch in pieces; the shine gathers at the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO13",
    title: "반디 원작 13 · 축제 의상 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the trodden grass at the bottom, with the grass at her sandals giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white festival dress with teal ribbon at the waist and small flowers in her hair. She bends to pick the paper flower from the grass.\n\nHer mouth lifts at one edge, her chin swings right of centre, and her eyes hold the foreground.\n\nA festival ground with the paper lanterns and the long tables set out. A paper flower dropped on the grass, between her and the glow. The backdrop keeps quiet.\n\nLantern light washes the ground in warm gold, and the paper flower keeps a soft glow. The light catches the hairband knot. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO14",
    title: "반디 원작 14 · 승무원 제복 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the carpeted floor at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal and white steward uniform with a short jacket and gold buttons, low heels. She stands at the table with one hand on the chair back.\n\nHer mouth stays gentle and shut while her chin presses into her fingertips and her eyes flick to the side and back.\n\nA dining car with the tables laid and the long windows dark, a menu card standing on the cloth across her shoulder line. The backdrop holds its distance.\n\nThe table lamps throw small warm circles over the cloth. The window glass keeps a faint mirror of the room. The glow settles on the black band in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO15",
    title: "반디 원작 15 · 여름 셔츠 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA short sleeved white shirt tied at the waist and a light skirt, canvas shoes. She stands at the stall with the bag held against her chest.\n\nHer mouth lifts with a challenge and her chin tilts into the light; her eyes hold the open air.\n\nA market lane with the stalls under cloth awnings and the fruit stacked in crates. A paper bag left on a crate lid, by her front foot; a broad margin opens above.\n\nBright midday light comes through the awnings in stripes, and the fruit crates take a warm line of it. The highlight rests on the dark band across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO16",
    title: "반디 원작 16 · 밤 산책 원피스 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the paving stone; the paving at her heels fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA dark blue dress with a light shawl at the elbows and soft shoes. She walks the promenade with the shawl held at her arms.\n\nHer mouth keeps a cool reserve, chin hangs a moment below centre, eyes stay quiet and level.\n\nA promenade above the water with the lamps burning and the sky deep blue. A paper cup left on the rail, across her shoulder line; the distance reads faint.\n\nThe lamps make a long gold chain down the promenade, while the water holds each lamp a moment longer. The light catches the dark band across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYO17",
    title: "반디 원작 17 · 훈련복 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rubber mat, the wall panel above carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA grey training top with a teal stripe at the shoulder and close trousers, the hairband tied back. She runs through a slow drill with her hands loose at her sides.\n\nHer mouth softens as she exhales, chin holds perfectly still, eyes settle on the distance.\n\nA small training car with the mats down and the hand rails along the wall. A pair of gloves left on the mat, behind her stance; the upper reach stays empty.\n\nOverhead strips run the car in a cool white light. The rail keeps a thin line of it, and the glow settles on the hairband above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-FIREFLYB01",
    title: "반디 전투 01 · SAM 기동 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the ash field at the bottom, with the plate edge at her hip giving the lens its height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nThe white and teal pilot suit sealed at the collar with the plates at the shoulders. She drops from a low hover and the ash lifts around her.\n\nHer mouth sets with quiet resolve, her chin lifts toward the light, and her eyes hold the lens level.\n\nA broken plain with the ash falling and the distant ridge burning. A cracked plate half sunk in the ash, within a hand reach; the top of the picture stays bare.\n\nFire on the ridge gives a low orange wash, and the cracked plate takes a dull red line. The light pools on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB02",
    title: "반디 전투 02 · 화염 돌진 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hot asphalt, the hot road at her boots carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA sealed combat suit in white with teal seams and the plates bright on the shoulders. She drives forward and the flame follows the line of her shoulder.\n\nHer mouth draws in and holds, chin is held level and calm, eyes rest on the near edge.\n\nA street with the fronts burning and the smoke lying low over the road. A bent sign standing in the smoke, a step to her right. The air clears overhead.\n\nThe fires throw a shifting orange over the whole street, and the wet road carries it in long streaks. The light pools on the black band in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB03",
    title: "반디 전투 03 · 비상 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dust floor, the dust at her boots carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nThe suit scuffed at the legs and the plates dulled, the visor lifted. She rises from the dust with the engines flaring at her back.\n\nHer mouth turns down at the very edge and her chin comes up even; her eyes soften at the edges.\n\nA ruin under a star field with the towers broken and the dust turning slow. A shattered column lying across the square, at the near frame edge; depth thins behind her.\n\nStar light falls cold over the ruin and the dust glows faintly, while the broken stone keeps a pale line. The shine gathers at the black band in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB04",
    title: "반디 전투 04 · 피격 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the ash soil; the smoke above fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA combat suit with the shoulder plate cracked and the teal seam dark with dust. A blow knocks her back and she drops to one knee in the ash.\n\nHer mouth lifts into a warm smile and her chin tips back a degree; her eyes lift toward the light.\n\nA field of ash with the grass burned to stubble and the wind moving the dust. A blackened stump standing in the ash, by her front foot; depth thins behind her.\n\nSmoke thins the light to a flat grey, and the ash keeps a dull shine. The highlight rests on the hairband above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB05",
    title: "반디 전투 05 · 방어 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the broken stone; the wall edge at her hip fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA sealed suit in white with the plates set forward and the arms crossed before her. She braces and the plates lock into a shield across her chest.\n\nHer mouth opens on an answer half given and her chin rises with a breath; her eyes stay calm and grey.\n\nA broken wall with the stones fallen and the field beyond open. A fallen banner lying on the stone, just past her knee; the top of the frame stays open.\n\nGrey daylight lies over the field and the wall stays dark. The wet stone keeps a thin line. The rim of it finds the dark band across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB06",
    title: "반디 전투 06 · 궤도 강하 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the upper air; the open air at her boots fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA sealed entry suit in teal with white plates and the hairband gone under the seal. She drops through the burning cloud line with the engines open.\n\nHer mouth stays firmly closed; her chin holds its height; her eyes stay wide and calm.\n\nThe upper sky with the cloud deck burning below and the wind tearing past, a torn panel tumbling away across her shoulder line. A still band sits overhead.\n\nThe cloud deck below glows with a wide red light, and the sealed plates take the red and hold it. A bright line runs along the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB07",
    title: "반디 전투 07 · 근접 격투 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the plaza stone; the basin rim at her hip fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nThe combat suit with the gauntlets locked and the teal seams bright. She steps in and drives a straight punch through the dust.\n\nHer mouth holds a small knowing curl; her chin lifts toward the light; her eyes keep their own counsel.\n\nA plaza with the fountain dry and the buildings hollowed out around it. A broken pipe sticking from the dry basin, behind her stance. The frame holds its air.\n\nA single shaft of light comes down through the broken roof. The dry basin holds a thin grey line. The highlight rests on the hairband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-FIREFLYB08",
    title: "반디 전투 08 · 필살 · LoRA 0.5",
    category: "반디",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "반디",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the hot rock; the burning valley below fixes the camera height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nThe suit fully sealed in white and teal with the plates spread and the engines wide. She opens both arms and the fire gathers into a single line.\n\nHer mouth opens on a quiet word, chin tips back a degree, eyes fix on the middle distance.\n\nA rocky ledge above a burning valley with the heat bending the air. A cracked rock shelf splitting under the heat, beyond the frame corner; the backdrop reads soft and plain.\n\nThe valley fire throws an orange wall of light upward, while the rock face holds the heat in a red sheen. The highlight rests on the black band in her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V108-GANYUO02",
    title: "감우 원작 02 · 인감 제복 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone floor at the bottom, with the high beam above her head giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA dark blue qilin uniform with gold piping down the front, wide cream sleeves and the red cord tied at her waist. She stands at the desk with one hand resting on the open scroll.\n\nHer mouth stays closed under her breath while her chin tilts into the light and her eyes narrow at the corners.\n\nA stone office above the harbour with tall shelves of ledgers and a wide desk set by the glass. A sealed contract scroll lying open on the blotter, a step to her right. Open air sits above her.\n\nGrey harbour daylight comes in flat across the ledgers. The desk lacquer keeps a warm pool of it. The highlight rests on the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO03",
    title: "감우 원작 03 · 청옥 일상복 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 50mm lens, framing from the top of her hair to both shoes and a strip of the clay floor; the counter lip at her waist fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA pale blue robe of thin silk with a cream sash and a short jacket over it, plain cloth shoes. She sets the tray down with both hands and leans back against the counter.\n\nHer mouth presses into a thin seam, her chin lifts toward the light, and her eyes follow the light down.\n\nA small tea house off the back lane with paper screens and a row of clay pots. A tray of qingxin buds set out to dry, at her leading side; a wide margin sits above her.\n\nAfternoon light falls through the screens in soft bands, and the glazed pot holds a small green shine. A bright line runs along the tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO04",
    title: "감우 원작 04 · 황혼의 꽃 원피스 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the worn planks at the bottom, with the plank edge at her heels giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA dark navy sundress scattered with small white flowers, a thin belt at the waist and strapped sandals. She stands at the pier edge with the hat held against her skirt.\n\nHer mouth tightens at the centre, chin sits level with the lens, eyes settle into shadow.\n\nA harbour pier with the mooring ropes coiled and the masts standing against the sky. A straw hat resting on a crate lid, beyond the frame corner; the upper frame stays clear.\n\nLate sun comes low off the water in one long band. The wet planks carry it back in pieces, and the shine gathers at the gold tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO05",
    title: "감우 원작 05 · 여명의 정원 드레스 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the swept path at the bottom, with the path stone at her heels giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA cream ceremonial dress with layered hem and gold embroidery at the collar, low heeled shoes. She stands under the flowering tree with both hands folded before her.\n\nHer mouth stays gentle and shut while her chin turns to the near side and her eyes rest beyond the frame.\n\nA hill garden with the stone lanterns lit and the flowering trees standing in rows. A lacquered box left on the bench, past her near shoulder; the top of the picture stays bare.\n\nLantern light warms the garden from below and the sky stays pale, while the lacquer box takes a gold edge. The shine gathers at the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO06",
    title: "감우 원작 06 · 항구 코트 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both boots with the frosty stone beneath them; the grey sky above fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA navy wool coat over a pale blue scarf, dark trousers and leather boots. She walks the quay with one hand holding the scarf at her throat.\n\nHer mouth opens and closes once; her chin holds its height; her eyes settle near the ground.\n\nA winter dock with the water grey and the crates stacked along the quay. A coil of rope stiff with frost, at her leading side; the far depth falls off.\n\nCold light comes off the water and lies flat on the quay, with the wet stone keeps a thin blue line; the light pools on the tassel at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO07",
    title: "감우 원작 07 · 경장 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the packed earth beneath them, the wall top above carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA fitted dark field jacket belted at the waist, cream shirt beneath and slim trousers with tall boots. She lifts the practice bow and holds it at half draw.\n\nHer mouth draws taut for a breath, chin tilts into the light, eyes settle low and steady.\n\nA training yard behind the barracks with straw targets along the wall, a practice bow leaning on the rail at her leading side. The background lies flat.\n\nHigh sun stands over the yard and shortens every shadow. The bowstring keeps a bright line, and the rim of it finds the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO08",
    title: "감우 원작 08 · 백색 예복 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the polished floor; the stand edge at her hip fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA white ceremonial robe with gold borders at the hem and a wide sleeve, the red cord at her waist. She stands before the bell with her head slightly bowed.\n\nHer mouth holds a stubborn set and her chin hangs a moment below centre; her eyes rest past the shoulder.\n\nA hall of pale pillars with the floor polished and the banners hanging still. A ceremonial bell resting on a stand, by her front foot; the distance reads faint.\n\nCool light comes down the hall in even sheets, with the polished floor gives it back in one long line; the brightest edge falls on the tassel at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO09",
    title: "감우 원작 09 · 청금 한복 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry paving, the paving at her heels carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA blue silk robe with a high collar and a pale gold sash, the sleeves wide and the hem long. She pauses in the empty street with one sleeve lifted.\n\nHer mouth lifts with a challenge; her chin holds its height; her eyes keep a slow watch.\n\nA festival street with the lantern strings crossing overhead and the stalls closed for the night. A folded paper lantern left on a stool, across her shoulder line; the distance reads faint.\n\nLantern strings glow warm against the dark blue sky, while the paving holds a soft red sheen. The shine gathers at the gold tassel end. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO10",
    title: "감우 원작 10 · 겨울 망토 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA heavy grey cloak over a dark blue coat, the hood down and the fur at the collar. She stands by the step with one hand on the frozen bucket.\n\nHer mouth softens into a laugh; her chin turns a touch to the left; her eyes fix on the middle distance.\n\nA mountain outpost with the snow banked to the eaves and the flag line frozen. A frozen water bucket beside the step, within a hand reach; headroom stays wide.\n\nA pale sun sits low over the ridge and the snow glows. The snow crust throws the light back whole. The light pools on the tassel swinging at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO11",
    title: "감우 원작 11 · 사무복 · LoRA 0.5",
    category: "감우",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the stack at her knee fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA cream blouse buttoned to the collar and a straight dark skirt, a thin watch at her wrist. She sits at the table with the brush held over a fresh page.\n\nHer mouth holds a small knowing curl; her chin is held level and calm; her eyes ease into calm.\n\nA narrow records room with ledgers stacked to the ceiling and a single lamp on the table, an ink stone with the brush laid across it beyond the frame corner. The backdrop reads soft and plain.\n\nOne lamp throws a warm circle on the table and the rest stays dim, while the ink stone keeps a wet black shine. The brightest edge falls on the tassel swinging at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO12",
    title: "감우 원작 12 · 산책 니트 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the worn stone, the roof line above carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA soft blue knit over a white collar and a long grey skirt, flat shoes on the stone. She walks the wall with one hand brushing the parapet.\n\nHer mouth lifts into a warm smile; her chin falls with her shoulders; her eyes settle on the distance.\n\nA stone wall walk above the city with the roofs stepping down to the harbour, a fallen leaf caught on the parapet at her leading side. A still band sits overhead.\n\nClear morning light lies along the wall in a pale band, while the harbour water glints far below. The shine gathers at the tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO13",
    title: "감우 원작 13 · 비옷 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the wet planks beneath them at the bottom, with the wet plank at her boots giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA long pale raincoat buttoned high with the hood up, dark trousers and rubber boots. She stands under the lamp with the rain running off the hood.\n\nHer mouth parts around a slow breath, chin stays lifted and proud, eyes stay open and quiet.\n\nA dock under steady rain with the ropes dripping and the lamps lit early. A crate lid pooled with water, within a hand reach. A still band sits overhead.\n\nThe lamps come on in the rain and throw long yellow streaks, while the puddles carry each lamp in a broken line. The glow settles on the tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO14",
    title: "감우 원작 14 · 별빛 드레스 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the inlaid floor at the bottom, with the glass frame above giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA deep blue evening gown with a fine silver thread through the skirt and a small cape at the shoulders. She stands at the open glass with one hand on the frame.\n\nHer mouth stays still and certain, chin stays firm and forward, eyes rest where the light falls.\n\nA hall above the harbour with the tall glass open and the water dark beyond. A crystal glass left on the sill, by her front foot. Clean air fills the upper band.\n\nWarm lamp light fills the hall and the harbour stays blue, and the inlay carries a long gold line. The light pools on the gold tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO15",
    title: "감우 원작 15 · 훈련복 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the raked gravel; the roof beam above fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA close fitting training top in dark blue with a cream wrap at the waist and loose trousers, soft shoes. She turns through a slow form with the practice blade held low.\n\nHer mouth stays gravely composed, chin tucks toward her chest, eyes slide toward the light.\n\nA courtyard of raked gravel with the practice dummies set along one side. A wooden practice blade left on the step, behind her stance. The backdrop reads soft and plain.\n\nEarly light comes across the gravel in a low wash, while the raked lines hold a pale sheen. A bright line runs along the gold tassel at her belt. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO16",
    title: "감우 원작 16 · 등불 축제 의상 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stone paving, the lantern above carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA pale gold festival dress with a blue sash and a short cape, the sleeves trimmed with small bells. She stands under the frame with her hands clasped at her waist.\n\nHer mouth holds a dry humour; her chin turns to the near side; her eyes hold a steady watch.\n\nA plaza full of hanging lanterns with the great lantern frame standing at the centre, a paper charm tied to the frame beyond the frame corner. The backdrop falls away plain.\n\nThe lanterns fill the plaza with warm gold and the sky holds the last blue, and the paving shines with the colour of every lantern. The highlight rests on the tassel swinging at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUO17",
    title: "감우 원작 17 · 설원 코트 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the deep snow beneath them at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA long white coat with a pale blue lining, a knit scarf wound twice and fur lined boots. She walks the path with one hand on the marker.\n\nHer mouth settles into a grave curve and her chin swings right of centre; her eyes stay wide and calm.\n\nA mountain path under deep snow with the pines bowed and the trail markers half buried. A trail marker leaning out of the drift, beyond the frame corner. Clean air fills the upper band.\n\nA flat white sky gives the snow one even light, while the crust keeps a pale blue shadow line. The glow settles on the tassel swinging at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-GANYUB01",
    title: "감우 전투 01 · 인감의 활 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the roof tiles at the bottom, with the ridge line at her hip giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nThe dark blue uniform with the sleeves bound back and the red cord tight at her waist, the long bow raised. She draws the bow and a pale blue arrow gathers at the string.\n\nHer mouth curves at the far corner; her chin holds perfectly still; her eyes lift toward the light.\n\nA warehouse roof above the docks with the tiles cracked and the cranes standing beyond. A snapped rope hanging from the crane hook, at the near frame edge. The frame holds its air.\n\nCold harbour light comes across the roof in one grey sheet. The wet tiles keep a thin bright line, and the glow settles on the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB02",
    title: "감우 전투 02 · 청옥 화살 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the frozen rock; the gorge wall above fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA white field coat with the collar high and the sleeves bound, the bow held at her side. She looses an arrow and a line of frost cuts through the snow.\n\nHer mouth narrows into a line and her chin lifts clear of her collar; her eyes hold a steady watch.\n\nA narrow gorge with the snow driving across the rock and the pines bent double. A broken arrow frozen into the rock, at the near frame edge; the far depth falls off.\n\nThe snow blurs the light into one white field, with the ice on the rock gives a faint blue edge; the rim of it finds the tassel at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB03",
    title: "감우 전투 03 · 냉기 연꽃 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the ice sheet at the bottom, with the bare branch above giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nThe blue uniform with a pale coat over it and the cord loose, both hands lifted. She lifts her palms and a lotus of frost opens across the ice.\n\nHer mouth draws in and holds while her chin lifts clear of her collar and her eyes stay level and clear.\n\nA garden pond frozen solid with the stone rim cracked by the cold. A frozen lotus bud standing in the ice, at her free hand. The upper frame stays clear.\n\nA low sun breaks on the ice and the whole pond shines, and the ice throws the light up in one white sheet. The highlight rests on the tassel at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB04",
    title: "감우 전투 04 · 야간 추격 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the tiled slope; the ridge at her boots fixes the camera height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA dark blue combat coat cut short at the hip and the sleeves bound, the bow slung across her back. She lands on the ridge and turns with the bow already coming up.\n\nHer mouth lifts at one edge while her chin angles off the vertical and her eyes hold a dry amusement.\n\nA row of tiled roofs at night with the lanterns far below and the ridge tiles slick. A loose tile sliding down the slope, within a hand reach; open air sits above her.\n\nCity light rises from below and leaves the roofs in silhouette, and the wet tiles hold a scattered orange shine. A bright line runs along the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB05",
    title: "감우 전투 05 · 피격 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet stone, the deck at her boots carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nThe blue uniform torn at one sleeve and the coat hanging open, the bow still in her grip. A blast throws her back against the parapet and she catches herself on the stone.\n\nHer mouth keeps a faint curve, chin tilts into the light, eyes settle on the distance.\n\nA stone bridge with the parapet broken and the river running fast below. A cracked stone block fallen onto the deck, across her shoulder line. A wide margin sits above her.\n\nGrey light comes off the river in a moving sheet, with the wet stone keeps a cold line of it; the light catches the tassel swinging at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB06",
    title: "감우 전투 06 · 서리 방벽 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the frozen gravel at the bottom, with the gorge mouth above giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA white coat belted over the blue uniform and the sleeves bound at the wrist, one hand pressed to the ground. She sets her hand down and a wall of frost rises across the gorge.\n\nHer mouth keeps a cool reserve; her chin stays firm and forward; her eyes hold the lens level.\n\nA gorge mouth with the rock walls close and the wind carrying ice. A frozen banner standing in the rocks, within a hand reach. The backdrop falls away plain.\n\nA cold grey light fills the gorge mouth and the rock stays dark. The ice on the rock takes a pale sheen. The glow settles on the gold tassel end. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB07",
    title: "감우 전투 07 · 설원 결전 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the deep snow at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA blue combat jacket with the sleeves bound and the coat gone, the bow drawn to the ear. She turns in the drift and looses at the far ridge.\n\nHer mouth looks carved and calm, chin lifts clear of her collar, eyes stay level and clear.\n\nA ruined watchtower in open snow with the beams fallen and the snow drifting through. A snapped beam standing in the drift, just past her knee; the frame holds its air.\n\nThe sky goes flat white and the snow loses its shadows, while the broken beams keep a pale rim. The brightest edge falls on the gold knot at her sash. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-GANYUB08",
    title: "감우 전투 08 · 최후의 일격 · LoRA 0.5",
    category: "감우",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "감우",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bare rock, the dawn sky above carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nA pale ceremonial coat with gold borders over the blue uniform, the cord bright at her waist. She draws the bow one last time against the rising light.\n\nHer mouth stays wide and easy and her chin stays lifted and proud; her eyes hold a dry amusement.\n\nA high peak above the cloud with the first light breaking along the edge. A frozen flag hanging from a stake, at her leading side; the air clears overhead.\n\nFirst light breaks over the cloud line in a wide gold band. The cloud sea takes the colour and opens it wide, and the light catches the gold tassel end. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEO02",
    title: "클로린드 원작 02 · 검사 제복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the pale stone, the arch above carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA navy fencing uniform with silver frogging at the chest, a short cape at one shoulder and the chain at her collar. She stands before the tall doors with the case file held at her side.\n\nHer mouth curves by slow degrees, chin dips toward the ground, eyes lift toward the light.\n\nA courthouse corridor of pale stone with the tall doors shut and the seal of Fontaine set in the floor. A sealed case file resting on a narrow bench, at her free hand; the top of the picture stays bare.\n\nCool daylight comes down the corridor in even sheets. The polished floor carries a long white line, and the brightest edge falls on the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO03",
    title: "클로린드 원작 03 · 야간 순찰 코트 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to both boots with the wet cobbles beneath them; the cobble at her boots fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA long navy coat with the collar turned up over the silver chain, dark trousers and polished boots. She walks the empty street with one gloved hand on her belt.\n\nHer mouth keeps a cool reserve and her chin keeps a quiet angle; her eyes rest unblinking.\n\nA city street at night with the lamp posts burning and the rain glossing the cobbles, a folded notice pinned under a lamp bracket by her front foot. The overhead band stays quiet.\n\nThe lamps throw small gold pools onto the wet stone, and each pool stretches long in the puddles. The light catches the silver chain across her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO04",
    title: "클로린드 원작 04 · 무도회 드레스 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the carpeted stair, the chandelier above carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA deep navy gown with a silver thread through the skirt and a short train, the chain bright at her throat. She pauses on the stair with one hand on the banister.\n\nHer mouth lifts into a warm smile; her chin holds perfectly still; her eyes narrow with interest.\n\nAn opera hall with the great stair carpeted and the chandeliers burning above, a dropped programme lying on the stair at her leading side. The far depth falls off.\n\nChandelier light falls in warm scattered points. The banister keeps a gold line of it, and the light pools on the silver links at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO05",
    title: "클로린드 원작 05 · 은사슬 예복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stone floor; the vault above fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA bone white ceremonial coat with silver braid at the cuffs and a high collar, the chain laid across it. She stands at the rail with both hands resting on the stone.\n\nHer mouth holds a small knowing curl, chin eases down a little, eyes turn toward the sound.\n\nA cathedral nave with the candles unlit and the tall glass dark blue, a hymn book left open on a pew behind her stance. The distance stays pale.\n\nThe east glass lets a cold blue light down the nave, with the floor holds the blue in a long panel; the rim of it finds the silver chain across her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO06",
    title: "클로린드 원작 06 · 검술 연습복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the bare floor, the high window above carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA fitted practice jacket in grey with the sleeves rolled and a plain dark skirt, soft shoes laced high. She holds the practice rapier out in a straight line and steps through the form.\n\nHer mouth rests in a calm line, chin rests against her hand, eyes stay quiet and level.\n\nA training hall with the floor bare and the practice marks chalked along the wall. A practice rapier left against the bench, at the near frame edge. Headroom stays wide.\n\nMorning light comes through the high glass in one broad band. The bare floor keeps a pale gloss, and the shine gathers at the silver clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO07",
    title: "클로린드 원작 07 · 찻집 원피스 · LoRA 0.5",
    category: "클로린드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens, framing from the top of her hair to a point just above her knees; the lamp above fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA dark blue day dress with a white collar and a thin belt, the chain tucked under the collar. She sits with the cup between both hands and looks out at the street.\n\nHer mouth tightens at the centre and her chin stays firm and forward; her eyes flick to the side and back.\n\nA small tea room with round tables and the windows fogged at the edge, a cup left half full on a saucer by her front foot. The distance stays pale.\n\nSoft lamp light sits on the tables and the street stays grey, with the cup keeps a small white shine; the light pools on the silver clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO08",
    title: "클로린드 원작 08 · 항구 여행 코트 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the quay stone beneath them, the quay stone at her boots carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA grey travelling coat belted at the waist over a navy dress, a soft cap and walking boots. She stands at the quay with the cap held against the wind.\n\nHer mouth parts around a slow breath, her chin holds perfectly still, and her eyes settle low and steady.\n\nA harbour quay with the steam ferry tied up and the gulls turning over the water, a brass ticket punch lying on a crate at her free hand. The corners stay calm.\n\nSea light comes off the water and lies flat on the stone. The brass punch keeps a warm point, and the highlight rests on the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO09",
    title: "클로린드 원작 09 · 흰 셔츠 정장 · LoRA 0.5",
    category: "클로린드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the shelf above carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA white shirt buttoned to the collar under a grey waistcoat, dark trousers and the chain at her neck. She stands behind the desk with one hand flat on a file.\n\nHer mouth turns up in one corner, chin rises with a breath, eyes rest beyond the frame.\n\nA small office with a desk of dark wood and the case files stacked in wire trays, a fountain pen lying uncapped by the tray at her leading side. The air clears overhead.\n\nAfternoon light comes across the desk from the side. The desk top holds a narrow warm band, and the light pools on the chain resting on her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO10",
    title: "클로린드 원작 10 · 비 오는 밤 망토 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet bridge at the bottom, with the parapet at her hip giving the lens its height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA dark cloak with a deep hood over the navy uniform, the chain catching the light at her throat. She stands on the bridge with the rain running off the cloak.\n\nHer mouth curves at the far corner, her chin rests against her hand, and her eyes settle into shadow.\n\nA stone bridge over a canal with the rain coming down and the lamps doubled in the water. A folded umbrella left against the parapet, between her and the glow; the distance stays pale.\n\nThe lamps burn through the rain in soft gold circles, and the canal holds each circle broken and long. The light catches the silver clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO11",
    title: "클로린드 원작 11 · 축제 기사복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, an 85mm lens, framing from the top of her hair to both boots with the dry paving beneath them; the fountain rim at her hip fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA navy parade coat with silver epaulettes and a white sash, tall boots polished to a shine. She stands at the fountain with one hand resting on the rim.\n\nHer mouth stays closed under her breath, her chin settles low against her neck, and her eyes stay level and clear.\n\nA plaza strung with paper flags and the fountain running in the middle, a paper flag caught on the fountain rim at her free hand. The backdrop keeps quiet.\n\nFestival lamps warm the plaza while the sky keeps its last blue. The fountain water catches every colour at once, and the rim of it finds the silver clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO12",
    title: "클로린드 원작 12 · 여름 원피스 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from the floor, tilted upward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wooden boards at the bottom, with the sea line above giving the lens its height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA pale blue summer dress with a light wrap at the shoulders and flat sandals. She stands at the rail with the wrap loose in the wind.\n\nHer mouth holds a stubborn set and her chin turns a touch to the left; her eyes stay quiet and level.\n\nA beach walk with the boards warm and the sea running flat to the far line. A straw hat set on the rail, at her free hand. The frame holds its air.\n\nHigh sun lies on the water in one wide sheet. The wet boards keep a pale shine. The brightest edge falls on the silver links at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO13",
    title: "클로린드 원작 13 · 서재 블라우스 · LoRA 0.5",
    category: "클로린드",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to a point just above her knees; the stand edge at her waist fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA soft cream blouse with the sleeves rolled and a long dark skirt, the chain resting on the collar. She stands at the reading stand with one finger on the page.\n\nHer mouth stays softly parted while her chin draws back by an inch and her eyes stay open and grey.\n\nA library with the shelves to the ceiling and a ladder resting on the rail. A book left open on the reading stand, a step to her right. Depth thins behind her.\n\nA green shaded lamp throws one warm circle over the stand, with the book edge takes a thin gold line; a bright line runs along the silver links at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO14",
    title: "클로린드 원작 14 · 겨울 제복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the roof edge above carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA heavy navy greatcoat with a fur collar over the uniform, gloves and boots wrapped against the cold. She stands by the door with one gloved hand on the lantern.\n\nHer mouth presses into a thin seam, chin sits level with the lens, eyes soften at the edges.\n\nA stone outpost in deep snow with the flag stiff and the door half drifted shut. A frozen lantern hanging by the door, across her shoulder line; the upper frame stays clear.\n\nA pale sun sits low and the snow gives back one even light. The ice on the step keeps a blue edge, and a bright line runs along the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO15",
    title: "클로린드 원작 15 · 훈련 조끼 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the rubber mat beneath them, the rail at her waist carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA dark training vest over a long sleeved shirt, fitted trousers and light boots. She checks the stance with her weight even and her hands loose.\n\nHer mouth settles into a grave curve; her chin dips toward the ground; her eyes fix on the middle distance.\n\nAn indoor range with the targets set at the far wall and the lamps hooded. A spent casing lying on the mat, within a hand reach. The top of the frame stays open.\n\nThe hooded lamps throw hard pools and leave the rest dark, with the mat keeps a dull grey shine; the shine gathers at the silver links at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO16",
    title: "클로린드 원작 16 · 연회 예복 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the marble floor at the bottom, with the sill at her waist giving the lens its height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA silver grey gown with a fitted bodice and a short cape, white gloves and the chain at her throat. She stands in the doorway with one glove adjusted at the wrist.\n\nHer mouth presses flat and still and her chin falls with her shoulders; her eyes keep their own counsel.\n\nA long hall with the tables laid and the tall doors open to a terrace. A folded napkin set on the sill, between her and the glow; the upper frame stays clear.\n\nWarm lamplight fills the hall and the terrace stays blue, while the marble holds a long gold reflection. The light pools on the silver chain across her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEO17",
    title: "클로린드 원작 17 · 검은 스웨터 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 28mm lens, framing from the top of her hair to both boots with the wet paving beneath them; the wet path at her boots fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA black knit sweater with the collar showing white beneath and dark trousers, low boots. She walks the path with both hands in her pockets.\n\nHer mouth stays gravely composed while her chin settles into a square line and her eyes hold a cool distance.\n\nA riverside path with the railing wet and the far bank lost in mist. A fishing float snagged on the rail, just past her knee; a still band sits overhead.\n\nEvening light goes soft and the water takes the grey, with the river holds a pale band of sky; the rim of it finds the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V108-CLORINDEB01",
    title: "클로린드 전투 01 · 결투 자세 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the bare stone; the stone at her boots fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nThe navy fencing jacket fastened high and the short cape gone, the blade held at guard. She settles into guard and shifts her weight to the front foot.\n\nHer mouth opens and closes once and her chin holds perfectly still; her eyes rest beyond the frame.\n\nA duelling yard of bare stone with the rope barrier and the practice posts along the wall. A chalk mark scuffed across the stone, beyond the frame corner. The upper frame breathes.\n\nHard morning light stands overhead and the shadows sit short, with the polished blade takes a white point; the highlight rests on the thin silver chain. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB02",
    title: "클로린드 전투 02 · 은사슬 돌진 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the wet stone; the lock post at her hip fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nThe navy coat cut away at the sleeves and the chain bright at her collar, the blade low and ready. She drives forward and the blade opens a line of light through the spray.\n\nHer mouth sets with quiet resolve; her chin rests against her hand; her eyes rest past the shoulder.\n\nA canal lock with the water rushing through and the stone steps running down, a chain hanging slack from the lock post between her and the glow. The frame holds its air.\n\nGrey light comes off the rushing water in a moving sheet, and the wet stone keeps a shaking line of it. The shine gathers at the chain resting on her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB03",
    title: "클로린드 전투 03 · 검광 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the roof lead, the chimney base at her hip carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA dark combat coat over the uniform and the gloves tight, the rapier raised straight overhead. She cuts down and the blade leaves a white arc in the dark.\n\nHer mouth softens as she exhales, her chin tucks toward her chest, and her eyes ease into calm.\n\nA theatre roof at night with the stone figures and the chimneys standing against the sky, a snapped rope lying on the roof lead between her and the glow. Headroom stays wide.\n\nCity light rises from below and the sky stays ink dark, with the wet lead keeps an orange sheen; the brightest edge falls on the silver clasp at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB04",
    title: "클로린드 전투 04 · 번개 연격 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the wet cobble at her boots carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA navy combat coat soaked dark at the shoulders and the chain bright with water, the rapier in one hand. She crosses the street in three blurred steps and the blade comes through the rain.\n\nHer mouth holds a dry humour, chin sits level with the lens, eyes slide toward the light.\n\nA street under heavy rain with the lamps flaring and the gutters running full. A torn awning flapping from a bracket, by her front foot; the backdrop falls away plain.\n\nThe lamps flare and the rain turns each flare into a wide halo, while the standing water keeps the flare broken in pieces. The light catches the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB05",
    title: "클로린드 전투 05 · 피격 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the broken stone; the far arch above fixes the camera height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nThe coat ripped at one side and the shirt torn at the sleeve, the blade still level. A blow drives her back onto the broken stone and she plants her heel to hold.\n\nHer mouth rests easy and open, her chin rises with a breath, and her eyes lift toward the light.\n\nA bridge with the span broken and the stone blocks fallen into the canal. A cracked block half sunk in the water, beyond the frame corner. The depth behind her softens.\n\nA low sun comes through the gap in one hard beam, while the wet block takes a sharp white edge. The glow settles on the silver chain across her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB06",
    title: "클로린드 전투 06 · 방어 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet steps, the door handle at her hip carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA white ceremonial coat over the uniform with the silver braid at the cuff, the blade set across. She takes the strike on the flat and turns it aside with both hands.\n\nHer mouth lifts at one edge; her chin sets with her jaw; her eyes rest unblinking.\n\nA cathedral front with the doors shut and the steps broad and wet. A fallen collection plate on the step, between her and the glow. A wide margin sits above her.\n\nThe west sky burns low and the glass takes a red edge, while the wet step holds a thin red line. The light catches the chain resting on her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB07",
    title: "클로린드 전투 07 · 야간 결투 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the pale gravel at the bottom, with the gravel at her boots giving the lens its height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA dark blue duel coat with the collar high and the gloves black, the chain catching the gate light. She steps off the path and meets the blade in the dark.\n\nHer mouth holds an amused tilt, chin swings right of centre, eyes settle into shadow.\n\nA palace garden at night with the hedges cut square and the gravel pale. A broken lantern lying on the path, a step to her right; the air clears overhead.\n\nA single lamp at the gate throws a long pale path. The fountain water keeps a white glint, and the shine gathers at the silver chain across her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V108-CLORINDEB08",
    title: "클로린드 전투 08 · 필살 검 · LoRA 0.5",
    category: "클로린드",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "클로린드",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the quay stone, the quay stone at her boots carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nA pale coat with silver at the collar over the navy uniform, the rapier held in both hands. She draws the blade back and brings it through in a single line.\n\nHer mouth opens on a quiet word and her chin draws back by an inch; her eyes lift toward the light.\n\nA harbour at first light with the ships still and the water holding the sky, a mooring rope coiled on the quay within a hand reach. The distance stays pale.\n\nFirst light comes across the water in one wide gold band. The harbour takes the band and gives it back whole, and the glow settles on the chain at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
