// 카라 애니메(v111) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v111.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 4배치 — 캐릭터 6명 × 24장 = 144장.
// A형 4명(페이·텍사스·위즈·다크니스) + B형 2명(아쿠아·융융).
// A 16+8 · B 20+4(전투 40장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 9에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V111_WORKS = [
  {
    title: "카우보이 비밥",
    anime: [
  {
    id: "KA-V111-FAYEO01",
    title: "페이 원작 01 · 옐로 셔츠 · LoRA 0.5",
    category: "페이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, an 85mm lens, framing from the crown of her head to a point just above her knees; the chandelier above her head fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA cropped yellow shirt under a crimson jacket with the sleeves pushed back, black shorts and a plain belt. She leans one hip against the column and taps a heel on the stone.\n\nHer mouth settles into a quiet set and her chin swings past the centre; her eyes keep a measured distance.\n\nA casino lobby paved in dark marble with a glass-drop chandelier hanging low, a brass room key lying on a side table past her near arm. Depth thins out behind her.\n\nChandelier light scatters in warm points over the stone. The polished rail keeps a thin gold edge, and the light catches the headband above her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO02",
    title: "페이 원작 02 · 크림슨 코트 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the pale paving, the bench back at her hip carrying the lens height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA long crimson coat worn open over a yellow shirt and dark leggings. She walks the boulevard with the coat swinging at her calves.\n\nHer mouth stays gravely still, chin keeps a quiet level, eyes keep a private focus.\n\nA wide boulevard of pale brick with the shop signs stacked six deep above the walk. A folded newspaper wedged under a bench slat, by her rear foot; depth thins out behind her.\n\nLate daylight comes down the boulevard in a long wash. The shop glass holds a pale sheet of it, and the rim of it finds the gold band above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO03",
    title: "페이 원작 03 · 카지노 드레스 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the cream stone; the mirror base at her waist fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA crimson satin gown with a high slit and a thin gold belt. She pauses by a mirror with one gloved hand at her hip.\n\nHer mouth keeps its own counsel, chin tucks toward her collarbone, eyes rise to meet the view.\n\nA ballroom of cream stone with tall mirrors set between the pilasters. A crystal glass left beside a folded napkin, by her rear foot. The distance reads faint.\n\nMirror light doubles every lamp in the hall. The stone keeps a long pale band, and the rim of it finds the pale yellow band at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO04",
    title: "페이 원작 04 · 우주복 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the steel deck at the bottom, with the cart rail at her hip giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA fitted white spacesuit with violet seams and a soft helmet collar. She stands by the fuel cart with one glove on its handle.\n\nHer mouth drops a little at the corner, her chin swings past the centre, and her eyes rest unblinking.\n\nA hangar bay with the outer door sealed and a fuel cart parked along the wall. A pressure gauge glowing on the bulkhead, at the frame edge near her; open air sits over her.\n\nCaged bay lamps run the hangar in an even white line. The sealed door carries a cold shine. The brightest edge falls on the yellow headband across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO05",
    title: "페이 원작 05 · 간호 위장복 · LoRA 0.5",
    category: "페이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 35mm lens, framing from the crown of her head to the middle of her thigh; the trolley top at her hip fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA white nurse uniform with a pale cap and dark stockings, a stethoscope at her neck. She stands at the trolley with a pen in her hand.\n\nHer mouth stays firm and forward while her chin holds a steady set and her eyes settle into the shade.\n\nA hospital corridor of pale tiles with the doors standing open to the wards, a clipboard left on a steel trolley behind her stance. The upper reach stays empty.\n\nStrip lights run the corridor in a flat white wash. The polished floor returns a long bright streak, and the light pools on the stethoscope at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO06",
    title: "페이 원작 06 · 그레이 수트 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the office carpet; the desk edge at her waist fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA grey tailored suit with a black shirt buttoned high, grey heels. She stands at the desk with one hand flat on the file.\n\nHer mouth draws in on a breath, her chin turns to the far side, and her eyes travel back to the camera.\n\nAn office of pale glass partitions with a bank of monitors along the wall, a coffee cup ringed on a mouse pad, a pace to her left. A wide margin sits overhead.\n\nDaylight comes through the partitions in a soft grey. The monitor glass throws a faint blue copy. The highlight rests on the pale yellow band at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO07",
    title: "페이 원작 07 · 비행 재킷 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the bay concrete beneath them at the bottom, with the wing underside above giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA brown flight jacket over a yellow shirt with dark trousers and worn boots. She rests a hand on the fighter wing and looks along the bay.\n\nHer mouth loosens after the breath; her chin presses into her fingers; her eyes stay wide and calm.\n\nA repair bay with a fighter on blocks and tools laid out on a bench, a wrench left across an oil pan beyond the frame corner. The backdrop keeps quiet.\n\nOne work lamp throws a hard cone across the bay, and the fighter canopy catches it in a thin line. The highlight rests on the yellow headband across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO08",
    title: "페이 원작 08 · 라이더 수트 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, an 85mm lens, framing from the crown of her head to both shoes and a strip of the highway tarmac; the barrier base at her boots fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA black rider suit with violet panels and a short crimson scarf. She stands by the barrier with the scarf lifting in the wind.\n\nHer mouth curves and stays closed while her chin tucks toward her collarbone and her eyes stay open and still.\n\nA raised highway where the traffic lights hang red and the city glows below, a helmet resting on the barrier rail between her and the light. The background lies flat.\n\nSignal light spills red across the tarmac. The barrier rail answers in a thin bright line. The brightest edge falls on the yellow band in her violet hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO09",
    title: "페이 원작 09 · 바이올렛 니트 · LoRA 0.5",
    category: "페이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the window frame above giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA violet ribbed knit over a dark skirt and short boots. She curls into the couch corner with her knees drawn up.\n\nHer mouth stays soft at the centre, her chin stays square to the view, and her eyes ease into calm.\n\nA small living room with a low couch and a window wall over the city, a paperback lying face down on the couch arm beyond the frame corner. Depth thins out behind her.\n\nCity light climbs through the tall glass and turns blue, while the window pane keeps the whole skyline. The brightest edge falls on the headband above her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO10",
    title: "페이 원작 10 · 옐로 원피스 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the warm planks at the bottom, with the planks at her sandals giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA pale yellow sundress with a thin strap and a wide brimmed hat in her hand. She walks the boards with the dress lifting at the hem.\n\nHer mouth opens on half a breath, chin rests on her knuckles, eyes keep a private focus.\n\nA boardwalk of pale planks with the sea running flat to the horizon. A folded beach towel over the post, past her near arm. A wide margin sits overhead.\n\nHard summer sun stands high and throws short shadows. The wet sand throws light up under the rail, and the shine gathers at the pale yellow band at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO11",
    title: "페이 원작 11 · 겨울 코트 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed snow, the snow at her boots carrying the lens height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA long grey coat with a crimson scarf wound twice at her throat. She waits at the kerb with her hands deep in her pockets.\n\nHer mouth stays wide and easy, her chin tips back slightly, and her eyes fix on the far line.\n\nA street under fresh snow with the lamps hooded and the shutters drawn. A snow covered bench at the kerb, beyond the frame corner. The top of the picture stays bare.\n\nLamp light sifts through the falling snow, while the snow holds the glow in a wide soft field. The light catches the gold band above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO12",
    title: "페이 원작 12 · 그레이 후디 · LoRA 0.5",
    category: "페이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens, framing from the top of her hair to a point just above her knees; the rack top at her hip fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA grey zip hoodie over a yellow tee and dark jeans. She leans on the door frame with a can in one hand.\n\nHer mouth holds an even line and her chin angles off the vertical; her eyes slide toward the glow.\n\nA convenience store front with the sign burning and the door wedged open, a shopping basket pushed under the rack between her and the light. The frame holds its air.\n\nThe store sign throws a cold white spill on the pavement, and the door glass repeats it in full. The rim of it finds the yellow band in her violet hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO13",
    title: "페이 원작 13 · 바텐더 조끼 · LoRA 0.5",
    category: "페이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the bottle shelf above giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA black bar vest over a white shirt with the sleeves rolled and a thin black tie. She sets a glass down and slides it along the counter.\n\nHer mouth opens around a slow word, chin comes up on the inhale, eyes travel back to the camera.\n\nA low jazz bar with bottles lit behind the counter and a stage empty at the back, a brass shaker set beside a folded cloth at her forward edge. The distance reads faint.\n\nAmber light comes from the shelf behind the bar. The counter keeps a long amber mirror, and the highlight rests on the yellow strip over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO14",
    title: "페이 원작 14 · 바이올렛 드레스 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wooden boards at the bottom, with the lantern line above giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA violet evening dress with a wrapped waist and a crimson shawl. She turns from the table with the shawl over one arm.\n\nHer mouth parts on a caught answer and her chin settles into a square; her eyes stay open and still.\n\nA party hall with paper lanterns strung under the beams and a long table down one side, a champagne flute left on the sill by her rear foot. The air clears above her.\n\nLantern light warms the hall from above. The table linen keeps a soft glow, and the highlight rests on the headband above her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO15",
    title: "페이 원작 15 · 작업 셔츠 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel deck, the deck plate at her boots carrying the lens height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA worn work shirt with the sleeves cut short and dark cargo trousers. She hauls a crate across the deck with both hands.\n\nHer mouth presses into a firm seam, her chin rests on her knuckles, and her eyes narrow at the outside corner.\n\nA cargo deck with crates lashed down and the port cranes standing against the sky, a coil of rope left by the hatch within reach of her hand. The backdrop holds its distance.\n\nFlat sea daylight lies across the deck. The wet plates keep a grey sheen. The light pools on the gold band above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEO16",
    title: "페이 원작 16 · 레인코트 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA yellow rain coat with the hood down over a dark sweater. She stands under the eaves with the coat dripping at her cuffs.\n\nHer mouth holds a stubborn set; her chin drops in a thought; her eyes stay wide and calm.\n\nA dock where the rain runs off the warehouse roofs and the water slaps the pilings, a crate stacked under the eaves by her rear foot. The distance stays pale.\n\nRainlight greys the whole dock to one tone, while the standing water holds the warehouse shape. The light pools on the yellow headband across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-FAYEB01",
    title: "페이 전투 01 · 권총 사격 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the antenna above fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nHer crimson jacket with the collar up over a yellow shirt and dark trousers. She snaps one arm out and fires across the roof.\n\nHer mouth holds a faint amusement, her chin eases down a touch, and her eyes turn aside and return.\n\nA rooftop with a low parapet and the city laid out in lights beyond it, a spent casing lying by the parapet at her forward edge. The backdrop holds its distance.\n\nCity light rises from below and the sky stays dark. The antenna wire keeps a silver glint, and a bright line runs along the gold band above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB02",
    title: "페이 전투 02 · 근접 격투 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet cobbles; the cobbles at her boots fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA black tank top with a crimson jacket tied at her waist and dark trousers. She drives a fist into the wall and twists away from the strike.\n\nHer mouth keeps a dry corner; her chin turns to the far side; her eyes rest where the light lands.\n\nA narrow alley where the fire stairs zigzag up and the bins stand against the wall, an overturned bin lid lying on the cobbles within reach of her hand. The far depth drops away.\n\nOne bulb over the door throws a hard pool of light. The wet cobbles break it into points. A bright line runs along the pale yellow band at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB03",
    title: "페이 전투 03 · 도주 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the painted asphalt; the tram wire above fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA yellow shirt with the sleeves rolled and a crimson coat streaming behind her. She breaks into a run and vaults the crossing rail.\n\nHer mouth warms by slow degrees while her chin stays gently back and her eyes hold a steady line.\n\nA wide avenue with the traffic stopped and the crossing lights flashing red. A scattered stack of flyers across the crossing, in the soft foreground. The top of the picture stays bare.\n\nSignal light washes the crossing in slow red turns. The wet asphalt keeps a long red band, and the glow settles on the yellow headband across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB04",
    title: "페이 전투 04 · 저격 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel grating, the handrail at her waist carrying the lens height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA crimson jacket over a dark shirt with the sleeves pushed to the elbow. She braces the pistol on the rail and sights the far end of the dock.\n\nHer mouth stays cut and still and her chin turns from the view; her eyes stay cool and level.\n\nA steel catwalk high above a flooded dock with the girders close overhead. A loose bolt lying on the grating, within reach of her hand. The air clears above her.\n\nThe dock floodlights cut up through the grating in bars. The wet rail carries a thin white line, and the light catches the yellow band in her violet hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB05",
    title: "페이 전투 05 · 함내 사격 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the ship deck; the deck at her boots fixes the camera height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nHer crimson jacket and yellow shirt with the belt cinched and a spare magazine at her hip. She moves down the corridor with the pistol steady at her shoulder.\n\nHer mouth keeps a cool curve while her chin rests low at her neck and her eyes slide toward the glow.\n\nA ship corridor of riveted panels with the emergency lights burning low. A torn cable hanging from the wall panel, beyond the frame corner. Open air sits over her.\n\nEmergency light runs the corridor in a dull red line. The riveted panels hold a faint sheen, and the glow settles on the headband above her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB06",
    title: "페이 전투 06 · 추격 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stalled asphalt at the bottom, with the asphalt at her boots giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nA grey bomber jacket over a yellow shirt with dark tactical trousers. She swings over the guard rail and drops onto the stalled car.\n\nHer mouth turns down at the far end, chin turns from the view, eyes keep their own counsel.\n\nA raised expressway where the cars stall in a line and the guard rail runs unbroken. A hub cap lying against the rail, past her near arm; the upper frame keeps its air.\n\nHeadlights sweep the expressway in slow white passes, while the car roofs hold a soft glare. The rim of it finds the yellow strip over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB07",
    title: "페이 전투 07 · 피격 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken concrete, the debris at her boots carrying the lens height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nHer torn crimson jacket with the sleeve split and the yellow shirt grey with dust. A blast catches her shoulder and throws her half a step into the wall.\n\nHer mouth opens on a held note; her chin stays drawn low; her eyes rest on the near edge.\n\nA street of broken storefronts with dust hanging in the air and glass across the walk. A bent sign lying flat in the debris, beyond the frame corner; a broad margin opens upward.\n\nFire behind the dust gives a low orange light, and the glass on the walk takes red points of it. The shine gathers at the headband above her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-FAYEB08",
    title: "페이 전투 08 · 필살 · LoRA 0.5",
    category: "페이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "페이",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, faye valentine, cowboy bebop, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the steel deck at the bottom, with the cart edge at her hip giving the lens its height.\n\nAn anime illustration of Faye Valentine, a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow. A tall hourglass frame with a narrow waist. The yellow headband across her brow is her own signature piece on every card. She is Faye Valentine from Cowboy Bebop. Her palette stays violet, yellow and crimson. 1.2::a heart-shaped face, green eyes and a yellow headband over short violet hair stay exactly the same::\n\nHer yellow shirt with the sleeves rolled high and the crimson jacket open. She steps through the light with both pistols raised and the coat flying out.\n\nHer mouth settles into a quiet line, chin falls level with her shoulders, eyes ease into calm.\n\nThe hangar with the bay lights out and a single lamp burning over the deck, a dropped flight glove lying near the fuel cart just past her knee. The upper frame keeps its air.\n\nOne lamp narrows to a bright column on the deck; the fighter canopy throws it back in a white sheet. The light catches the pale yellow band at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V111-TEXASO01",
    title: "텍사스 원작 01 · 펭귄 제복 · LoRA 0.5",
    category: "텍사스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the desk edge at her waist giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black courier jacket with amber piping over a grey shirt and dark trousers. She stands at the board with a marker in one hand.\n\nHer mouth stays firm and forward, her chin tucks toward her collarbone, and her eyes rest where the light lands.\n\nAn office of steel desks with a route board pinned across the back wall, a delivery manifest clipped to the board between her and the light. The top edge stays calm.\n\nOverhead light comes down in a flat white wash. The route board glass keeps a faint glare, and the rim of it finds the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO02",
    title: "텍사스 원작 02 · 검은 코트 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet pavement, the sign stack above carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA long black coat with the collar high and amber thread at the cuffs. She walks the street with both hands in her coat pockets.\n\nHer mouth lifts toward a reply, chin holds a steady set, eyes hold the far corner.\n\nA neon street where the signs climb the building faces and the rain films the walk. A torn poster curling off the wall, in the soft foreground; the distance stays pale.\n\nNeon washes the wet pavement in amber and cold blue. The standing water holds the signs in pieces. The highlight rests on the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO03",
    title: "텍사스 원작 03 · 그레이 수트 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the meeting carpet; the table edge at her waist fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey three-piece suit with a black tie and polished shoes. She stands at the table head with one hand on the chair back.\n\nHer mouth holds a faint amusement, chin presses into her fingers, eyes hold the foreground.\n\nA meeting room with a long table and a row of tall windows along one wall, a document wallet squared at the table head within reach of her hand. The backdrop holds its distance.\n\nDaylight comes through the tall glass in a wide grey wash. The tabletop keeps a long pale line. The light pools on the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO04",
    title: "텍사스 원작 04 · 배달 유니폼 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the yard concrete at the bottom, with the crate edge at her hip giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey delivery uniform with a black cap and a route bag at her hip. She checks a label on the nearest crate with one gloved hand.\n\nHer mouth draws back a fraction; her chin turns half toward the frame; her eyes drift down and back.\n\nA loading yard where the trucks stand open and the crates are stacked in rows. A clipboard hanging from a crate corner, at the frame edge near her; the upper frame keeps its air.\n\nGrey daylight lies flat across the yard; the truck glass gives back a dull sheet. The shine gathers at the route bag at her hip. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO05",
    title: "텍사스 원작 05 · 검은 후디 · LoRA 0.5",
    category: "텍사스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, a 24mm lens, framing from the crown of her head to a point just above her knees; the sill at her waist fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black hoodie with a grey print across the chest and dark jeans. She leans on the sill with a can held at her chest.\n\nHer mouth rises to a challenge, her chin swings past the centre, and her eyes keep a slow watch.\n\nA corner shop with the shutters half up and the freezer hum carrying into the street. A shopping basket left by the door, within reach of her hand; the overhead band stays quiet.\n\nCold shop light spills across the pavement in a rectangle; the shutter metal keeps a grey shine. A bright line runs along the pointed ear in her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO06",
    title: "텍사스 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the packed snow; the snow at her boots fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA heavy grey coat with an amber scarf and black gloves. She waits at the kerb with her shoulders squared against the cold.\n\nHer mouth opens on half a breath, chin stays drawn low, eyes hold the open air.\n\nA street under snow with the lamps burning low and the tracks of a cart pressed into it, a snow covered bollard at the kerb just past her knee. The far field stays open.\n\nLamp light sifts down through the falling snow; the snow returns it in a wide soft field. The brightest edge falls on the grey wolf ear above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO07",
    title: "텍사스 원작 07 · 훈련복 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the packed sand; the bag base at her waist fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black training shirt with the sleeves cut off and grey track trousers. She sets her stance and drives a shoulder into the bag.\n\nHer mouth holds a stubborn set while her chin stays drawn low and her eyes move away and return.\n\nA training yard of packed sand with a low rail and weighted bags hanging from a beam. A coiled chain left on the sand, behind her stance. The corners stay still.\n\nHard afternoon light stands over the yard, and the hanging chains carry small bright points. The shine gathers at the grey wolf ear above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO08",
    title: "텍사스 원작 08 · 사무실 셔츠 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the records floor at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey office shirt with the sleeves turned and a black waistcoat. She reaches for a box on the high shelf with one arm lifted.\n\nHer mouth stays wide and easy; her chin hangs just under centre; her eyes keep a private focus.\n\nA records room with steel shelves running to the ceiling and a ladder on its rail, a stack of folders left open on the floor between her and the light. The backdrop reads plain and soft.\n\nA hanging strip light runs the aisle in a narrow band. The folder covers hold a faint shine. The glow settles on the grey wolf ears on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO09",
    title: "텍사스 원작 09 · 여행 재킷 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the tarmac, the pump base at her hip carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black travel jacket with amber seams and a leather satchel over one shoulder. She fills the tank with one hand steady on the nozzle.\n\nHer mouth settles into a grave set, chin turns from the view, eyes stay level and clear.\n\nA roadside stop with the pumps lit and a low building behind the lot. A petrol can standing by the pump, behind her stance; the backdrop falls off plain.\n\nCanopy light falls in a white square on the tarmac; the pump glass keeps a thin bright edge. A bright line runs along the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO10",
    title: "텍사스 원작 10 · 우비 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the wet boards beneath them, the wet boards at her boots carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black rain coat with a deep hood over grey boots. She stands at the dock edge with the hood down at her neck.\n\nHer mouth draws in on a breath, her chin tips toward the glow, and her eyes hold the foreground.\n\nA dock where the rain sheets off the warehouse and the water slaps at the pilings, a crate stacked under the eaves at her forward edge. The frame holds its air.\n\nRain greys the whole dock to one tone. The standing water holds the warehouse shape, and the shine gathers at the pointed ear in her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO11",
    title: "텍사스 원작 11 · 작업 앞치마 · LoRA 0.5",
    category: "텍사스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the shelf above carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey work apron over a black shirt with the sleeves rolled. She wipes her hands on the apron and looks along the bench.\n\nHer mouth parts on a caught answer; her chin eases down a touch; her eyes settle on the distance.\n\nA workshop of steel benches with engine parts sorted into trays along the wall, a socket wrench left in an oil tray in the soft foreground. The far field stays open.\n\nBench lamps throw a warm cone over each tray; the steel bench keeps a wet shine. The light catches the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO12",
    title: "텍사스 원작 12 · 연무복 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bare boards at the bottom, with the rafter above giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black practice coat belted at the waist with grey wraps at her hands. She turns a slow step and cuts the air with an empty hand.\n\nHer mouth opens around a slow word, her chin hangs just under centre, and her eyes rest on the near edge.\n\nA practice hall of bare boards with wooden posts set in a line down the middle. A wooden practice blade set against the wall, in the soft foreground; depth thins out behind her.\n\nDaylight falls through the high slats in long bars; the polished boards answer in a soft band. The light catches the pointed ear in her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO13",
    title: "텍사스 원작 13 · 이브닝 수트 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the dark stone; the chair back at her hip fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black evening suit with a satin lapel and a grey satin tie. She stands at the chair with one hand on its back.\n\nHer mouth eases toward a smile, chin tips back slightly, eyes lower beneath the lashes.\n\nA hall of dark stone with the tables set and the lamps banked low at the walls. A folded programme lying on a chair, past her near arm. The air clears above her.\n\nLamp light pools low along the walls, and the dark stone keeps a warm band. The highlight rests on the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO14",
    title: "텍사스 원작 14 · 그레이 니트 · LoRA 0.5",
    category: "텍사스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the window bar at her hip carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey knit sweater over a black skirt and dark tights. She sits at the window bar with both hands around the cup.\n\nHer mouth keeps a cool curve, chin tucks toward her collarbone, eyes rest past her shoulder.\n\nA small cafe with a window bar and the machines warming behind the counter, a folded newspaper left on the window bar within reach of her hand. The distance stays pale.\n\nMorning daylight fills the window in a soft sheet, and the window bar keeps a thin bright edge. The shine gathers at the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO15",
    title: "텍사스 원작 15 · 검은 셔츠 · LoRA 0.5",
    category: "텍사스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the parapet at her waist fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black shirt buttoned high with grey trousers and a thin belt. She rests her hands on the parapet and looks down the grid.\n\nHer mouth stays quietly closed, chin sets with her jaw, eyes flick aside and back.\n\nA rooftop with a low parapet and the city grid running away in amber lines. A coiled wire left at the parapet corner, in the soft foreground. The overhead band stays quiet.\n\nCity light rises in amber and leaves the roof dark. The mast wire keeps a silver point. The light catches the grey wolf ear above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASO16",
    title: "텍사스 원작 16 · 은회색 드레스 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the lounge carpet; the counter edge at her hip fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA silver grey dress with a high neck and a black sash. She leans on the counter with one elbow resting on the stone.\n\nHer mouth opens once and closes, chin tips back slightly, eyes stay grey and even.\n\nA lounge of deep chairs with a stone counter and low lights over the bar. A folded napkin set on the counter, at her forward edge; headroom opens wide.\n\nLow lamps warm the lounge from the counter, while the dark stone keeps a long amber line. The glow settles on the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-TEXASB01",
    title: "텍사스 전투 01 · 쌍검 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the broken road; the rubble at her boots fixes the camera height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nHer black courier jacket with the collar up over a grey shirt. She draws both blades and settles into a low guard.\n\nHer mouth keeps a dry corner while her chin draws back a half inch and her eyes narrow at the outside corner.\n\nA ruined street where the shop fronts stand open and the rubble spills into the road. A cracked sign lying face up in the rubble, past her near arm. Clear air holds the upper frame.\n\nGrey light falls through the dust in long shafts; the wet rubble carries a thin shine. The brightest edge falls on the wolf ear above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB02",
    title: "텍사스 전투 02 · 검우 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet road, the sign stack above carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black coat cut short with amber seams and grey wraps at her hands. She lifts one blade and a rain of sword light falls down the street.\n\nHer mouth stays gravely still, her chin presses into her fingers, and her eyes ease into calm.\n\nA neon street with the signs stuttering and the rain coming down hard. A fallen sign panel lying in the gutter, at the frame edge near her. Clear air holds the upper frame.\n\nNeon spills amber across the flooded road. The puddles break the signs into colour. The brightest edge falls on the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB03",
    title: "텍사스 전투 03 · 돌진 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the yard concrete at the bottom, with the pallet edge at her hip giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey tactical jacket with the sleeves pushed to the elbow and a black belt. She launches forward and drives a shoulder through the wreck of the camp.\n\nHer mouth holds a private humour, chin rises with a breath, eyes hold the foreground.\n\nA loading yard with the trucks parked crooked and the crates split across the concrete, a broken crate lying across the yard beyond the frame corner. A still band sits overhead.\n\nYard floods throw a hard white light across the concrete. The truck glass flashes with each pass, and the light catches the soft ear at the top of her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB04",
    title: "텍사스 전투 04 · 참격 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the torn carpet, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nHer grey suit with the jacket gone and the shirt sleeves torn at one cuff. She steps through the split table and cuts a wide arc with one blade.\n\nHer mouth curves with old patience, chin eases down a touch, eyes keep a slow watch.\n\nA meeting room with the table split and the chairs scattered to the wall. A broken chair lying on its side, near her trailing hand. Clear air holds the upper frame.\n\nOne ceiling panel still burns above the table, and the split table keeps a long white edge. A bright line runs along the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB05",
    title: "텍사스 전투 05 · 방어 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the steel grating at the bottom, with the girder above giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black battle coat with grey plates strapped at the forearms. She sets one blade across her guard and takes the blow on the flat.\n\nHer mouth sets with quiet weight, chin stays square to the view, eyes stay grey and even.\n\nA steel catwalk over a flooded basin with the girders close above the walk, a loose bolt lying on the grating near her trailing hand. The backdrop reads plain and soft.\n\nFloodlights cut up through the grating in bars. The wet rail carries a thin white line, and the light pools on the pointed ear in her black hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB06",
    title: "텍사스 전투 06 · 야습 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the factory floor at the bottom, with the broken roof above giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA black hooded coat with the hood thrown back and a grey shirt beneath. She drops from the machine frame with both blades already moving.\n\nHer mouth holds a knowing curl; her chin turns from the view; her eyes hold a dry amusement.\n\nA disused factory with the machinery stopped and the roof open to the night, a bent pipe lying across the floor at her forward edge. The air clears above her.\n\nOne lamp still burns over the silent line. The stopped machines keep a dull sheen, and the rim of it finds the grey wolf ears on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB07",
    title: "텍사스 전투 07 · 피격 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the scorched concrete at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nHer black jacket scorched along one sleeve and the grey shirt grey with dust. The blast throws her across the concrete and she rolls to one knee.\n\nHer mouth lifts at one corner and her chin rests low at her neck; her eyes stay open and still.\n\nA loading yard where the truck stands burning and the crates are scattered wide. A scorched crate lying open on the concrete, near her trailing hand; the frame keeps its margin.\n\nFire from the truck lights the yard in a low red, while the wet concrete carries red points of it. The light pools on the grey ears at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-TEXASB08",
    title: "텍사스 전투 08 · 필살 · LoRA 0.5",
    category: "텍사스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "텍사스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, texas, arknights, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the roof deck, the night sky above carrying the lens height.\n\nAn anime illustration of Texas, a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her. A slim upright frame with narrow shoulders. The wolf ears on top of her head are her own signature pieces on every card. She is Texas from Arknights. Her palette stays black, grey and amber. 1.2::a narrow face, golden-amber eyes and grey wolf ears stay exactly the same::\n\nA grey suit with the tie gone and the collar open. She brings both blades overhead and the air splits in a wide amber arc.\n\nHer mouth rests flat and plain; her chin keeps its own height; her eyes stay level and clear.\n\nA rooftop terrace with the planters overturned and the city standing black beyond. A snapped planter lying on the deck, near her trailing hand; the upper frame keeps its air.\n\nCity light climbs from below and leaves the roof cold, and the wet deck holds a pale sheet of it. The light catches the grey wolf ears on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "이 멋진 세계에 축복을!",
    anime: [
  {
    id: "KA-V111-WIZO01",
    title: "위즈 원작 01 · 마도구점 앞치마 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 35mm lens, framing from the crown of her head to the middle of her thigh; the shelf rail above fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA chestnut shop dress under a bone white apron with the ties crossed at her back. She wipes the counter down with a cloth.\n\nHer mouth opens once and closes; her chin tucks toward her collarbone; her eyes slide toward the glow.\n\nA magic item shop with shelves of bottles behind a long wooden counter. A price card propped against a jar, within reach of her hand; the backdrop keeps quiet.\n\nLamp light warms the counter from one side. The bottle glass holds small bright points, and the light pools on the silver brooch at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO02",
    title: "위즈 원작 02 · 상점 원피스 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the shelf above carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA chestnut wool dress with a bone white collar and a blue button line. She stands by the stove with her hands out to the heat.\n\nHer mouth curves and stays closed; her chin stays square to the view; her eyes settle into the shade.\n\nA back room stacked with crates and a small stove warming one corner, a ledger left open beside the stove in the soft foreground. The top band stays open.\n\nStove light flickers low across the room; the ledger pages keep a warm tone. The light catches the silver pin at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO03",
    title: "위즈 원작 03 · 마법사 로브 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone floor at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA long blue robe with a bone white sash and chestnut embroidery at the hem. She turns a page with one finger marking her place.\n\nHer mouth draws in on a breath, her chin stays square to the view, and her eyes rest on the near edge.\n\nA library of tall shelves where the books are chained and a ladder leans at the end. A chained tome lying open on a stand, behind her stance. Clear air holds the upper frame.\n\nA lamp on the stand throws a narrow gold cone, and the chained covers keep a dull shine. The shine gathers at the silver brooch at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO04",
    title: "위즈 원작 04 · 겨울 망토 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed snow, the snow at her boots carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA heavy blue cloak over a chestnut dress with a bone white fur collar. She walks the street with the cloak gathered at her throat.\n\nHer mouth curves at a passing thought, chin lifts toward the light, eyes narrow with interest.\n\nA village street under snow with the roofs loaded and the lamps burning yellow. A snow covered barrel beside a door, beyond the frame corner. The upper reach stays empty.\n\nLamp light sifts through the falling snow. The snow holds the glow in a wide soft field, and the shine gathers at the brooch above her collar line. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO05",
    title: "위즈 원작 05 · 여행 코트 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the pale paving; the ledge top at her hip fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue travelling coat with a chestnut belt and bone white stitching. She checks the map against the street with one hand raised.\n\nHer mouth curves with old patience, her chin turns to the far side, and her eyes stay grey and even.\n\nA city street of pale stone where the arches run along the shop fronts, a folded timetable left on a stone ledge at the frame edge near her. The distance reads faint.\n\nMorning daylight comes down the street in a long wash, and the arch shadow cuts it into bands. The rim of it finds the small brooch at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO06",
    title: "위즈 원작 06 · 카페 앞치마 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the shelf edge above carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA bone white cafe apron over a blue shirt and a dark skirt. She pours tea at the window bar with both hands steady.\n\nHer mouth eases toward a smile while her chin turns from the view and her eyes rest unblinking.\n\nA tea house with a window bar and the kettles set on a warming shelf, a small kettle left steaming on the shelf between her and the light. The background lies flat.\n\nDaylight fills the window in a soft sheet. The window bar keeps a thin bright edge, and the glow settles on the silver clasp at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO07",
    title: "위즈 원작 07 · 검은 예복 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the hall boards at the bottom, with the lamp line above giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA black formal dress with a bone white lace collar and blue beads. She stands at the table with one hand on the chair back.\n\nHer mouth tightens near the middle and her chin keeps a quiet level; her eyes rise to meet the view.\n\nA guild hall with long tables dressed in cloth and the lamps hung down the middle. A folded programme set on a plate, beyond the frame corner; the far field stays open.\n\nLamp light pools along the tables in a warm run. The cloth keeps a soft glow. A bright line runs along the silver clasp at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO08",
    title: "위즈 원작 08 · 파티 드레스 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 50mm lens, framing from the crown of her head to the middle of her thigh; the curtain rod above fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA deep blue evening gown with a bone white bodice and a chestnut shawl. She sits in the chair with the shawl loose over her arms.\n\nHer mouth thins toward the edge while her chin swings past the centre and her eyes follow the glow down.\n\nA parlour of tall windows with the curtains tied and a low table of cups between the chairs. A teacup set down on a saucer, behind her stance; headroom opens wide.\n\nAfternoon daylight fills the parlour from the tall glass. The round table holds a pale disc of it. The light catches the brooch above her collar line. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO09",
    title: "위즈 원작 09 · 체스트넛 니트 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, an 85mm lens, framing from the top of her hair to the middle of her thigh; the shelf lamp above fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA chestnut knit sweater over a long blue skirt. She stands at a desk with one hand resting on the closed cover.\n\nHer mouth eases into a small curve, chin sets with her jaw, eyes rest unblinking.\n\nA small library with reading desks and the shelves standing in low rows, a bookmark left on a closed book near her trailing hand. Clear air holds the upper frame.\n\nDesk lamps warm the room in separate pools, while the shelved spines carry a soft colour. The shine gathers at the small brooch at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO10",
    title: "위즈 원작 10 · 우비 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the wet boards at her boots giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue rain cape with the hood up over a chestnut dress. She waits under the awning with the cape dripping at the hem.\n\nHer mouth holds a stubborn set; her chin turns to the far side; her eyes hold a long watch.\n\nA harbour where the rain comes off the water and the masts knock together, a crate stacked under the awning past her near arm. The frame keeps its margin.\n\nRain greys the harbour to one flat tone, while the standing water holds the mast shapes. A bright line runs along the silver brooch at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO11",
    title: "위즈 원작 11 · 마을 원피스 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the meadow grass at the bottom, with the grass at her shoes giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA bone white day dress with blue trim and a chestnut belt. She walks the path with a hand shading her eyes.\n\nHer mouth holds an even line and her chin hangs just under centre; her eyes warm by a degree.\n\nA meadow path that runs between low hedges toward a line of trees, a basket set down in the grass, a pace to her left. The backdrop holds its distance.\n\nOpen daylight lies across the field in a wide band, and the wet grass carries a pale sheen. The highlight rests on the brooch above her collar line. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO12",
    title: "위즈 원작 12 · 약초 작업복 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the bench edge at her hip giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA chestnut work dress with a bone white apron and soil on her sleeves. She kneels at a bed and sets a seedling in place.\n\nHer mouth stays quiet through the moment and her chin stays proud and high; her eyes soften at the rim.\n\nA walled herb garden with the beds laid in rows and a low bench at the end. A trowel stuck upright in the soil, at her forward edge. The frame keeps its margin.\n\nSoft light falls into the garden from above. The wet leaves hold a clean shine. The highlight rests on the small brooch at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO13",
    title: "위즈 원작 13 · 숄 차림 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the window ledge at her hip giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue shawl wrapped over a bone white blouse and a chestnut skirt. She stands at the door with one hand on the frame.\n\nHer mouth drops a little at the corner, chin keeps a quiet level, eyes settle low and firm.\n\nA shop front where the sign hangs crooked and the display window stands lit. A folded notice pinned by the door, at the frame edge near her; a wide margin sits overhead.\n\nShop light spills across the step in a warm rectangle. The display glass gives back the street. A bright line runs along the brooch above her collar line. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO14",
    title: "위즈 원작 14 · 연구 로브 · LoRA 0.5",
    category: "위즈",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the vessel shelf above carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA bone white research robe with blue lining and a chestnut cord at the waist. She writes at the desk with her free hand steady on the page.\n\nHer mouth presses into a firm seam while her chin rests low at her neck and her eyes narrow with interest.\n\nA study with a desk of open notes and a stand of glass vessels along the wall. A stoppered vial left on the desk, behind her stance. Depth thins out behind her.\n\nA desk lamp throws one warm cone over the notes, and the glass vessels catch small points of it. The highlight rests on the silver pin at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO15",
    title: "위즈 원작 15 · 축제 드레스 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the lantern line above giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA chestnut festival dress with blue ribbons at the shoulders. She turns between the stalls with the skirt swinging.\n\nHer mouth lifts at one corner; her chin draws back a half inch; her eyes keep a measured distance.\n\nA square of stalls with lanterns strung between the roofs and a stage standing at the end, a paper lantern set down on a stall at the frame edge near her. Clear air holds the upper frame.\n\nLantern light warms the square from end to end, while the cobbles keep a soft colour. A bright line runs along the brooch at her neckline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZO16",
    title: "위즈 원작 16 · 겨울 원피스 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the packed snow; the bench top at her hip fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA bone white winter dress under a blue cape with a chestnut clasp. She walks the wall with the cape drawn close.\n\nHer mouth warms by slow degrees; her chin drops in a thought; her eyes hold the lens calm.\n\nA wall walk under snow with the crenellations running ahead and the valley below, a snow covered bench set into the wall behind her stance. The top band stays open.\n\nLow winter light stretches along the wall, while the snow holds a long pale band. The glow settles on the silver brooch at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-WIZB01",
    title: "위즈 전투 01 · 얼음 창 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the deep snow, the branch line at her hip carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nHer blue robe with the sash pulled tight and the hood back. She raises one hand and a spear of ice forms above her palm.\n\nHer mouth opens on half a breath; her chin turns half toward the frame; her eyes hold a steady line.\n\nA frozen forest where the branches carry ice and the snow lies unbroken, a fallen branch sheathed in ice within reach of her hand. Open air sits over her.\n\nCold light comes down through the ice in a pale blue, while the ice keeps a white glare. The shine gathers at the brooch at her neckline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB02",
    title: "위즈 전투 02 · 번개 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the open roof above carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA bone white battle robe with blue seams and the sleeves bound at the wrist. She lifts her staff and lightning walks down the tower wall.\n\nHer mouth keeps its own counsel and her chin angles off the vertical; her eyes settle low and firm.\n\nA ruined tower where the stair is broken and the sky shows through the roof. A cracked bell lying on its side, at the frame edge near her. Open air sits over her.\n\nStorm light flashes through the broken roof; the wet stone throws it back in white. The brightest edge falls on the brooch above her collar line. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB03",
    title: "위즈 전투 03 · 지팡이 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rune floor at the bottom, with the stone rim at her hip giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nHer chestnut dress under a blue mantle with the staff held two handed. She plants the staff and the runes brighten around her feet.\n\nHer mouth keeps a cool curve, chin drops in a thought, eyes stay grey and even.\n\nA stone circle where the runes are cut into the floor and the mist stands at the edge, a cracked stone lying off the ring past her near arm. The upper reach stays empty.\n\nThe runes give off a cold blue light from below. The mist takes the colour and spreads it, and the light pools on the brooch at her neckline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB04",
    title: "위즈 전투 04 · 빙결 장벽 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the frozen ground at the bottom, with the arch above giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue battle coat with the collar high and a bone white glove on one hand. She drives the staff down and a wall of ice rises across the gate.\n\nHer mouth keeps a dry corner, her chin turns toward her shoulder, and her eyes stay dark and level.\n\nA gate yard where the doors stand open and the frozen ground rings underfoot. A splintered shield lying by the gate, just past her knee. A wide margin sits overhead.\n\nGate torches burn low and the frost takes their colour. The ice sheet carries a long orange line, and the glow settles on the silver pin at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB05",
    title: "위즈 전투 05 · 생기 흡수 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the soft moss; the moss at her boots fixes the camera height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nHer black formal dress with the lace collar and the sleeves pushed back. She extends one hand and pale threads draw toward her palm.\n\nHer mouth settles into a quiet set while her chin stays proud and high and her eyes slide toward the glow.\n\nA wood where the trunks stand black and the ground gives off a faint mist. A broken staff lying in the moss, behind her stance. The depth behind her softens.\n\nA pale glow rises from the ground itself. The mist holds it in a low sheet, and the shine gathers at the silver pin at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB06",
    title: "위즈 전투 06 · 서리 폭풍 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the black ice, the ice at her boots carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue cloak over the bone white robe with the hood thrown back. She turns both palms out and frost spirals across the lake.\n\nHer mouth melts into a short laugh, chin rests low at her neck, eyes stay level and clear.\n\nA frozen lake where the surface cracks in long lines and the far shore is lost in haze, a fishing hole cut in the ice within reach of her hand. The frame keeps its margin.\n\nCold light comes off the ice in a flat white; the open water keeps a dark shine. The shine gathers at the silver clasp at her collar edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB07",
    title: "위즈 전투 07 · 피격 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the shelf edge at her hip carrying the lens height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nHer chestnut dress torn at one sleeve and the apron grey with dust. A blast throws her back against the wall and she catches the staff before it falls.\n\nHer mouth rests flat and plain and her chin comes up on the inhale; her eyes keep a measured distance.\n\nA shop row where the fronts have fallen in and the shelves lie across the street. A shattered jar lying in the rubble, behind her stance; the backdrop falls off plain.\n\nFire behind the dust gives a low orange light. The glass on the paving takes red points, and the highlight rests on the silver brooch at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-WIZB08",
    title: "위즈 전투 08 · 필살 · LoRA 0.5",
    category: "위즈",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "위즈",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, wiz, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the frozen plain at the bottom, with the pale sky above giving the lens its height.\n\nAn anime illustration of Wiz, a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar. A soft tall frame with a narrow waist. The silver brooch at her collar is her own signature piece on every card. She is Wiz from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays chestnut, bone white and blue. 1.2::an oval face, dark brown eyes and long brown waves over one eye stay exactly the same::\n\nA blue robe with the sash loose and both gloves drawn tight. She lifts the staff overhead and the air freezes into a wide bright ring.\n\nHer mouth stays firm and forward and her chin swings past the centre; her eyes ease into calm.\n\nAn open plain of ice with the wind cutting across it and the sky pale above, a frozen banner standing in the ice, a pace to her left. The far field stays open.\n\nThe whole plain throws the pale sky back upward. The ice sheet runs bright to the horizon. The highlight rests on the brooch at her neckline. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSO01",
    title: "다크니스 원작 01 · 성기사 갑옷 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the flagstones, the gate arch above carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA full suit of silver plate with a blue tabard over the breastplate and black straps at the sides. She stands at the gate with one gauntlet resting on her belt.\n\nHer mouth curves at a passing thought; her chin lifts toward the light; her eyes stay dark and level.\n\nA city gate of pale stone with the doors standing open and the flags hanging slack, a spear rack set against the gate wall, a pace to her left. The backdrop keeps quiet.\n\nOpen daylight falls through the arch in a wide band. The gate iron keeps a dull shine. The brightest edge falls on the ribbon at her high ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO02",
    title: "다크니스 원작 02 · 갑옷과 망토 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wall stone; the crenel edge at her waist fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA silver plate with a black cloak hung from the shoulders and a blue lining. She walks the wall with the cloak pulling at her shoulders.\n\nHer mouth settles into a quiet set; her chin rests on her knuckles; her eyes lower beneath the lashes.\n\nA wall walk above the town with the crenellations running to the corner tower, a coil of rope left at the wall foot just past her knee. The overhead band stays quiet.\n\nWind-driven daylight crosses the wall in long passes; the plate keeps a cold white sheen. The light catches the black hair ribbon at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO03",
    title: "다크니스 원작 03 · 흉갑 차림 · LoRA 0.5",
    category: "다크니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the shield stack at her hip carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA silver breastplate over a padded black coat with blue cords at the waist. She kneels by the fire with her gauntlets set on her knees.\n\nHer mouth stays quietly closed, her chin tips back slightly, and her eyes narrow at the outside corner.\n\nA camp of tents pitched in rows with the cooking fires banked along the path. A stacked shield lying by the tent line, at her forward edge; the upper frame keeps its air.\n\nCampfire light warms the tents from the ground up. The mail rings carry small points of it. The highlight rests on the black hair ribbon at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO04",
    title: "다크니스 원작 04 · 어깨 판금 · LoRA 0.5",
    category: "다크니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the blade rack above carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nSilver pauldrons with black leather beneath and a blue sash at the hip. She lifts a blade from the rack and tests its edge with a thumb.\n\nHer mouth lifts at one corner, her chin tips toward the glow, and her eyes stay fixed and sure.\n\nAn armoury with racks of blades along the walls and a table of mail laid out. A leather strop hanging from the rack, at the frame edge near her; the top of the picture stays bare.\n\nA lamp over the table lights the steel in a warm band, while the blades answer in thin lines. The highlight rests on the black ribbon in her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO05",
    title: "다크니스 원작 05 · 가죽 안감 조끼 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed earth, the packed earth at her boots carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black padded arming jacket with blue stitching and silver buckles. She plants her feet and swings a practice blade into the post.\n\nHer mouth holds a knowing curl and her chin tucks toward her collarbone; her eyes settle into the shade.\n\nA training yard of packed earth with the posts standing in a wide ring. A wooden bucket left by the post, between her and the light; the top band stays open.\n\nHard afternoon light stands over the yard. The post wood holds a dry shine, and the light catches the ribbon at her high ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO06",
    title: "다크니스 원작 06 · 기사 훈련복 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the bare boards; the beam above fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA heavy black gambeson with blue trim and a plain leather belt. She works through a slow guard change in the empty hall.\n\nHer mouth opens around a slow word and her chin hangs just under centre; her eyes keep a measured distance.\n\nA hall of bare boards with the weapon stands pushed to the walls and the beams overhead. A wooden buckler set against the wall, at the frame edge near her; the corners stay still.\n\nDaylight falls through the high slats in long bars, and the polished boards answer in a soft band. The light pools on the ribbon band at the crown of her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO07",
    title: "다크니스 원작 07 · 귀족 드레스 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the hall carpet at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA deep blue noble gown with black lace at the sleeves and a golden sash. She stands by the table with her hands folded.\n\nHer mouth turns down at the far end while her chin keeps its own height and her eyes hold a steady line.\n\nA manor hall with a long carpet and the portraits hung in a row along one wall. A folded letter resting on a side table, past her near arm; depth thins out behind her.\n\nLamp light warms the hall from the far end, and the polished floor keeps a long amber band. The rim of it finds the black ribbon in her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO08",
    title: "다크니스 원작 08 · 귀족 예복 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the chapel stone; the stone at her heels fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black court dress with blue panels and a golden chain at the collar. She stands at the rail with the prayer book closed under her hand.\n\nHer mouth stays firm and forward, chin turns to the far side, eyes keep a slow watch.\n\nA small chapel of pale stone with the pews set in two rows and a tall window at the end. A folded stole left on the pew, beyond the frame corner. Open air sits over her.\n\nColoured daylight falls from the tall window across the aisle, and the stone keeps a soft colour. The glow settles on the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO09",
    title: "다크니스 원작 09 · 승마복 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the yard sand beneath them, the rail top at her waist carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black riding habit with a blue collar and tall leather boots. She stands at the rail with one glove held in the other hand.\n\nHer mouth stays level and shut while her chin turns toward her shoulder and her eyes follow the glow down.\n\nA stable yard of pale sand with the stalls open and a saddle set on the rail. A curry comb left on the rail, in the soft foreground. Clear air holds the upper frame.\n\nClear light falls across the yard from the open end, while the rail keeps a thin white line. A bright line runs along the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO10",
    title: "다크니스 원작 10 · 겨울 망토 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the packed snow; the tower roof above fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black winter cloak over the silver plate with a blue hood. She walks the wall with the cloak drawn against the wind.\n\nHer mouth keeps a dry corner while her chin stays gently back and her eyes turn aside and return.\n\nA castle wall under snow with the towers standing dark against the sky. A snow covered brazier at the wall corner, in the soft foreground; the distance reads faint.\n\nLow winter light stretches along the wall walk, while the plate holds a pale cold band. The shine gathers at the ribbon above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO11",
    title: "다크니스 원작 11 · 여행 갑옷 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the road stone at the bottom, with the rock face above giving the lens its height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA silver plate cut short with a blue travel cloak and a black pack. She pauses on the road with one hand flat against the rock.\n\nHer mouth holds an even line, chin keeps a slight angle, eyes turn aside and return.\n\nA mountain road where the rock rises on one side and the drop opens on the other. A coil of rope set down against the rock, beyond the frame corner; the far field stays open.\n\nHigh daylight comes across the ridge in a clear band; the wet stone carries a grey shine. The rim of it finds the ribbon above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO12",
    title: "다크니스 원작 12 · 성전 예복 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the marble floor; the vault above fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA blue ceremonial tabard over the plate with golden braid at the edge. She walks the aisle with her helm carried under one arm.\n\nHer mouth warms by slow degrees, her chin rises with a breath, and her eyes harden for a moment.\n\nA cathedral nave with the columns running down the aisle and the altar far ahead, a tall candle set in an iron stand at the frame edge near her. Headroom opens wide.\n\nTall candles gather their light around the altar and fade down the nave. The marble holds a long soft band, and the highlight rests on the ribbon above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO13",
    title: "다크니스 원작 13 · 대장간 앞치마 · LoRA 0.5",
    category: "다크니스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the anvil top at her hip fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black smith apron over a blue tunic with the sleeves rolled. She turns a piece of plate over with a pair of tongs.\n\nHer mouth lifts toward a reply, her chin tucks toward her collarbone, and her eyes turn toward the sound.\n\nA forge where the coals glow and the tools hang in a row above the anvil, a hammer resting on the anvil at her forward edge. The backdrop falls off plain.\n\nForge light throws a low orange across the shop; the anvil face keeps a hot shine. The light pools on the ribbon above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO14",
    title: "다크니스 원작 14 · 마을 원피스 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the fountain head above carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA blue day dress with a black vest and a golden clasp at the waist. She crosses the square with a basket on one arm.\n\nHer mouth presses into a firm seam, chin swings past the centre, eyes harden for a moment.\n\nA market square with the stalls folded for the evening and the fountain running. A folded awning canvas piled by a stall, by her rear foot. The depth behind her softens.\n\nThe last daylight lies across the square in one band; the wet cobbles keep a soft colour. The rim of it finds the ribbon at her high ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO15",
    title: "다크니스 원작 15 · 축제 의상 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the stall board at her waist fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA blue festival dress with black ribbon at the waist and golden trim. She pauses at a stall with one hand on the board.\n\nHer mouth settles into a grave set, her chin lifts to the far corner, and her eyes hold the lens calm.\n\nA street of stalls with the lanterns lit and the music carrying from the square. A paper mask set down on a stall, by her rear foot; a wide margin sits overhead.\n\nLantern light warms the street from above; the stall boards keep a warm tone. A bright line runs along the ribbon at her high ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSO16",
    title: "다크니스 원작 16 · 검술 연무복 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the flagstones, the flagstones at her boots carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA black practice coat with blue wraps at the hands and a silver collar pin. She works a slow cut through the empty courtyard.\n\nHer mouth tips up at one side; her chin rests low at her neck; her eyes rest past her shoulder.\n\nAn inner courtyard of pale flagstones with the arcade running around it. A practice sword laid across a stone bench, beyond the frame corner; a broad margin opens upward.\n\nDaylight falls into the courtyard in a clean square, and the arcade shadow cuts it at the edge. The rim of it finds the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-DARKNESSB01",
    title: "다크니스 전투 01 · 대검 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the torn road; the torn road at her boots fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nHer silver plate with the tabard torn at one edge and the gauntlets strapped tight. She swings the greatsword down and the road splits under it.\n\nHer mouth holds a private humour while her chin keeps a slight angle and her eyes stay fixed and sure.\n\nA gate yard where the doors stand broken and the road beyond is torn up. A broken spear lying across the road, a pace to her left; the top of the picture stays bare.\n\nGrey daylight comes through the broken arch; the wet road carries a dull band. The shine gathers at the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB02",
    title: "다크니스 전투 02 · 방패 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken ground at the bottom, with the shield rim at her hip giving the lens its height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nHer plate with the black cloak cut short and a blue shield on one arm. She sets the shield and takes a charge on the boss.\n\nHer mouth thins toward the edge; her chin lifts a degree off her collar; her eyes hold the lens calm.\n\nA wall foot where the stones have come loose and the ground is strewn with them. A splintered lance lying in the rubble, within reach of her hand; the frame keeps its margin.\n\nTorchlight from the wall falls in a low orange. The loose stones carry red points. The shine gathers at the ribbon at her high ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB03",
    title: "다크니스 전투 03 · 돌격 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the trodden grass at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA stained silver plate with the blue tabard flying and the cloak streaming back. She charges through the wreck of the camp with her shoulder leading.\n\nHer mouth curves and stays closed; her chin turns half toward the frame; her eyes carry a quiet weight.\n\nA camp in ruins with the tents collapsed and the fires scattered across the path. A fallen tent pole lying across the path, by her rear foot. The corners stay still.\n\nFire behind the smoke gives a low orange light. The wet ground carries small points of it, and a bright line runs along the black ribbon in her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB04",
    title: "다크니스 전투 04 · 참격 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the corridor stone at the bottom, with the corridor stone at her boots giving the lens its height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nHer plate with one pauldron gone and the blue sash cut loose. She cuts across the corridor and the air rings on the blade.\n\nHer mouth stays gravely still while her chin draws back a half inch and her eyes stay grey and even.\n\nA castle corridor where the doors stand open and the tapestries hang torn. A torn tapestry lying across the floor, behind her stance; the top edge stays calm.\n\nTorchlight runs the corridor in uneven passes. The plate takes a warm edge, and the brightest edge falls on the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB05",
    title: "다크니스 전투 05 · 방어 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the bridge stone; the sky above fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA battered silver plate with the blue tabard wrapped once around one arm. She braces behind the shield and holds the bridge line.\n\nHer mouth parts on a caught answer, chin rests on her knuckles, eyes turn aside and return.\n\nA stone bridge where the parapet is broken and the river runs grey below. A broken parapet stone lying on the deck, beyond the frame corner; the upper frame keeps its air.\n\nGrey daylight comes off the river and up the bridge, and the wet parapet keeps a dull band. The highlight rests on the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB06",
    title: "다크니스 전투 06 · 수호 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the road dirt, the gate beam above carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA worn silver plate with the cloak tied at the waist and the helm under one arm. She plants herself in the gateway and raises the blade crosswise.\n\nHer mouth stays cut and still; her chin eases down a touch; her eyes stay wide and calm.\n\nA village entrance where the gate stands open and the houses line the road beyond, a fallen cart laid across the road within reach of her hand. The top edge stays calm.\n\nLate daylight comes down the road in a long wash, while the gate iron holds a thin line. The brightest edge falls on the black ribbon in her ponytail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB07",
    title: "다크니스 전투 07 · 피격 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the fallen stone, the fallen stone at her boots carrying the lens height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nHer plate dented at the shoulder and the tabard grey with dust. A blow turns her across the breach and she comes up on one knee.\n\nHer mouth settles into a quiet line, her chin presses into her fingers, and her eyes hold the foreground.\n\nA wall breach where the stones have fallen outward and the dust hangs in the air. A cracked shield lying in the breach, a pace to her left; a broad margin opens upward.\n\nDust dims the daylight to a flat grey. The broken plate carries a dull sheen, and the rim of it finds the black hair ribbon at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-DARKNESSB08",
    title: "다크니스 전투 08 · 필살 · LoRA 0.5",
    category: "다크니스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "다크니스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, darkness, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the flagstones; the banner pole at her hip fixes the camera height.\n\nAn anime illustration of Darkness, a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown. A tall straight frame with broad shoulders. The black hair ribbon at her crown is her own signature piece on every card. She is Darkness from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays golden blonde, black and blue. 1.2::an oval face, blue eyes and a high blonde ponytail stay exactly the same::\n\nA polished silver plate over a black padded coat with the blue tabard bright and both gauntlets drawn tight. She lifts the greatsword overhead and brings it down with both hands.\n\nHer mouth narrows into a line and her chin turns from the view; her eyes stay wide and calm.\n\nA cathedral square with the flagstones swept and the banners standing in a ring. A dropped banner lying across the stones, past her near arm; the far depth drops away.\n\nOne break in the clouds throws a bright column on the square; the swept stone holds a white band. The light pools on the black tie above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-AQUAO01",
    title: "아쿠아 원작 01 · 여신의 예복 · LoRA 0.5",
    category: "아쿠아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the counter edge at her waist carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white goddess dress with blue trim and a golden sash at the waist. She leans on the counter with a quill in one hand.\n\nHer mouth presses thin and level and her chin tucks toward her collarbone; her eyes hold the far corner.\n\nA guild hall with a long reception counter and the quest boards standing behind it, a stamp pad left open on the counter within reach of her hand. The backdrop falls off plain.\n\nOverhead light comes down in a broad white wash, while the counter top keeps a pale sheen. The shine gathers at the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO02",
    title: "아쿠아 원작 02 · 여신 망토 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the lakeside path; the path at her shoes fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nThe bone white dress under a pale blue cloak with a golden clasp. She walks the bank with the cloak settling behind her.\n\nHer mouth turns with long patience; her chin angles off the vertical; her eyes stay fixed and sure.\n\nA lakeside path where the water lies flat and the reeds stand along the bank. A small rowboat tied at the post, near her trailing hand; the backdrop falls off plain.\n\nOpen daylight lies across the water in a wide band. The lake returns it in a pale sheet. The glow settles on the hair ornament on top of her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO03",
    title: "아쿠아 원작 03 · 사제 예복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the church stone at the bottom, with the stone at her shoes giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA blue priest vestment with the stole crossing in bone white and golden thread at the hem. She stands at the altar with both hands folded.\n\nHer mouth holds a private humour, her chin presses into her fingers, and her eyes settle into a stare.\n\nA small church with the pews set in rows and a plain altar at the far end, a hymn book left open on a pew, a pace to her left. The distance stays pale.\n\nDaylight comes through the narrow windows in soft bands, while the polished pews keep a warm tone. The shine gathers at the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO04",
    title: "아쿠아 원작 04 · 길드 제복 · LoRA 0.5",
    category: "아쿠아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the desk edge at her waist giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white guild shirt with a blue vest and a short dark skirt. She stands at the desk with a quill in her hand.\n\nHer mouth stays quiet through the moment, her chin stays proud and high, and her eyes drift down and back.\n\nAn office behind the counter with ledgers stacked and a small window over the desk. A ledger left open with a pen across it, between her and the light; the upper reach stays empty.\n\nWindow daylight falls across the desk in a soft square; the inkpot keeps a small bright point. A bright line runs along the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO05",
    title: "아쿠아 원작 05 · 겨울 외투 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed snow, the barrel top at her hip carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA heavy blue winter coat with a bone white fur collar. She waits by the door with her hands tucked under her arms.\n\nHer mouth rests flat and plain and her chin drops in a thought; her eyes settle into a stare.\n\nA village street under snow with the roofs loaded and the lamps burning low. A snow covered barrel beside a door, near her trailing hand; the upper frame keeps its air.\n\nLamp light sifts through the falling snow. The snow holds the glow in a soft field. The shine gathers at the white ring in her blue hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO06",
    title: "아쿠아 원작 06 · 여행 재킷 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the pale paving, the arch above carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA blue travel jacket with bone white lacing and a leather belt. She stands by the post with one hand shading her eyes.\n\nHer mouth settles into a quiet line, her chin sets with her jaw, and her eyes ease into calm.\n\nA city street of pale stone where the arches run along the shop fronts. A folded notice pinned to a post, in the soft foreground; the frame holds its air.\n\nMorning daylight comes down the street in a long wash, while the arch shadow cuts it into bands. The light catches the white ring in her blue hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO07",
    title: "아쿠아 원작 07 · 축제 유카타 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the stall board at her waist giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA pale blue festival kimono with a golden obi and bone white flowers. She walks between the stalls with the sleeves pushed back.\n\nHer mouth holds a stubborn set; her chin keeps a slight angle; her eyes hold the lens calm.\n\nA festival street with the lanterns strung overhead and the stalls set along both sides, a paper fan set down on a stall, a pace to her left. The distance reads faint.\n\nLantern light warms the street from above, and the stall boards keep a warm tone. The rim of it finds the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO08",
    title: "아쿠아 원작 08 · 찻집 앞치마 · LoRA 0.5",
    category: "아쿠아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the shelf edge above carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white cafe apron over a blue blouse and a dark skirt. She sets a cup down at the window bar with both hands.\n\nHer mouth opens on half a breath, chin falls level with her shoulders, eyes rise to meet the view.\n\nA tea house with a window bar and the cups set in rows on a shelf. A small kettle left on the shelf, beyond the frame corner; the upper frame keeps its air.\n\nDaylight fills the window in a soft sheet, and the window bar keeps a thin bright edge. The brightest edge falls on the white ring in her blue hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO09",
    title: "아쿠아 원작 09 · 호숫가 예복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the altar stone; the altar edge at her waist fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white ceremonial robe with blue bands and a golden cord. She raises both palms over the altar stone.\n\nHer mouth loosens after the breath while her chin tips toward the glow and her eyes narrow at the outside corner.\n\nA stone altar at the water edge with the reeds cut back and the lake beyond, a brass bowl set on the altar in the soft foreground. The air clears above her.\n\nThe lake throws light up under the altar in a pale band, while the brass bowl holds a bright rim. A bright line runs along the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO10",
    title: "아쿠아 원작 10 · 파티 드레스 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the hall carpet; the lamp bank above fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA blue party dress with a bone white bodice and a golden ribbon. She stands behind a chair with one hand on its back.\n\nHer mouth holds an even line; her chin stays proud and high; her eyes settle low and firm.\n\nA hall with the tables dressed and the lamps banked low along the walls, a folded napkin set on a plate at her forward edge. The distance reads faint.\n\nLamp light pools along the tables in a warm run, while the cloth keeps a soft glow. The glow settles on the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO11",
    title: "아쿠아 원작 11 · 교회 수련복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, a 24mm lens, framing from the top of her hair to both shoes and a strip of the cloister stone; the swept stone at her shoes fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA plain bone white training robe with a blue cord at the waist. She stands in the yard with her hands folded at her front.\n\nHer mouth narrows into a line; her chin tips back slightly; her eyes drift down and back.\n\nA cloister yard of swept stone with the arcade running around it. A broom leaning against a column, just past her knee; the backdrop reads plain and soft.\n\nDaylight falls into the yard in a clean square. The arcade shadow cuts it at the edge. A bright line runs along the white ring in her blue hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO12",
    title: "아쿠아 원작 12 · 모험가 장비 · LoRA 0.5",
    category: "아쿠아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the door lintel above carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white shirt under a blue leather vest with a golden buckle. She reaches for the top notice on the board with one hand.\n\nHer mouth opens on a held note, her chin hangs just under centre, and her eyes warm by a degree.\n\nA guild front where the doors stand open and the notice board hangs beside them, a rolled quest sheet left on the step in the soft foreground. The far field stays open.\n\nLate daylight falls across the step in a long band, while the door glass gives back the street. The light pools on the white loop ornament at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO13",
    title: "아쿠아 원작 13 · 비옷 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the crate top at her hip giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA pale blue rain cape with the hood up and bone white ties. She waits under the awning with the cape dripping at the hem.\n\nHer mouth keeps its own counsel; her chin comes up on the inhale; her eyes settle low and even.\n\nA harbour where the rain comes off the water and the crates stand under the eaves. A crate stacked under the awning, at her forward edge; the air clears above her.\n\nRain greys the harbour to one flat tone. The standing water holds the crane shapes. The rim of it finds the bone white ties at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO14",
    title: "아쿠아 원작 14 · 눈 코트 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the snow at her boots carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white snow coat with blue lining and a golden clasp. She walks the wall with the coat drawn close.\n\nHer mouth holds a knowing curl; her chin turns to the far side; her eyes fix on the far line.\n\nA wall walk under snow with the crenellations running ahead and the valley below. A snow covered bench set into the wall, past her near arm. The distance reads faint.\n\nLow winter light stretches along the wall, while the snow holds a long pale band. The highlight rests on the loop at the crown of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO15",
    title: "아쿠아 원작 15 · 정원 작업복 · LoRA 0.5",
    category: "아쿠아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, an 85mm lens, framing from the top of her hair to a point just above her knees; the bench edge at her hip fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA blue work dress with a bone white apron and rolled sleeves. She kneels at a bed and presses the soil down.\n\nHer mouth lifts at one corner; her chin lifts to the far corner; her eyes settle into the shade.\n\nA walled herb garden with the beds laid in rows and a low bench at the end. A watering can set down by a bed, near her trailing hand. A broad margin opens upward.\n\nSoft light falls into the garden from above, and the wet leaves hold a clean shine. The light catches the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO16",
    title: "아쿠아 원작 16 · 수행복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens, framing from the top of her hair to both shoes and a strip of the road stone; the wall top at her hip fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white pilgrim robe with a blue shoulder band and a rope belt. She walks the road with her hands loose at her sides.\n\nHer mouth eases toward a smile, chin stays proud and high, eyes warm by a degree.\n\nA pilgrim road that climbs between low stone walls toward a shrine gate. A worn walking stick leaning on the wall, near her trailing hand. The depth behind her softens.\n\nOpen daylight lies over the road in a wide band. The dry wall keeps a pale tone. The highlight rests on the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO17",
    title: "아쿠아 원작 17 · 연회 예복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the marble floor at the bottom, with the vault above giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA blue formal gown with bone white lace at the collar and golden braid. She stands between the columns with one hand on the table edge.\n\nHer mouth presses into a firm seam, chin keeps a slight angle, eyes hold the lens calm.\n\nA cathedral hall with the tables set and the columns running down both sides. A goblet set down on the cloth, a pace to her left; the background lies flat.\n\nLamp light gathers around the tables and climbs the columns. The marble holds a long soft band. The shine gathers at the white loop ornament at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO18",
    title: "아쿠아 원작 18 · 겨울 원피스 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the deep snow at the bottom, with the pine line above giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white winter dress with a blue cape and golden buttons. She crosses the stream with the cape gathered at her throat.\n\nHer mouth settles into a quiet set while her chin stays gently back and her eyes rest where the light lands.\n\nA snow path that runs between the pines toward a frozen stream, a snow covered stump beside the path in the soft foreground. The overhead band stays quiet.\n\nPale winter light comes down through the pines. The frozen stream keeps a white glare, and the brightest edge falls on the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO19",
    title: "아쿠아 원작 19 · 물길 작업복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet stone at the bottom, with the wet stone at her boots giving the lens its height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA pale blue utility shirt with bone white cuffs and dark overalls. She leans on the sluice bar with both hands.\n\nHer mouth stays wide and easy and her chin lifts a degree off her collar; her eyes stay dark and level.\n\nA stone water channel with the sluice half open and the moss thick along the walls, a wooden bucket left on the bank beyond the frame corner. Open air sits over her.\n\nWater daylight ripples up the channel walls. The running water keeps a bright band. The highlight rests on the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAO20",
    title: "아쿠아 원작 20 · 축제 드레스 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stage boards, the lantern line above carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white festival dress with blue ribbons and a golden belt. She stands on the stage with one hand lifted in greeting.\n\nHer mouth stays level and shut, chin swings past the centre, eyes rest past her shoulder.\n\nA town square with a low stage at one end and the lanterns strung across it, a dropped ribbon lying on the boards near her trailing hand. The background lies flat.\n\nLantern light warms the square from the stage out, while the swept stone keeps a soft colour. The brightest edge falls on the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-AQUAB01",
    title: "아쿠아 전투 01 · 물 마법 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet stones, the bank edge at her hip carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white dress with the sleeves tied back and the sash cinched. She pulls one hand upward and the river rises in a standing wave.\n\nHer mouth lifts toward a reply, her chin draws back a half inch, and her eyes stay open and still.\n\nA river bank where the water runs fast and the stones stand bare in the shallows. A shattered clay jar lying on the stones, just past her knee. A still band sits overhead.\n\nRiver light ripples up under the bank. The running water keeps a bright band, and the rim of it finds the white ring in her blue hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-AQUAB02",
    title: "아쿠아 전투 02 · 신성 마법 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the ruin floor; the altar edge at her hip fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA dark blue priest vestment with the stole bound at her waist and the hem gathered up. She lifts both palms and a ring of white light spreads from her feet.\n\nHer mouth draws back a fraction, chin holds a steady set, eyes rise to meet the view.\n\nA ruined shrine where the roof has fallen in and the altar stone still stands, a cracked altar bowl lying in the dust between her and the light. The far depth drops away.\n\nDaylight falls through the broken roof in one column, and the wet stone throws it back in white. The light catches the white loop ornament at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-AQUAB03",
    title: "아쿠아 전투 03 · 지팡이 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet stone, the open sky above carrying the lens height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA bone white battle robe with blue bands and the sleeves bound at the wrist. She plants the staff and the water lifts in a ring around the altar.\n\nHer mouth draws in on a breath, chin stays proud and high, eyes hold a dry amusement.\n\nA water altar with the steps half sunk and the lake lying still beyond. A broken basin lying on the steps, past her near arm; the overhead band stays quiet.\n\nThe lake throws a pale band up across the altar, while the standing water keeps the whole sky. The light catches the white loop above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-AQUAB04",
    title: "아쿠아 전투 04 · 물의 축복 · LoRA 0.5",
    category: "아쿠아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아쿠아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aqua, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet stone; the platform rim at her hip fixes the camera height.\n\nAn anime illustration of Aqua, a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head. A light slim frame with narrow shoulders. The white loop hair ornament at her crown is her own signature piece on every card. She is Aqua from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays blue, bone white and gold. 1.2::a round face, blue eyes and long blue hair in a half updo with a loop stay exactly the same::\n\nA flowing bone white dress with the blue trim bright and the golden sash loose. She raises both arms and the lake lifts in a wide bright ring.\n\nHer mouth parts on a caught answer; her chin draws back a half inch; her eyes move away and return.\n\nA stone platform standing in the middle of a lake with the water flat on every side, a bundle of reeds floating at the edge by her rear foot. The distance reads faint.\n\nOpen sky light comes down and the lake gives it back. The flat water runs bright to the shore. The light pools on the loop above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-YUNYUNO01",
    title: "융융 원작 01 · 마을 예복 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed earth, the packed earth at her shoes carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black magician robe from her village with pink lining and a golden clasp. She stands by the well with both hands on the rope.\n\nHer mouth curves with old patience, chin stays gently back, eyes stay cool and level.\n\nA village square of packed earth with the stalls folded and the well standing at the centre. A wooden bucket set on the well rim, at her forward edge. The corners stay still.\n\nOpen daylight lies across the square in a wide band, while the wet stone keeps a pale tone. The brightest edge falls on the ribbon on her brown twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO02",
    title: "융융 원작 02 · 학교 제복 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her hip carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black school uniform with a pink necktie and a pleated skirt. She stands at the board with a book under one arm.\n\nHer mouth draws in on a breath; her chin keeps a slight angle; her eyes rest past the frame edge.\n\nA classroom with the desks in rows and a broad board across the front wall. A chalk box left on the board ledge, at her forward edge; depth thins out behind her.\n\nWindow daylight falls across the desks in long bands, while the polished desks keep a warm tone. The light pools on the pink bow above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO03",
    title: "융융 원작 03 · 학교 블레이저 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, an 85mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the locker top at her hip giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black blazer over a white shirt with a pink ribbon at the collar. She walks the corridor at an easy pace.\n\nHer mouth lifts toward a reply, chin stays proud and high, eyes stay level and clear.\n\nA school corridor with the lockers running down one side and the windows down the other. A stack of books left on a locker top, between her and the light; the backdrop reads plain and soft.\n\nDaylight comes along the corridor in a pale run. The locker metal holds a soft sheen, and a bright line runs along the ribbon above her left ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO04",
    title: "융융 원작 04 · 마법사 로브 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the shelf top above carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA long black robe with pink embroidery at the hem. She leans over the desk with a finger marking her place.\n\nHer mouth presses thin and level while her chin stays gently back and her eyes travel back to the camera.\n\nA village library with tall shelves and a reading desk under a hanging lamp. A bookmark left on an open page, near her trailing hand; the top band stays open.\n\nThe hanging lamp throws one warm pool over the desk. The shelf spines carry a soft colour. The light catches the ribbon on her brown twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO05",
    title: "융융 원작 05 · 여행 망토 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the forest floor at the bottom, with the branch line at her hip giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black travel cloak with pink lining and a leather satchel. She steps past the fallen trunk with the cloak held clear.\n\nHer mouth opens once and closes, chin keeps its own height, eyes rest unblinking.\n\nA forest trail that winds between the trunks with the light falling in pieces. A fallen branch lying across the trail, near her trailing hand; clear air holds the upper frame.\n\nGreen daylight comes down through the leaves in pieces, and the wet bark keeps a dark shine. The rim of it finds the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO06",
    title: "융융 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from knee height, angled up, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA heavy black coat with a pink scarf and brown boots. She waits at the kerb with the scarf up over her chin.\n\nHer mouth eases into a small curve, her chin sets forward and still, and her eyes settle on the distance.\n\nA street under snow with the lamps burning low and the shop fronts shuttered. A snow covered crate at the kerb, behind her stance; the frame keeps its margin.\n\nLamp light sifts through the falling snow, and the snow holds the glow in a soft field. The light catches the ribbon at the tie of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO07",
    title: "융융 원작 07 · 여름 원피스 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the meadow grass; the tree line above fixes the camera height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA pink summer dress with a white collar and short sleeves. She walks the path with the hem turning in the breeze.\n\nHer mouth opens around a slow word, her chin stays square to the view, and her eyes rest on the near edge.\n\nA meadow path between low hedges with the grass running to the tree line. A straw hat set down on a post, a pace to her left; the top of the picture stays bare.\n\nOpen daylight lies over the field in a wide band, and the wet grass carries a pale sheen. The highlight rests on the pink bow above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO08",
    title: "융융 원작 08 · 축제 유카타 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the cobbles at her heels giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA pink festival kimono with a black obi. She pauses at a stall with one hand on the lantern string.\n\nHer mouth loosens after the breath and her chin eases down a touch; her eyes stay dark and level.\n\nA festival street with the lanterns strung overhead and the stalls set along both sides. A paper fan set down on a stall, between her and the light; open air sits over her.\n\nLantern light warms the street from above, and the stall boards keep a warm tone. The rim of it finds the pink band at her twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO09",
    title: "융융 원작 09 · 길드 제복 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the counter edge at her waist carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA white guild shirt with a black vest and a pink bow. She holds a form up against the counter with both hands.\n\nHer mouth keeps its own counsel, her chin lifts a degree off her collar, and her eyes hold the far corner.\n\nA guild hall with a long counter and the quest board standing behind it, a stamp pad left open on the counter past her near arm. The backdrop falls off plain.\n\nOverhead light comes down in a broad white wash, and the counter top keeps a pale sheen. The glow settles on the pink bow above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO10",
    title: "융융 원작 10 · 수련복 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the packed earth at her boots giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black practice shirt with pink wraps at the hands. She sets her feet and lifts one palm toward the far wall.\n\nHer mouth holds a faint amusement and her chin rises with a breath; her eyes turn aside and return.\n\nA practice ground of bare earth with the targets set against the far wall. A wooden target board leaning on the wall, at the frame edge near her. A wide margin sits overhead.\n\nHard afternoon light stands over the ground, and the target paint keeps a dry shine. The highlight rests on the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO11",
    title: "융융 원작 11 · 카디건 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf edge at her hip giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA pink cardigan over a white blouse and a black skirt. She stands at a shelf with a book open in one hand.\n\nHer mouth keeps a dry corner; her chin turns to the far side; her eyes follow the glow down.\n\nA small bookshop with the shelves running close and a window seat at the front. A newspaper folded on the window seat, behind her stance; a broad margin opens upward.\n\nWindow daylight fills the front of the shop in a soft sheet; the shelf glass keeps a faint glare. The light pools on the ribbon above her left ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO12",
    title: "융융 원작 12 · 비옷 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the roof edge above giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black rain coat with a pink hood lining. She waits under the eaves with the coat dripping at her cuffs.\n\nHer mouth rests flat and plain, her chin keeps its own height, and her eyes flick aside and back.\n\nA dock where the rain runs off the roofs and the water slaps at the pilings, a crate stacked under the eaves at the frame edge near her. The far field stays open.\n\nRain greys the whole dock to one tone. The standing water holds the warehouse shape, and the light pools on the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO13",
    title: "융융 원작 13 · 후드 망토 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the forest floor, the bundle top at her hip carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black hooded cloak with pink trim. She pauses at the treeline with the hood down at her neck.\n\nHer mouth tightens near the middle and her chin rests on her knuckles; her eyes turn toward the sound.\n\nA forest edge where the trees stand close and the path narrows into shadow. A bundle of sticks tied at the path edge, near her trailing hand. The backdrop holds its distance.\n\nGreen daylight falls through the leaves in a dim run, and the wet moss keeps a soft colour. The light pools on the ribbon on her brown twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO14",
    title: "융융 원작 14 · 빵집 앞치마 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the counter edge at her hip carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA white bakery apron over a black dress with pink ties. She slides the oven door shut with both hands.\n\nHer mouth settles into a grave set, chin sets with her jaw, eyes stay open and still.\n\nA bakery with the trays set in the window and the oven warm at the back. A tray of loaves set on the counter, near her trailing hand; a still band sits overhead.\n\nOven light warms the shop from the back wall, and the window glass holds a soft glow. The glow settles on the ribbon above her left ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO15",
    title: "융융 원작 15 · 수행복 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the road stone, the gate above carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA white pilgrim robe with a black cord and pink trim. She walks the road with her hands loose at her sides.\n\nHer mouth curves at a passing thought and her chin tips toward the glow; her eyes hold a dry amusement.\n\nA pilgrim road that climbs between low stone walls toward a shrine gate, a worn walking stick leaning on the wall in the soft foreground. Depth thins out behind her.\n\nOpen daylight lies over the road in a wide band. The dry wall keeps a pale tone, and the brightest edge falls on the pink bow above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO16",
    title: "융융 원작 16 · 핑크 니트 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 50mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the shelf edge above carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA pink knit sweater over a black skirt and dark tights. She sits at the window bar with both hands around the cup.\n\nHer mouth stays soft at the centre and her chin lifts to the far corner; her eyes fix on the far line.\n\nA tea house with a window bar and the cups set in rows on a shelf. A small kettle left on the shelf, at the frame edge near her; the background lies flat.\n\nDaylight fills the window in a soft sheet; the window bar keeps a thin bright edge. The shine gathers at the ribbon above her left ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO17",
    title: "융융 원작 17 · 긴 코트 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both boots with the pale paving beneath them; the arch above fixes the camera height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA long black coat with a pink sash and brown boots. She stands by the post with one hand shading her eyes.\n\nHer mouth thins toward the edge, chin sets forward and still, eyes narrow at the outside corner.\n\nA city street of pale stone where the arches run along the shop fronts. A folded notice pinned to a post, a pace to her left. A broad margin opens upward.\n\nMorning daylight comes down the street in a long wash, while the arch shadow cuts it into bands. A bright line runs along the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO18",
    title: "융융 원작 18 · 멜빵 원피스 · LoRA 0.5",
    category: "융융",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black pinafore dress over a white blouse. She stands at the table with a book open under her hand.\n\nHer mouth holds an even line, her chin keeps a quiet level, and her eyes settle into a stare.\n\nA reading room with low shelves and a long table down the middle, a pencil left beside a stack of paper within reach of her hand. The frame keeps its margin.\n\nDesk lamps warm the room in separate pools. The tabletop keeps a soft band. The shine gathers at the pink band at her twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO19",
    title: "융융 원작 19 · 예식 드레스 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the parlour rug, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA pink formal dress with a black sash and white lace. She stands by the chair with one hand on its back.\n\nHer mouth parts on a caught answer and her chin turns from the view; her eyes hold the open air.\n\nA parlour of tall windows with the curtains tied and a low table between the chairs, a teacup set down on a saucer at her forward edge. The air clears above her.\n\nAfternoon daylight fills the parlour from the tall glass, while the round table holds a pale disc of it. The highlight rests on the ribbon above her left ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNO20",
    title: "융융 원작 20 · 겨울 원피스 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the deep snow; the pine line above fixes the camera height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA white winter dress with a pink cape and black buttons. She crosses the stream with the cape gathered at her throat.\n\nHer mouth stays quiet through the moment, her chin rises with a breath, and her eyes hold the lens calm.\n\nA snow path that runs between the pines toward a frozen stream, a snow covered stump beside the path by her rear foot. The distance stays pale.\n\nPale winter light comes down through the pines. The frozen stream keeps a white glare, and the light catches the pink bow above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V111-YUNYUNB01",
    title: "융융 전투 01 · 상급 마법 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the scored earth at the bottom, with the target edge at her hip giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nHer black robe with the pink lining showing and the sleeves bound back. She brings one hand forward and a bright bolt leaves her palm.\n\nHer mouth keeps a cool curve while her chin stays proud and high and her eyes keep a slow watch.\n\nA training ground where the targets lean and the ground is scored with old burns. A scorched target board lying on the earth, within reach of her hand. The backdrop keeps quiet.\n\nFlat daylight lies over the ground in a pale band. The burn marks keep a dull colour, and the shine gathers at the ribbon on her brown twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-YUNYUNB02",
    title: "융융 전투 02 · 지팡이 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bare earth at the bottom, with the bare earth at her boots giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black battle robe with pink trim and a golden clasp at the shoulder. She plants the staff and the clearing brightens around her.\n\nHer mouth opens on a held note, her chin settles into a square, and her eyes stay level and clear.\n\nA clearing in the forest where the trunks stand in a ring and the ground is bare, a split root lying against the trunk at the frame edge near her. The distance reads faint.\n\nGreen light comes down through the leaves in a dim column, while the wet bark holds a dark shine. A bright line runs along the ribbon on her brown twintail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-YUNYUNB03",
    title: "융융 전투 03 · 마법진 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rune floor at the bottom, with the rune floor at her boots giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black robe with the pink lining bright and the sleeves pushed back. She sets her feet and a wide ring of light opens on the floor.\n\nHer mouth lifts at one corner, chin settles into a square, eyes hold the open air.\n\nA ruined tower where the stair is broken and the runes still show on the floor, a cracked stone lying off the circle between her and the light. The far depth drops away.\n\nThe runes give off a pale light from below. The wet stone throws it back in white. The brightest edge falls on the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V111-YUNYUNB04",
    title: "융융 전투 04 · 폭발 마법 · LoRA 0.5",
    category: "융융",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "융융",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yunyun, kono subarashii sekai ni shukufuku wo!, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the loose stone at the bottom, with the boulder edge at her hip giving the lens its height.\n\nAn anime illustration of Yunyun, a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear. A light compact frame. The pink ribbons above her ears are her own signature pieces on every card. She is Yunyun from Kono Subarashii Sekai ni Shukufuku wo!. Her palette stays pink, chestnut brown and black. 1.2::a round face, red eyes and brown twintails with pink ribbons stay exactly the same::\n\nA black travel robe with pink trim and the hood thrown back. She lifts both hands and the air bursts white above the slope.\n\nHer mouth drops a little at the corner and her chin holds a steady set; her eyes stay wide and calm.\n\nA hillside where the rock is split and the loose stones run down toward the road. A split boulder lying across the slope, behind her stance; depth thins out behind her.\n\nHigh daylight comes across the ridge in a clear band, and the split rock carries a pale face. The glow settles on the pink ribbons above her ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
