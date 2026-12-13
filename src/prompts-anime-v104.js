// 카라 애니메(v104) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v104.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 3배치(인기 6명) — 캐릭터 6명 × 24장 = 144장.
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 3에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V104_WORKS = [
  {
    title: "니어 오토마타",
    anime: [
  {
    id: "KA-V104-N2BO01",
    title: "2B 원작 01 · 폐허 도시 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the cracked roadway beneath them at the bottom, with the rubble ridge at her hip giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nHer black dress carries the white feather trim at the collar, the black blindfold and boots laced high. She walks the empty roadway with both hands open at her hips.\n\nHer mouth holds a quiet self-assurance and her chin is carried with ease; the blindfold keeps her thoughts to herself.\n\nA ruined city block with the towers collapsed into each other and grass on the roadway. A rusted vending machine tipped on its side, between her and the wall. The backdrop reads flat and soft.\n\nPale daylight comes down between the broken towers, and the wet roadway holds a thin grey sheet. The light catches the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO02",
    title: "2B 원작 02 · 사막 지대 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the drifted sand beneath them at the bottom, with the white sky above giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA slit at the hip opens the black dress, with a thin desert wrap at her neck and boots wrapped to the ankle. She stands on the highway with the wind pulling at the wrap.\n\nHer mouth holds a dry half smile while her chin tilts a little back and her eyes stay unseen behind the blindfold.\n\nA desert of red sand with a broken highway running through it. A car door lying flat on the sand, at her far hip; the backdrop keeps its distance.\n\nHard sun bleaches the sand to a pale red, and the highway asphalt keeps a dull shine. The light catches her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO03",
    title: "2B 원작 03 · 숲 지대 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet roots; the roots at her boots fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA long black coat over the dress, the blindfold in place and the gloves black to the wrist. She steps over the fallen trunk with one hand on its bark.\n\nHer mouth shapes a word she keeps back, her chin comes up level, and the blindfold holds her attention forward.\n\nA forest of tall pale trees with moss and standing water between the roots. A fallen trunk bridging the water, at the near frame edge. The top of the frame breathes.\n\nGreen light filters down through the canopy in soft lines. The standing water makes a mirror of the leaves. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO04",
    title: "2B 원작 04 · 폐공장 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the press base at her hip giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA white sleeveless jacket buttoned over the dress, the skirt short at the thigh and work boots laced tight. She walks between the presses with one hand trailing the rail.\n\nHer mouth opens on a held note and her chin stays perfectly still; her eyes rest quiet behind the blindfold.\n\nA factory floor with presses stopped mid-stroke and daylight through the roof gaps. A chain hoist hanging still over the line, at the near frame edge. The edges stay quiet.\n\nWide light falls through the roof gaps in dusty columns. The oiled floor holds the columns in long streaks. The brightest edge falls on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO05",
    title: "2B 원작 05 · 저항군 캠프 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the packed sand; the sand at her boots fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA plain white shirt with the sleeves rolled and a black skirt, the blindfold in place and a loose bandage at her brow. She crouches by the fire with one arm across her knee.\n\nHer mouth curves with private irony, chin lifts a fraction, her eyes stay unreadable behind the blindfold.\n\nA camp of canvas tents at the edge of a desert with a cooking fire burning low. A rifle stand with one slot empty, just within her reach. A clean margin sits above.\n\nThe fire throws a warm uneven light across the tent cloth. The sand around the fire glows faint orange. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO06",
    title: "2B 원작 06 · 요르하 기지 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the white deck, the deck seam at her boots carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe standard black dress with the white gloves and the coat hanging at her shoulders. She stands at the deck edge with her hands behind her back.\n\nHer mouth stays set and certain while her chin draws in toward her throat and the blindfold keeps its own counsel.\n\nA hangar bay of white panels with a flight deck open to the sky. A supply crate stencilled with a unit mark, at her far hip. The upper third stays clear.\n\nCold strip lights run the bay in a clean white line, while the polished deck carries the light like a blade. The highlight rests on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO07",
    title: "2B 원작 07 · 복구 직후 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the frame arm at her hip giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress dust-grey with the repair at the right sleeve and the skirt split, the blindfold in place and the silver hair loose. She sits on the frame rail with one arm drawn in.\n\nHer mouth tightens briefly, her chin is carried with ease, and the blindfold keeps her thoughts to herself.\n\nThe bay after a repair with a diagnostic frame folded down, a detached panel resting against the wall between her and the wall. The top of the picture stays plain.\n\nThe frame lamp throws a hard white ring on the deck, and the panel face keeps a cold white circle. The light catches the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO08",
    title: "2B 원작 08 · 자기 수리 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the spool at her knee giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nBlack leggings and a wrapped chest band under a sleeveless white jacket, the blindfold in place and the short silver hair pushed back from it. She works a small screwdriver into the lens housing.\n\nHer mouth settles into a faint curve while her chin leans toward the light and the blindfold gives back only the light.\n\nA workshop corner with tools laid on a cloth and cable coiled on a spool. A lens housing open on the cloth, a pace to her left. The backdrop reads flat and soft.\n\nA bench lamp lights the tools in a tight pool, while the open lens throws a small white ring. The highlight rests on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO09",
    title: "2B 원작 09 · 해변 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet sand; the anchor fluke at her hip fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA black one-piece swimsuit under a light white cover-up, the blindfold in place and sandals on her feet. She stands in the shallows with her toes in the retreating water.\n\nHer mouth sets with quiet resolve, her chin leans toward the light, and her hidden eyes rest behind the blindfold.\n\nA wreck-strewn beach where the surf comes in grey and flat. A rusted anchor half buried in the sand, a pace to her left; the air clears above her.\n\nGrey light lies flat across the whole water. The shallow water holds the sky as a dull sheet. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO10",
    title: "2B 원작 10 · 눈 덮인 폐허 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the roof edge above carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA heavy black coat buttoned over the dress with a wool scarf wound twice and fur-lined boots. She stands at the empty window with one hand on the sill.\n\nHer mouth puckers slightly and her chin presses down; the blindfold holds her attention forward.\n\nA snow-covered ruin with the windows gone and drifts against the walls. A broken shutter half buried in the drift, a pace to her left. The frame leaves space overhead.\n\nLow winter light comes through the empty windows in long bars. The snow takes the pale blue of the sky. The brightest edge falls on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO11",
    title: "2B 원작 11 · 비 오는 폐가 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the open roof above giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress dark with rain and clinging, the white jacket gone and the gloves wrung out in one hand. She stands in the doorway with her face tipped to the rain.\n\nHer mouth relaxes at the corners while her chin tips toward her shoulder and the blindfold holds her gaze level.\n\nA roofless house with the rain falling straight into the rooms and a tree through the floor, a chair frame stripped to its bones between her and the wall. The air clears above her.\n\nThe rain thins to a bright grey haze, while the wet boards shine along every seam. The highlight rests on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO12",
    title: "2B 원작 12 · 폐허 유원지 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the booth sill at her hip carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA short canvas jacket sits over the black dress, the blindfold tied a little low. She stands under the wheel with one hand on a stopped car.\n\nHer mouth presses thin and releases; her chin is drawn back; the blindfold keeps her thoughts to herself.\n\nAn amusement park with a stopped ferris wheel and leaves across the paths. A ticket booth with the glass cracked, behind her shoulder. The edges stay quiet.\n\nThe late sun comes through the wheel spokes in slow bars. The booth glass throws a broken yellow square. The brightest edge falls on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO13",
    title: "2B 원작 13 · 열차 잔해 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the track gravel beneath them at the bottom, with the gravel at her boots giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA cropped black jacket over the dress and a pair of driving gloves, boots planted on the ties. She steps up onto the tilted carriage with one hand on the frame.\n\nHer mouth eases into a yes while her chin turns half away and the blindfold holds her gaze back.\n\nA derailed train with the carriages folded into a ditch. A luggage case burst open on the bank, by her rear heel; a clean margin sits above.\n\nEvening light comes along the rails in a red line, while the carriage glass keeps a dull red shine. The highlight rests on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO14",
    title: "2B 원작 14 · 기념 촬영 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the tripod leg at her knee giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress neat and the blindfold straight, a small white ribbon at her collar and the boots polished black. She stands square to the tripod with her hands folded.\n\nHer mouth opens around a short breath and her chin dips toward her collar; the blindfold holds her gaze back.\n\nA rooftop garden with planters gone wild and a whole sky of evening clouds, a camera on a tripod aimed at the skyline behind her shoulder. Depth thins behind her.\n\nThe setting sun turns the clouds a deep rose, while the wet deck holds the whole sunset in a sheet. The highlight rests on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO15",
    title: "2B 원작 15 · 사령부 잔해 · LoRA 0.5",
    category: "2B",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the cable tangle above giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nCollar open and the long coat draped over one shoulder, the dress beneath and the blindfold still in place. She stands at the dead table with one glove flat on its surface.\n\nHer mouth turns down at one edge and her chin rests low and calm; the blindfold holds her gaze back.\n\nA command room with the screens dead and cables hanging from the ceiling. A chair on its back under the table, at the near frame edge; open air fills the top of the frame.\n\nEmergency light pulses red along the walls, while the dead screens hold a faint red sheen. The highlight rests on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BO16",
    title: "2B 원작 16 · 새벽 폐허 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the sky above fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA long dark coat over the dress with the collar turned up, the gloves off and held together. She stands on the parapet with her back to the sunrise.\n\nHer mouth warms into a grin and her chin keeps its line; the blindfold keeps its own counsel.\n\nA rooftop overlooking the ruined city as the sky turns from grey to gold. A broken antenna lying across the parapet, by her rear heel; the air clears above her.\n\nThe first gold light comes over the ruin and catches every edge, while the antenna wire holds one long bright line. The highlight rests on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-N2BB01",
    title: "2B 전투 01 · 대검 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the rubble at her hip giving the lens its height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nSkirt cut for movement, the black dress with the gloves black to the wrist and the blindfold tight. She holds the great white blade level and steps into the strike.\n\nHer mouth rises into a challenge, chin swings to the other side, the blindfold keeps its own counsel.\n\nA plaza open to the broken skyline with the paving split down the middle, a machine limb lying in the split along her shoulder line. The frame leaves space overhead.\n\nCold daylight comes flat across the square, while the polished blade keeps one white line of it. The highlight rests on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB02",
    title: "2B 전투 02 · 포드 지원 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both boots with the asphalt beneath them; the traffic light above fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nSleeves pushed back over the dress and the boots braced wide, the pod hovering at her shoulder. She raises one hand and the pod fires a lance of light past her shoulder.\n\nHer mouth stays pursed in thought and her chin tips toward her shoulder; the blindfold keeps its own counsel.\n\nA wide avenue of dead traffic lights and crashed cars, a car door standing open on the road along her shoulder line. The backdrop reads flat and soft.\n\nThe low sun makes the asphalt a warm grey. The car roofs carry a small hard glare. The brightest edge falls on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB03",
    title: "2B 전투 03 · 자기 폭파 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the blast-scarred floor; the blast lip at her hip fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress scorched at the hem and one sleeve, the blindfold grey with ash and the silver hair pale. She stands at the centre of the blast with the air still shaking around her.\n\nHer mouth draws back from laughing; her chin tips out of line; the blindfold holds her gaze back.\n\nA sealed underground hall with the walls blown open and dust hanging in the air. A torn service hatch lying on the floor, along her shoulder line; a clean margin sits above.\n\nFire behind the dust gives the hall a low orange floor. The scorched walls keep red points of it. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB04",
    title: "2B 전투 04 · 해킹 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the machine deck; the rib arch above fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress dust-grey at the back with a cable plugged at her spine, the blindfold tied and the gloves off. She stands in the red light with her eyes shut behind the blindfold and her hands open.\n\nHer mouth lifts into a smile, her chin is drawn back, and the blindfold holds her gaze back.\n\nThe inside of a machine tower of black ribs and hanging cable, a cracked data pillar still lit at the seam at her far hip. The edges stay quiet.\n\nRed light runs along the ribs in pulses, while the black deck holds a dim red mirror. The highlight rests on her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB05",
    title: "2B 전투 05 · 카운터 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken steps, the open floor above carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nSkirt slit and the dress black, the jacket gone and the gloves tight to the knuckles. She turns a descending blade aside and sets her own edge against it.\n\nHer mouth stays soft and parted; her chin stays level with the horizon; the blindfold holds her gaze level.\n\nA broken stair inside a ruin with the steps sheared away at the middle. A handrail end twisted into the gap, a pace to her left. Depth thins behind her.\n\nDaylight comes through the broken wall in one wide band. The shear face of the steps keeps a pale line. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB06",
    title: "2B 전투 06 · 돌격 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both boots with the bridge deck beneath them, the rail post at her hip carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress taped at the ribs and the boots laced high, the blindfold pulled tight. She charges the length of the span with the blade low behind her.\n\nHer mouth stays firm and closed; her chin stays tucked against her neck; the blindfold keeps its own counsel.\n\nA broken bridge with the span half fallen and the river far below. A broken cable hanging from the rail, between her and the wall. Depth thins behind her.\n\nThe river throws a pale glare up the underside, and the wet deck shines where it has rained. The light catches her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB07",
    title: "2B 전투 07 · 전투 종료 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the broken paving; the rubble at her boots fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nThe dress torn at the shoulder and the blindfold half loose, the blade planted point down. She leans on the planted blade with her head bowed.\n\nHer mouth stays flat and level and her chin draws in toward her throat; her hidden eyes rest behind the blindfold.\n\nThe plaza after the fight with one machine still burning at the edge, a broken pod casing in the rubble along her shoulder line. The upper third stays clear.\n\nThe fire throws a low orange light through the smoke. The wet paving holds small red points. The brightest edge falls on the blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-N2BB08",
    title: "2B 전투 08 · 재정비 · LoRA 0.5",
    category: "2B",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "2B",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the bay deck; the lamp arm above fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA fresh black dress zipped to the throat and the blindfold tied straight, the gloves new at the wrist. She sets the blade on the cradle with both hands and squares her shoulders.\n\nHer mouth holds a patient line and her chin eases to centre; the blindfold holds her gaze back.\n\nThe maintenance cradle with the blade back on its rest and the lamp still burning. A spare grip wrapped in cloth, at the near frame edge; a clean margin sits above.\n\nThe overhead lamp burns steady and white, and the blade rests a long white line on the steel. The light catches her blindfold. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V104-JANEO01",
    title: "제인 도 원작 01 · 뒷골목 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wet brick; the fire escape above fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe black halter top with the open midriff, the short black shorts and the fingerless gloves, a slim grey tail curling behind her. She leans in the doorway with one boot up on the jamb.\n\nHer mouth holds a quiet self-assurance, chin is held with care, eyes drift to one side.\n\nA back alley of wet brick with a fire escape zigzagging up the wall. A crate of empties stacked by the door, along her shoulder line; the backdrop keeps its distance.\n\nOne wall lamp burns a weak amber over the door. The puddles take the lamp in a broken line. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO02",
    title: "제인 도 원작 02 · 편의점 야간 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 24mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the tube light above giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA long grey overcoat worn open over the halter top and shorts, the gloves on and the ears flat under the collar. She stands at the shelf end with a can in one glove.\n\nHer mouth holds a dry half smile and her chin is held high and easy; her eyes stay calm and unreadable.\n\nA corner store at night with the fluorescent tubes humming over the aisles. A dropped basket spilling its contents, at her far hip; the backdrop reads flat and soft.\n\nThe tubes throw a flat white light down every aisle, and the glass front keeps a pale copy of the street. The light catches her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO03",
    title: "제인 도 원작 03 · 위장 경찰 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the bench at her hip carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA pressed navy uniform shirt buttoned high with a duty belt and dark trousers, the gloves still black at the fingers. She checks the duty roster with one finger on the line.\n\nHer mouth shapes a word she keeps back, her chin rests low and calm, and her eyes stay still and dark.\n\nA public-security corridor of white tile and steel lockers, a duty roster clipped to the locker door between her and the wall. Open air fills the top of the frame.\n\nCool strip light runs the corridor edge to edge, and the polished floor returns it as a white band. The light catches her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO04",
    title: "제인 도 원작 04 · 모텔 복도 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the motel carpet at the bottom, with the carpet at her heels giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA dark short robe over the halter top with the shorts showing beneath, flat slippers and the tail loose. She walks the corridor with one key already in her glove.\n\nHer mouth stays gently closed and her chin comes up level; her eyes rest where the shade falls.\n\nA motel corridor of faded carpet and numbered doors under one long bulb. A room key hanging from the handle of the last door, at her far hip. The top of the frame breathes.\n\nThe single bulb throws a yellow pool halfway down the hall. The brass numbers glint as she passes. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO05",
    title: "제인 도 원작 05 · 지하 경매장 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the vault floor; the case rail at her hip fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA black fitted dress with a high slit and a thin silver belt, heels and the gloves fingerless as always. She stands at the back of the room with her arms folded.\n\nHer mouth holds a steady calm while her chin presses down and her eyes drift downward.\n\nA low vaulted room with numbered chairs and a lit case at the front. A bid paddle left on a seat, by her rear heel; the air clears above her.\n\nThe display case lights the front of the room cold white. The dark floor carries a long white streak. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO06",
    title: "제인 도 원작 06 · 비 오는 골목 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the flooded brick; the rain above fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe halter top soaked through, the shorts dark with rain and the overcoat carried over one arm. She stands under the awning with the rain just past her boots.\n\nHer mouth opens for a quiet answer while her chin holds a stubborn angle and her eyes stay wide and watchful.\n\nAn alley under a broken awning with rain coming off the roof in sheets. A bicycle lying on its side in the water, by her rear heel. The upper band reads empty.\n\nThe street beyond throws a green sign into the rain. The standing water holds the sign in a long smear. The brightest edge falls on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO07",
    title: "제인 도 원작 07 · 부두 창고 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the crate stack at her hip carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA black work jacket over the halter top, the shorts and a tool belt, gloves black to the wrist. She sits on a crate with one boot swinging.\n\nHer mouth eases into a yes, her chin stays perfectly still, and her eyes stay wide and watchful.\n\nA harbour warehouse with crates stacked to the roof and the water gate open, a hook and chain swinging over the water at the near frame edge. The distance stays pale and open.\n\nThe harbour light comes in green across the boards. The water in the gate moves it in rings. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO08",
    title: "제인 도 원작 08 · 루프탑 풀 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet tile at the bottom, with the rail at her hip giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA black one-piece swimsuit with the straps crossed at the back and a thin cover-up tied at the waist, flat sandals. She stands at the pool edge with her toes on the coping.\n\nHer mouth settles into a faint curve, chin lifts a fraction, eyes soften at the corners.\n\nA rooftop pool at night with the city lying out beyond the glass rail, a folded towel on a lounger at the near frame edge. The background rests undisturbed.\n\nThe pool light turns the water a deep blue. The glass rail keeps a blue edge along the whole roof. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO09",
    title: "제인 도 원작 09 · 폐차장 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to both boots with the gravel yard beneath them; the crane arm above fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA short leather jacket over the halter top and the shorts, a mechanic glove on one hand, boots scuffed grey. She stands on a car roof with one hand on the crane cable.\n\nHer mouth stays soft and parted, chin swings to the other side, eyes settle low and steady.\n\nA scrapyard of stacked cars with a magnet crane standing still, a hubcap leaning against a tire just within her reach. The upper band reads empty.\n\nLate sun comes red through the stacked frames, while the wet roofs throw red back in patches. The highlight rests on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO10",
    title: "제인 도 원작 10 · 카페 잠복 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the blind rail above giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA soft grey knit over the halter top, a pleated skirt and low boots, the ears hidden under a wide beret. She sits with the newspaper folded and one eye on the door.\n\nHer mouth keeps a thoughtful stillness, her chin settles a shade lower, and her eyes hold a level line.\n\nA corner cafe with the blinds half down and a newspaper left on the table, a cup gone cold beside the saucer a pace to her left. Depth thins behind her.\n\nAfternoon light comes through the blinds in thin bars, while the window glass holds the street in a dull sheet. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO11",
    title: "제인 도 원작 11 · 훈련실 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the mat edge at her feet carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA black athletic top and shorts with wraps at both wrists, the tail held still and the gloves tight. She sets her feet on the mat and drops into a low guard.\n\nHer mouth opens on a held note, chin settles a shade lower, eyes narrow slightly.\n\nA practice room with mats on the floor and a rack of blunted tools. A stopwatch left running on the bench, by her rear heel. The backdrop reads flat and soft.\n\nA high window lets in a grey even light, while the bare floor keeps a long soft sheen. The highlight rests on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO12",
    title: "제인 도 원작 12 · 겨울 거리 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA long black coat buttoned to the throat with a fur collar and lined boots, the tail tucked inside. She walks the street with her hands in her coat pockets.\n\nHer mouth settles into a smirk, her chin leans toward the light, and her eyes flick to the side.\n\nA city street in first snow with the shop windows lit, a newspaper box half buried in the drift between her and the wall. The backdrop reads flat and soft.\n\nShop light spills warm across the snow, while the glass keeps a bright copy of the street. The highlight rests on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO13",
    title: "제인 도 원작 13 · 축제 거리 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the paving stones; the paving at her heels fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA short festival coat in black with a red sash, the shorts beneath and wooden sandals on her feet. She stands at a stall with a skewer in one glove.\n\nHer mouth stays set and certain; her chin eases to centre; her eyes stay open and wide.\n\nA festival street of paper garlands and food stalls with the grill smoke hanging low, a paper mask hanging from a stall pole behind her shoulder. The backdrop reads flat and soft.\n\nLanterns warm the whole street from above. The wet paving repeats them in colours. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO14",
    title: "제인 도 원작 14 · 형사 사무실 · LoRA 0.5",
    category: "제인 도",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the desk drawer at her knee giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA sleeveless blouse in ash pink tucked into black trousers, a shoulder holster and the gloves on. She sits on the desk corner with one leg crossed.\n\nHer mouth holds a wry set while her chin is held high and easy and her eyes lower under the lashes.\n\nA small office with case files in wire trays and a fan turning on the desk, a phone off the hook on the blotter by her rear heel. Headroom stays generous.\n\nA desk lamp lights the blotter and leaves the corners dark, and the fan blades flash each time they pass the lamp. The light catches her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO15",
    title: "제인 도 원작 15 · 새벽 놀이터 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 24mm lens, framing from the crown of her head to both boots with the wet sand beneath them; the swing chain at her hip fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA zip hoodie open over the halter top, the shorts and high-top boots, the tail curling round her ankle. She sits on a swing with both gloves round the chain.\n\nHer mouth stays closed and composed, chin turns half away, eyes settle low and steady.\n\nA small playground at dawn with the swings still and the sand wet, a ball left under the slide behind her shoulder. The distance stays pale and open.\n\nThe first grey light comes up behind the slide, while the wet chain holds one bright bead of it. The highlight rests on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEO16",
    title: "제인 도 원작 16 · 옥상 시계탑 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, a 28mm lens, framing from the crown of her head to both boots with the roof membrane beneath them; the ladder at her hip fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA short black jacket zipped to the chin, a pleated skirt and boots buckled to the calf. She stands under the clock with one glove on the parapet.\n\nHer mouth turns down at one edge, chin is held high and easy, eyes stay still and dark.\n\nA rooftop below a clock tower with the face lit from inside, a broken ladder lying along the parapet by her rear heel. Depth thins behind her.\n\nThe clock face throws a white glow across the roof, and the wet membrane holds it in a wide dull sheet. The light catches the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-JANEB01",
    title: "제인 도 전투 01 · 쌍단검 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the warehouse concrete; the rack upright at her hip fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe halter top and shorts with the tool belt gone and the gloves tight, the tail lifted behind her. She comes out of the turn with both blades crossed and her weight low.\n\nHer mouth warms into a grin and her chin turns half away; her eyes soften at the corners.\n\nA warehouse aisle between steel racks lit by a single hanging lamp, a pallet shoved out of line behind her shoulder. A clean margin sits above.\n\nThe hanging lamp swings and the shadows swing with it. The steel rack keeps a moving white edge. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB02",
    title: "제인 도 전투 02 · 꼬리 휘두르기 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the parking asphalt beneath them, the white line at her boots carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe coat gone and the halter top torn at the hem, the shorts and boots scuffed. She pivots on one boot and sweeps the grey tail through the air.\n\nHer mouth narrows with suspicion, her chin keeps its line, and her eyes turn away and back.\n\nA parking level with the pillars painted in numbered bands. A traffic mirror turned to the wall, at her far hip; the far depth falls away.\n\nFluorescent tubes run the ceiling in a cold grid, while the oil-stained floor holds a dull white glare. The highlight rests on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB03",
    title: "제인 도 전투 03 · 에테르 발톱 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the bin lid at her hip carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe halter top dark with dust and the gloves black, a thin ether glow along her forearms. She rakes both gloves through the air and the ether follows the fingers.\n\nHer mouth presses thin and releases, chin is held high and easy, eyes narrow slightly.\n\nA loading alley behind the shops with the bins pushed against the wall. A broken crate spilling packing straw, just within her reach; the backdrop keeps its distance.\n\nA security lamp turns above the shutter. The wet cobbles flash with each turn. The brightest edge falls on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB04",
    title: "제인 도 전투 04 · 급습 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens; the crown of her head sits at the top of the frame and both boots with the rooftop gravel beneath them at the bottom, with the door frame at her hip giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe shorts belted tight and the halter top taped at the shoulder, the boots soft to the ankle. She drops from the doorway and lands with both blades already out.\n\nHer mouth draws back from laughing while her chin squares to the front and her eyes settle on the near edge.\n\nA rooftop staircase with the door torn off and the gravel beyond, a bent door handle on the first step behind her shoulder. Depth thins behind her.\n\nThe sky beyond the door is deep blue with the city bright under it, while the door frame keeps a thin line of it. The highlight rests on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB05",
    title: "제인 도 전투 05 · 회피 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the track ballast at the bottom, with the rail end at her hip giving the lens its height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe jacket off and the halter top torn at one shoulder, the tail whipping out for balance. She bends back under a swinging blade with one glove on the ground.\n\nHer mouth softens as she exhales, chin angles away, eyes hold the middle distance.\n\nA rail line where the sleepers have been torn up and the rails lie twisted, a coupling pin half buried in ballast between her and the wall. The backdrop keeps its distance.\n\nEvening light comes low along the twisted rails, and the steel keeps a red line where it bends. The light catches her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB06",
    title: "제인 도 전투 06 · 연막 습격 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet concrete, the grate at her hip carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA tight black bodysuit under the shorts and the gloves black to the elbow, the tail low. She steps out of the pipe mouth with both blades leading.\n\nHer mouth presses into a line, chin turns to the side, eyes rest where the shade falls.\n\nA storm drain of wet concrete with the water running fast along the centre. A grate half lifted from its frame, along her shoulder line; the top of the picture stays plain.\n\nA grill at the far end lets down one column of light, while the running water splits the column into moving pieces. The highlight rests on the glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB07",
    title: "제인 도 전투 07 · 전투 종료 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, an 85mm lens; the frame opens on the crown of her head and closes at both boots with the wet paving beneath them, the bollard at her hip carrying the lens height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nThe halter top torn at the hem and the gloves grey with dust, the shorts and boots wet to the ankle. She stands with both blades lowered and her breath visible.\n\nHer mouth stays flat and level, chin comes up level, eyes settle into the silence.\n\nA dock alley after the fight with one lamp still swinging. A broken blade lying at the kerb, along her shoulder line. The frame leaves space overhead.\n\nThe swinging lamp throws its circle back and forth. The water in the gutter catches it each pass. The brightest edge falls on her glove. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-JANEB08",
    title: "제인 도 전투 08 · 재정비 · LoRA 0.5",
    category: "제인 도",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "제인 도",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jane doe, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, an 85mm lens, framing from the top of her hair to both shoes and a strip of the room floor; the table lip at her hip fixes the camera height.\n\nAn anime illustration of Jane Doe, a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail. A slim frame with a soft waist. The black fingerless gloves on both hands are her own signature pieces on every card. She is Jane Doe from Zenless Zone Zero. Her palette stays ash pink, black and gold. 1.2::a pointed chin, sharp gold eyes and chin-length ash-pink hair stay exactly the same::\n\nA fresh top and shorts in black, the gloves new and the tail brushed smooth. She sets a clean blade back into the case and clicks it shut.\n\nHer mouth flickers with amusement and her chin lifts a fraction; her eyes hold the middle distance.\n\nA cramped safe room with a map on the wall and a case open on the table, a whetstone set beside the case at the near frame edge. The backdrop reads flat and soft.\n\nA desk lamp lights the case from one side, while the blade faces shine as they turn. The highlight rests on her tail. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V104-ACHERONO02",
    title: "아케론 원작 02 · 페나코니 호텔 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the hotel carpet beneath them, the marble edge at her hip carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe long black coat with the red lining over a dark top and shorts, the red cords braided in her hair and tall boots. She stands by the rail with one hand on the gold.\n\nHer mouth holds a quiet self-assurance while her chin rises with the inhale and her eyes narrow slightly.\n\nA grand hotel lounge of red carpet and gold rails with a chandelier burning overhead, a glass left on a marble side table between her and the wall. The distance stays pale and open.\n\nThe chandelier drops a warm gold light through the room, while the marble tables carry small gold pools. The highlight rests on the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO03",
    title: "아케론 원작 03 · 별의 배 갑판 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet deck at the bottom, with the deck planks at her boots giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat worn open with the collar up and the red lining catching the wind, the cords loose in her hair. She stands at the bow with one hand on the rail.\n\nHer mouth holds a dry half smile while her chin tips out of line and her eyes turn away and back.\n\nThe deck of a great ship under a sky of slow stars and drifting motes. A coiled rope at the rail, between her and the wall; the air clears above her.\n\nThe stars throw a cold white light across the deck, while the wet planks hold a long silver band. The highlight rests on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO04",
    title: "아케론 원작 04 · 붉은 사막 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the drifted sand beneath them, the sand at her boots carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA long travelling cloak in black over the coat with the hood back and the boots wrapped at the ankle. She stands before the gate with one hand on its stone.\n\nHer mouth shapes a word she keeps back; her chin stays tucked against her neck; her eyes lower under the lashes.\n\nA red desert where the dunes run to a broken gate half buried in sand, a cracked stone lantern standing in the sand at the near frame edge. The background rests undisturbed.\n\nHard sun cuts the gate into a hard black shape, while the sand throws the heat back in a pale sheet. The highlight rests on the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO05",
    title: "아케론 원작 05 · 비 오는 거리 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the wet road beneath them, the rain above carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat soaked black with the red lining dark, the cords flattened to her hair and the boots full of water. She walks the middle of the road with her chin down.\n\nHer mouth stays gently closed while her chin settles a shade lower and her eyes hold the middle distance.\n\nA city street in heavy rain with the signs all burning at once. A torn poster flapping on the wall, a pace to her left. Headroom stays generous.\n\nNeon signs bleed colour into the rain, and the road runs with every colour at once. The light catches her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO06",
    title: "아케론 원작 06 · 폐허 사찰 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the temple stone at the bottom, with the bell rim at her hip giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA dark haori worn over the coat with the sleeves cut short, the cords in her hair tied back. She stands among the fallen beams with one hand on a cord.\n\nHer mouth holds a steady calm, her chin presses down, and her eyes stay calm and unreadable.\n\nA ruined temple with the roof fallen in and red cords tied to the beams. A broken bell resting on its side, along her shoulder line. The background rests undisturbed.\n\nGrey light comes through the broken roof in one column, and the wet stone shines in patches. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO07",
    title: "아케론 원작 07 · 검의 방 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wooden floor; the rack base at her boots fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat off and the dark top with the sleeves rolled, the gloves off and the cords tied high. She draws a blade from the rack with one hand and holds it flat.\n\nHer mouth opens for a quiet answer, chin turns to the side, eyes hold their own counsel.\n\nA long room where blades stand on racks from wall to wall. A polishing cloth folded on the rack rail, at the near frame edge. The distance stays pale and open.\n\nOne lamp lights the racks in a narrow gold band, while the blade faces finish the room as a hundred thin lines. The highlight rests on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO08",
    title: "아케론 원작 08 · 겨울 항구 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the packed ice beneath them, the bollard at her hip carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA long black coat buttoned to the throat with a wool scarf and fur-lined boots, the cords bright against it. She stands on the quay with her hands in her pockets.\n\nHer mouth eases into a yes, her chin holds a stubborn angle, and her eyes soften at the corners.\n\nA winter harbour with the boats iced in and the cranes standing black. A frozen rope hanging from a bollard, at her far hip; depth thins behind her.\n\nThe low sun lies across the ice in a red line, and the ice keeps the whole sky in a dull grey sheet. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO09",
    title: "아케론 원작 09 · 목욕탕 · LoRA 0.5",
    category: "아케론",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the wet step at her feet carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA plain dark yukata tied at the waist with the sleeves pushed back, bare feet on the wet stone. She sits on the pool edge with her feet in the water.\n\nHer mouth settles into a faint curve and her chin drops as she breathes out; her eyes come back to the viewer.\n\nA bathhouse of dark wood with steam hanging over the stone pool, a wooden bucket floating by the step just within her reach. The upper band reads empty.\n\nA lantern behind the screen lights the steam gold, while the still water holds the lantern as a soft coin. The highlight rests on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO10",
    title: "아케론 원작 10 · 정장 차림 · LoRA 0.5",
    category: "아케론",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to the middle of her thigh; the blind housing above fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA black tailored suit with the jacket open over a dark shirt, low heels and the cords tied back. She stands at the table head with one hand on the folder.\n\nHer mouth draws tight across the teeth, chin angles away, eyes stay still and dark.\n\nA boardroom with a long dark table and the blinds drawn to a line, a folder squared at the head of the table by her rear heel. Open air fills the top of the frame.\n\nA thin blade of daylight cuts across the blinds, and the tabletop keeps a dull grey sheet of it. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO11",
    title: "아케론 원작 11 · 밤 시장 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 50mm lens, framing from the top of her hair to both boots with the cobbles beneath them; the cobbles at her heels fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA short dark jacket over the top and shorts with a red sash at the waist, the boots laced high. She walks the lane with a skewer held low.\n\nHer mouth closes slowly, chin rises with the inhale, eyes drift to one side.\n\nA night market of lanterns and griddles with the smoke rising into the lights. A paper lantern knocked against a post, just within her reach; the edges stay quiet.\n\nLantern light comes down warm and uneven, and the wet cobbles carry it in colours. The light catches her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO12",
    title: "아케론 원작 12 · 열차 객실 · LoRA 0.5",
    category: "아케론",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the bunk edge at her knee giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat folded on the bunk and the dark top with the shorts, the cords loose and the boots off. She sits on the bunk with one knee drawn up.\n\nHer mouth opens on a held note; her chin angles away; her eyes move slowly across the frame.\n\nA sleeping compartment on a star train with the window full of passing light. A timetable left open on the bunk, between her and the wall. A clean margin sits above.\n\nStreaking light from the window crosses the whole compartment, and the window glass holds the stars in a long smear. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO13",
    title: "아케론 원작 13 · 설원 행렬 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the white sky above giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA heavy coat in charcoal with a fur hood back on her shoulders, gloves and boots sunk in the drift. She walks the marker line with one hand against the wind.\n\nHer mouth curves with private irony while her chin leans toward the light and her eyes settle on the near edge.\n\nA snowfield where a line of stone markers runs into the white. A marker leaning out of the drift, at her far hip; the distance stays pale and open.\n\nFlat white light comes from every direction at once. The snow keeps a faint blue in the hollows. The brightest edge falls on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO14",
    title: "아케론 원작 14 · 해변 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 35mm lens, framing from the top of her hair to both shoes and a strip of the black sand; the log at her hip fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA black one-piece swimsuit with a thin wrap at the hips, the cords in her hair and flat sandals. She stands at the waterline with one hand holding the wrap.\n\nHer mouth stays set and certain and her chin rises with the inhale; her eyes lower under the lashes.\n\nA black sand beach where the surf comes in grey and slow. A driftwood log half buried, a pace to her left; the air clears above her.\n\nGrey light lies flat across the whole water. The wet sand shines like a dark mirror. The brightest edge falls on the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO15",
    title: "아케론 원작 15 · 훈련장 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the raked gravel, the wall top above carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe dark top and shorts with the coat hung on the wall, the gloves on and the cords tied tight. She holds a practice blade level at the shoulder.\n\nHer mouth holds a wry set; her chin holds a stubborn angle; her eyes settle low and steady.\n\nA walled yard of raked gravel with a single straw target at the far wall, a practice blade left against the wall along her shoulder line. A clean margin sits above.\n\nLate sun rakes the yard from the west, while the whitewash throws the light back flat. The highlight rests on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO16",
    title: "아케론 원작 16 · 다실 · LoRA 0.5",
    category: "아케론",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the scroll rail above fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nA dark kimono-style robe with a wide red obi and the cords in her hair, white tabi on her feet. She kneels at the table with both hands around the cup.\n\nHer mouth stays closed and composed, chin stays tucked against her neck, eyes drift downward.\n\nA quiet tea room with a low table and a scroll on the wall. A cup turned on its saucer, behind her shoulder. The upper third stays clear.\n\nSoft light comes through the paper screen at a slant, while the lacquer tray holds a small warm pool. The highlight rests on the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONO17",
    title: "아케론 원작 17 · 새벽 성벽 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the stone walk beneath them, the battlement at her boots carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat worn like a cape with the red lining out, the top and shorts beneath and boots laced high. She stands on the walk with one hand on the merlon.\n\nHer mouth turns down at one edge; her chin is drawn back; her eyes hold the middle distance.\n\nA stone battlement at first light with the valley still full of mist. A burnt torch stub in an iron ring, just within her reach; the upper third stays clear.\n\nThe first light comes up the valley in a grey band, and the mist holds it still and flat. The light catches her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-ACHERONB01",
    title: "아케론 전투 01 · 장도 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dusty road at the bottom, with the road at her boots giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat gone and the top dark with dust, the gloves black and the cords flying. She draws the long blade back and sets her weight to strike.\n\nHer mouth keeps a thoughtful stillness, chin stays level with the horizon, eyes rest quietly ahead.\n\nA ruined gate with the doors torn away and the road beyond in dust. A broken hinge lying in the road, by her rear heel; the backdrop reads flat and soft.\n\nRed light comes through the arch from a fire beyond, and the road holds the red in a long stain. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB02",
    title: "아케론 전투 02 · 붉은 참격 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the red grass, the grass at her boots carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat open and the red lining streaming, the cords bright against it. She sweeps the blade and a crescent of red light cuts the plain.\n\nHer mouth narrows with suspicion, her chin eases to centre, and her eyes settle low and steady.\n\nA plain of red grass under a dark sky with the wind pulling flat, a broken standard standing in the grass between her and the wall. The far depth falls away.\n\nA red glow rises along the horizon and lights the grass, while the blade edge takes the red and holds it. The highlight rests on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB03",
    title: "아케론 전투 03 · 검압 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken road, the sign edge at her hip carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe top and shorts with the coat torn at one shoulder, the gloves tight and the cords loose. She plants the blade point down and the road cracks away from it.\n\nHer mouth presses thin and releases; her chin rests low and calm; her eyes drift to one side.\n\nA street of collapsed fronts with the dust still hanging. A fallen sign lying across the road, by her rear heel. The top of the frame breathes.\n\nGrey light comes through the dust in broad shafts, and the wet road catches a thin white line. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB04",
    title: "아케론 전투 04 · 그림자 이동 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the stone floor; the seam at her boots fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat wrapped round her waist and the top dark, the cords tied back out of her face. She steps through a black seam and comes out behind the blade.\n\nHer mouth draws back from laughing and her chin is carried with ease; her eyes lower under the lashes.\n\nA stone corridor with the pillars broken and a red seam in the floor. A fallen pillar block in the way, at the near frame edge. The frame leaves space overhead.\n\nRed light comes up through the floor seam. The broken pillars hold a red edge each. The brightest edge falls on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB05",
    title: "아케론 전투 05 · 각성 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the field grass at the bottom, with the broken sword at her hip giving the lens its height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat scorched at the hem and the red lining bright, the cords loose and the blade white hot. She stands with the blade raised and red light gathering along its length.\n\nHer mouth stays parted and still, her chin lifts with quiet pride, and her eyes fix a point beyond.\n\nAn open field under a black sky streaked with red, a broken sword lying in the grass at her far hip. The edges stay quiet.\n\nRed light runs across the sky and down the blade. The grass keeps a red sheen as it moves. The brightest edge falls on the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB06",
    title: "아케론 전투 06 · 방어 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the stone walkway beneath them, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nBandaged at one shoulder, the top under the open coat, gloves on and boots set wide. She holds the blade across her body and takes the blow on the flat.\n\nHer mouth opens around a short breath; her chin keeps its line; her eyes drift to one side.\n\nA stone bridge with the parapet broken away on one side. A broken chain lying on the walkway, by her rear heel. The frame leaves space overhead.\n\nMist rises off the river and softens the whole bridge. The wet stone keeps a pale grey light. The brightest edge falls on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB07",
    title: "아케론 전투 07 · 전투 종료 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ash, the smoke above carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat smoke-stained and torn, the cords singed at the ends, the gloves grey with dust. She stands with the blade lowered and her breath slow.\n\nHer mouth sets with quiet resolve; her chin settles a shade lower; her eyes stay still and dark.\n\nA plain after the fight with the grass still burning in patches. A cracked blade lying in the ash, just within her reach. The frame leaves space overhead.\n\nThe fires burn low and red through the smoke, and the ash keeps small red points. The light catches the cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-ACHERONB08",
    title: "아케론 전투 08 · 재정비 · LoRA 0.5",
    category: "아케론",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아케론",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wooden floor; the rail base at her boots fixes the camera height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nThe coat back on and brushed clean, the cords tied high and the gloves new. She runs the cloth down the blade in one slow pass.\n\nHer mouth warms into a grin, her chin settles into place, and her eyes follow a slow arc.\n\nThe long blade room with the lamp burning and the racks half empty. A fresh cloth laid on the rail, behind her shoulder; the top of the picture stays plain.\n\nThe lamp lights a narrow gold band along the racks. The bare blades finish it as thin lines. The brightest edge falls on her cord. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V104-YAEO02",
    title: "야에 미코 원작 02 · 나루카미 대사 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the rope above carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe white haori with the wide sleeves over the red hakama, the gold fox charms in her hair and the tall fox ears above. She stands at the offering box with one hand lifted.\n\nHer mouth holds a quiet self-assurance, chin stays perfectly still, eyes flick to the side.\n\nA shrine hall of white paper and red lacquer with a sacred rope across the door. A paper charm tied at the rope end, between her and the wall; the top of the frame breathes.\n\nCold clean daylight comes off the snow behind the hall, and the lacquered posts hold a red edge of it. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO03",
    title: "야에 미코 원작 03 · 신사 뜰 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the raked gravel at the bottom, with the gravel at her heels giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori worn loose at the shoulders over the red hakama, the sleeves hanging and the charms swinging. She walks the path with a folded fan in one hand.\n\nHer mouth holds a dry half smile, chin dips toward her collar, eyes settle low and steady.\n\nA shrine courtyard of raked gravel with a great tree and stone lanterns along the path, a lantern half buried in fallen leaves between her and the wall. The edges stay quiet.\n\nLate sun comes through the tree in a broken gold. The wet gravel keeps a warm line. The brightest edge falls on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO04",
    title: "야에 미코 원작 04 · 야에 출판사 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 50mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf above giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA modern dark dress with a high collar over the haori collar, the sleeves narrow and the charms still in her hair. She sits at the desk with a proof open under one hand.\n\nHer mouth shapes a word she keeps back, chin leans toward the light, eyes come back to the viewer.\n\nAn office of paper stacks and a long desk with a press proof open on it. A brush resting across the inkstone, behind her shoulder; open air fills the top of the frame.\n\nA paper screen behind the desk lights the room white, while the inkstone holds a small black mirror. The highlight rests on the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO05",
    title: "야에 미코 원작 05 · 하나미자카 거리 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the paving stones, the lantern line above carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA short festival coat in white over the hakama, the obi tied wide and wooden sandals on her feet. She stands at a shop front with a sweet held between two fingers.\n\nHer mouth stays gently closed; her chin stays tucked against her neck; her eyes move slowly across the frame.\n\nA street of low shops with lanterns strung overhead and a festival banner across it. A dropped paper fan in the road, just within her reach. A clean margin sits above.\n\nLantern light comes down warm and even, while the wet paving carries it in colours. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO06",
    title: "야에 미코 원작 06 · 이나즈마 성 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the board seam at her heels giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA formal kimono in deep violet with a gold obi and the fox charms set high in her hair. She stands at the screen with one sleeve lifted.\n\nHer mouth curves with private irony, her chin stays tucked against her neck, and her eyes fix a point beyond.\n\nA castle corridor of dark boards with a painted screen along one wall, a tea set laid on a lacquer tray by her rear heel. The top of the picture stays plain.\n\nLamplight comes through the paper screen in a soft yellow, and the polished boards hold the whole screen. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO07",
    title: "야에 미코 원작 07 · 등불 축제 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the riverside stone, the rail at her heels carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA summer yukata in pale pink with a gold obi and a fan tucked at the waist, sandals on her feet. She leans on the rail with one hand trailing above the water.\n\nHer mouth stays set and certain, her chin turns to the side, and her eyes soften at the corners.\n\nA festival street at night with paper lanterns floating down the river beyond the rail. A floating lantern caught against the bank, a pace to her left. The distance stays pale and open.\n\nLantern light comes off the water in slow waves. The river carries the whole line of them. The brightest edge falls on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO08",
    title: "야에 미코 원작 08 · 여관 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the cushion at her knee carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA light indoor robe over the haori with the hakama folded aside, the sleeves short and her hair loose. She sits sideways on the cushion with one arm on the table.\n\nHer mouth eases into a yes, her chin draws in toward her throat, and her eyes hold a level line.\n\nA tatami room with a low table and the shoji open to a small garden. A tray of sweets left untouched, between her and the wall. The backdrop keeps its distance.\n\nThe garden light comes in green through the paper. The lacquer tray holds a green pool. The brightest edge falls on the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO09",
    title: "야에 미코 원작 09 · 아마카네 해변 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from knee height, angled up, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the black sand, the wet sand at her ankles carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA white one-piece swimsuit with a thin wrap at the waist, the charms in her hair and flat sandals. She stands at the waterline with one hand on the torii post.\n\nHer mouth settles into a faint curve while her chin tips out of line and her eyes stay wide and watchful.\n\nA black sand shore under a red sky with a torii standing in the shallows. A shell the size of a hand on the sand, along her shoulder line. A clean margin sits above.\n\nThe setting sun lights the whole shore red. The wet sand returns it as a dark mirror. The brightest edge falls on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO10",
    title: "야에 미코 원작 10 · 온천 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the rock edge at her feet carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA plain white yukata tied at the waist with the sleeves pushed back, bare feet on the wet rock. She sits on the rock with her feet in the spring.\n\nHer mouth stays soft and parted while her chin is carried with ease and her eyes drift downward.\n\nA hot spring pool of dark stone with steam rising into the pines. A wooden bucket floating by the rock, just within her reach. The frame leaves space overhead.\n\nA lantern at the path bends the steam gold, while the still water holds the lantern as a coin. The highlight rests on the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO11",
    title: "야에 미코 원작 11 · 츠루미 안개 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both boots with the wet path beneath them; the path at her heels fixes the camera height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA heavy travelling coat in white over the hakama with the hood back, boots laced and the charms bright. She walks the path with one hand on a marker.\n\nHer mouth closes slowly; her chin dips toward her collar; her eyes stay still and dark.\n\nA fog-bound island path with broken stone markers and red ropes tied to them, a rope end frayed in the fog at her far hip. The backdrop keeps its distance.\n\nThe fog turns the daylight grey and even, while the wet stone keeps a soft grey sheen. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO12",
    title: "야에 미코 원작 12 · 다실 · LoRA 0.5",
    category: "야에 미코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the table lip at her waist giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA dark kimono with a narrow gold obi and the haori folded on her shoulders, the sleeves long. She kneels at the table with both hands around the cup.\n\nHer mouth opens on a held note and her chin stays level with the horizon; her eyes travel slowly aside.\n\nA tea house room with a low table and a scroll of a fox on the wall. A cup turned half round on its saucer, along her shoulder line; the top of the picture stays plain.\n\nSoft light comes through the paper in a flat white, and the lacquer tray holds a small warm pool. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO13",
    title: "야에 미코 원작 13 · 서재 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the library boards beneath them at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA long dark robe with the haori over it and the charms catching the lamplight, boots to the ankle. She stands at the shelf with one finger on a spine.\n\nHer mouth stays closed under the breath and her chin settles into place; her eyes stay fixed and quiet.\n\nA library of tall shelves with a ladder on a rail and a lamp burning at the desk, an open book left face down on the desk at the near frame edge. Depth thins behind her.\n\nThe desk lamp lights the shelves in a warm band, while the book spines shine where the band touches. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO14",
    title: "야에 미코 원작 14 · 비 오는 돌계단 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet stone, the rail at her hip carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori dark with rain and the hakama heavy, the sleeves pinned back and sandals wet through. She comes down the steps with her chin lifted to the rain.\n\nHer mouth draws back from laughing, chin comes up level, eyes stay open and wide.\n\nA long stone stair down to a shrine gate with the rain running off every step, a paper umbrella left leaning on the rail a pace to her left. The upper band reads empty.\n\nThe gate lantern burns low through the rain, and the wet steps carry it step by step. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO15",
    title: "야에 미코 원작 15 · 밤 벚꽃 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the petal-strewn path, the petals at her heels carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA pale kimono with a blossom pattern and a wide obi, the haori at her shoulders and the charms swinging. She walks under the branches with a fan half open.\n\nHer mouth tightens briefly and her chin comes up level; her eyes turn away and back.\n\nAn avenue of cherry trees with lanterns hung along the branches. A fallen branch lying across the path, a pace to her left; the upper third stays clear.\n\nLantern light comes down through the blossom in pieces. The wet path holds it in pale coins. The brightest edge falls on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO16",
    title: "야에 미코 원작 16 · 신전 마당 밤 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the raked gravel at the bottom, with the gravel at her heels giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori worn open over the hakama with the charms bright, her hair pinned up with a gold pin. She stands in the middle of the path with both sleeves hanging.\n\nHer mouth opens around a short breath, chin lifts with quiet pride, eyes turn away and back.\n\nThe shrine courtyard at night with the lanterns lit along the path and the hall dark. A broom left against the lantern base, behind her shoulder. The upper third stays clear.\n\nThe lanterns throw small yellow pools across the gravel, while the wet gravel answers each pool. The highlight rests on the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEO17",
    title: "야에 미코 원작 17 · 바닷가 신사 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the wet rock beneath them, the rock at her heels carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA white haori and red hakama with the sleeves tied back for the wind, boots on the wet rock. She stands at the door with one hand on the charm rope.\n\nHer mouth turns down at one edge; her chin lifts a fraction; her eyes stay level and cool.\n\nA small shrine on a rock above the sea with the spray breaking below, a rope of paper charms hanging at the door along her shoulder line. Depth thins behind her.\n\nThe late sun lies along the water in one bright band, while the spray keeps a white edge on the rock. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YAEB01",
    title: "야에 미코 전투 01 · 번개 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet steps at the bottom, with the violet cloud above giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori sleeves tied back and the hakama belted high, the charms bright in her hair. She raises two fingers and a bolt comes down into her palm.\n\nHer mouth keeps a thoughtful stillness; her chin keeps its line; her eyes narrow slightly.\n\nThe shrine steps under a sky gone dark with violet cloud, a broken paper charm on the step along her shoulder line. The background rests undisturbed.\n\nViolet light gathers in the cloud and lights the steps, while the wet stone holds a violet edge. The highlight rests on the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB02",
    title: "야에 미코 전투 02 · 여우불 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the mossy ground at the bottom, with the fox base at her hip giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori off and the hakama with the sleeves rolled, the charms catching every flame. She sends three pale flames out along the path with a flick of her fan.\n\nHer mouth narrows with suspicion and her chin drops as she breathes out; her eyes rest quietly ahead.\n\nA forest shrine with the stone foxes lit by drifting flames. A fox stone chipped at the ear, behind her shoulder; the background rests undisturbed.\n\nPale flames drift between the trees and light the moss, and the wet stone fox holds a pale glow. The light catches her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB03",
    title: "야에 미코 전투 03 · 어령 소환 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the raked gravel, the gravel at her heels carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe white haori streaming and the red hakama bright, the charms standing out from her hair. She claps once and a tall fox spirit rises out of the gravel behind her.\n\nHer mouth turns up in spite of itself, chin tips out of line, eyes rest on the lens.\n\nThe shrine forecourt with the great rope swaying in the wind, a fallen charm lying in the gravel between her and the wall. Headroom stays generous.\n\nViolet light pulses along the rope, and the wet gravel lights in short waves. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB04",
    title: "야에 미코 전투 04 · 신기 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the wet sand beneath them at the bottom, with the wet sand at her boots giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori tied at the waist and the hakama wet to the knee, boots planted in the surf. She lifts the gohei and the lightning answers along the wand.\n\nHer mouth lifts into a smile, her chin squares to the front, and her eyes hold their own counsel.\n\nA shore under a storm with violet lightning walking across the water, a broken torii half in the surf at the near frame edge. The frame leaves space overhead.\n\nViolet light flashes across the whole shore, while the wet sand throws it back whole. The highlight rests on her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB05",
    title: "야에 미코 전투 05 · 방어 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the shrine boards at the bottom, with the beam above giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori wrapped round one arm and the hakama belted tight, the charms bright. She holds a woven barrier of light across the corridor with both hands.\n\nHer mouth softens as she exhales, chin lifts with quiet pride, eyes rest on the foreground.\n\nA shrine corridor with the paper doors shut and the lanterns lit. A fallen lantern still burning on its side, just within her reach. The far depth falls away.\n\nThe fallen lantern throws a low orange along the corridor, and the polished boards carry it long. The light catches the charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB06",
    title: "야에 미코 전투 06 · 각성 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the bare rock; the marker at her hip fixes the camera height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori scorched at one hem and the hakama bright, the fox ears standing and the charms alight. She stands with both arms out and violet light pouring up around her.\n\nHer mouth presses into a line, chin turns to the side, eyes rest quietly ahead.\n\nA mountain summit under a violet sky with the whole island below, a broken stone marker at the edge between her and the wall. The air clears above her.\n\nViolet light runs along the cloud from horizon to horizon, and the wet rock glows at every crack. The light catches her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB07",
    title: "야에 미코 전투 07 · 전투 종료 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the ashen gravel at the bottom, with the ash at her heels giving the lens its height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nThe haori smoke-stained and the hakama torn at the hem, one charm lost from her hair. She stands in the ash with the fan lowered and her breath slow.\n\nHer mouth sets with quiet resolve, chin tips out of line, eyes settle on the near edge.\n\nA shrine court after the fight with one lantern still burning and ash on the gravel. A snapped gohei lying in the ash, by her rear heel; the background rests undisturbed.\n\nThe last lantern burns low and gold, while the wet gravel keeps a small gold point. The highlight rests on the remaining charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YAEB08",
    title: "야에 미코 전투 08 · 재정비 · LoRA 0.5",
    category: "야에 미코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "야에 미코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the store boards, the mat roll at her boots carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nA fresh haori and the red hakama brushed clean, the charms restrung and the sleeves wide. She ties a new charm to the rope with both hands.\n\nHer mouth flickers with amusement and her chin eases to centre; her eyes drift downward.\n\nA shrine store room of shelves and rolled mats with a lamp on a hook. A fresh charm laid out on a mat, between her and the wall; a clean margin sits above.\n\nThe hook lamp lights the shelves in a narrow yellow, and the paper charms shine where it reaches. The light catches her charm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V104-TIFAO01",
    title: "티파 원작 01 · 칠번가 바 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the bottle shelf at her shoulder fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe white sleeveless crop top with the black suspenders over it, a short black skirt and the red leather gloves. She stands behind the bar with one glove wrapped around a clean glass.\n\nHer mouth holds a quiet self-assurance, chin dips toward her collar, eyes narrow slightly.\n\nA cellar bar under a slatted wooden sign with bottles ranked along the back wall. A bar towel folded twice beside the register, a pace to her left; the far depth falls away.\n\nWarm lamplight comes down through a green glass shade, while the bottles repeat that glow in a long row. The highlight rests on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO02",
    title: "티파 원작 02 · 마감 카운터 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the counter edge at her waist giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nAn apron of dark canvas knotted over the crop top, the skirt plain black and the boots laced to the ankle. She wipes the counter with her weight on one hand.\n\nHer mouth holds a dry half smile and her chin draws in toward her throat; her eyes stay open and wide.\n\nThe same bar after closing with the chairs stacked and the lights half down. A stack of coasters squared at the till, just within her reach; headroom stays generous.\n\nOne bulb above the till burns a dull amber. The wiped counter holds a soft amber sheet. The brightest edge falls on her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO03",
    title: "티파 원작 03 · 니블하임 산길 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both boots with the mountain track beneath them; the rope fence at her waist fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA cropped leather jacket over the white top, the black skirt and heavy boots dusty to the laces. She walks the track with one hand shading her eyes.\n\nHer mouth shapes a word she keeps back; her chin eases to centre; her eyes drift to one side.\n\nA mountain track of grey stone with a rope fence along the drop. A trail marker leaning out of the scree, just within her reach; the top of the picture stays plain.\n\nLate sun breaks over the ridge in a warm band, and the flat rock by the path keeps the warmth in a pale sheet. The light catches the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO04",
    title: "티파 원작 04 · 미드가르 상층 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the plate paving at the bottom, with the kerb at her heels giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA cropped denim vest worn open over the crop top, the black skirt and red gloves pulled to the wrist. She waits under a pillar with her arms folded and one boot turned out.\n\nHer mouth stays gently closed, chin tips toward her shoulder, eyes settle on the near edge.\n\nAn upper plate street between steel pillars with the smog hanging level, a dented can rolling in the gutter a pace to her left. Headroom stays generous.\n\nGrey light filters down from the plate seam, and the wet kerb stone holds a thin white line. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO05",
    title: "티파 원작 05 · 폐허 교회 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the beam at her hip giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA ribbed tank in bone white tucked into the black skirt, the red gloves on and the boots dusty. She stands in the shaft of light with her chin lifted.\n\nHer mouth holds a steady calm while her chin eases to centre and her eyes hold the middle distance.\n\nA ruined church with the roof open to the sky and flowers growing through the pews. A fallen beam resting across two pews, just within her reach. The far depth falls away.\n\nDaylight drops through the broken roof in one wide shaft, while the wet flagstones carry a pale copy of it. The highlight rests on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO06",
    title: "티파 원작 06 · 코스타 해변 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the packed sand; the umbrella pole at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA white one-piece swimsuit with a light pareo knotted at her hip and flat sandals on her feet. She stands at the waterline with one hand holding her hair off her neck.\n\nHer mouth opens for a quiet answer; her chin tips out of line; her eyes come back to the viewer.\n\nA resort beach where the tide draws back over flat white sand. A beach ball wedged against a striped umbrella stand, behind her shoulder; the top of the frame breathes.\n\nHigh sun comes off the water in a wide glare, and the wet sand mirrors the sky in long streaks. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO07",
    title: "티파 원작 07 · 골드소서 스위트 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the suite carpet, the rug at her heels carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA black evening gown with a single shoulder strap and a slit at the calf, heels at the ankle. She stands by the window with one hand resting on the frame.\n\nHer mouth eases into a yes, chin rises with the inhale, eyes hold steady and clear.\n\nA hotel suite of gold paper walls with a low table and a view of the dome, a phone receiver left off its cradle by her rear heel. The backdrop keeps its distance.\n\nTwo wall sconces wash the paper gold, and the lacquer table throws a hard gold square. The light catches the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO08",
    title: "티파 원작 08 · 월마켓 가면극 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the hall floor at the bottom, with the flower line above giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nSilk in deep violet falls in a long skirt with a fitted bodice, a thin gold belt and low shoes. She stands at the edge of the stage with one hand on the curtain.\n\nHer mouth settles into a faint curve while her chin stays perfectly still and her eyes turn away and back.\n\nA Wall Market hall strung with paper flowers and a small stage at the far end. A feathered mask left on a chair, just within her reach. The air clears above her.\n\nColoured lamps hang low over the stage, while the polished floor carries every colour at once. The highlight rests on her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO09",
    title: "티파 원작 09 · 금제의 땅 대상로 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the drifted sand beneath them at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA scarf wound at her throat, a cropped jacket over the crop top, worn shorts and laced boots. She stands on the crest of a dune with the scarf pulled across her mouth.\n\nHer mouth draws tight across the teeth, chin turns half away, eyes rest quietly ahead.\n\nA desert caravan track where the dunes run out to a red horizon. A canteen half sunk in the sand, by her rear heel. The upper third stays clear.\n\nHard sun stands overhead and shortens every shadow. The sand throws the heat back in a pale shimmer. The brightest edge falls on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO10",
    title: "티파 원작 10 · 이코르 설원 초소 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA fur-lined winter coat buttoned to the throat, wool gloves and boots sunk deep in the drift. She stands in the doorway with her arms crossed against the cold.\n\nHer mouth closes slowly, her chin rests low and calm, and her eyes lift a little.\n\nA snowfield outpost of one hut with a lamp burning at the door. A pair of skis standing against the wall, between her and the wall. A clean margin sits above.\n\nThe lamp at the door casts a warm circle on the snow, and the snowfield takes the blue of the coming night. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO11",
    title: "티파 원작 11 · 하디데이토나 정비고 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from hip height, looking up, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the stand leg at her knee giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA riding jacket in black leather, the black skirt beneath and thick work gloves on both hands. She leans on the motorcycle with one glove resting on the seat.\n\nHer mouth opens on a held note, her chin settles into place, and her eyes drift downward.\n\nA garage with a motorcycle up on a stand and tools laid out on a bench, an oil can tipped on its side by her rear heel. The far depth falls away.\n\nA caged work lamp throws a hard white cone. The chrome tank takes the cone in a bright stripe. The brightest edge falls on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO12",
    title: "티파 원작 12 · 지하 훈련장 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the bench at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nCompression top and shorts in black, hand wraps wound to the knuckles and light training shoes. She sets her stance on the mat with both fists up.\n\nHer mouth curves with private irony while her chin holds a stubborn angle and her eyes fix a point beyond.\n\nA gym below the bar with a heavy bag and a mat worn through at the centre. A jump rope coiled on the bench, by her rear heel. Depth thins behind her.\n\nA bare bulb swings a little and the shadows move with it. The varnished floor keeps a long white streak. The brightest edge falls on her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO13",
    title: "티파 원작 13 · 비 내리는 옥상 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the rooftop gravel; the tank base at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe soaked tank top dark with rain, the jacket hanging from one shoulder and the skirt clinging at the knee. She stands with her face turned up into the rain.\n\nHer mouth stays set and certain, chin lifts a fraction, eyes drift downward.\n\nA rooftop water tank with the rain running off the ladder rails, a bucket catching drips under the pipe along her shoulder line. The frame leaves space overhead.\n\nOne stair light below throws an orange wash upward. The wet gravel breaks it into small orange points. The brightest edge falls on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO14",
    title: "티파 원작 14 · 구 시가지 다이너 · LoRA 0.5",
    category: "티파",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the counter edge at her waist carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA cream short-sleeved blouse over the black skirt, the red gloves folded on the counter and flat shoes. She sits sideways in a booth with one arm along the back.\n\nHer mouth holds a wry set and her chin swings to the other side; her eyes move slowly across the frame.\n\nA corner diner with red booths and a pie case lit from inside, a coffee cup ringed on the counter at her far hip. Headroom stays generous.\n\nThe pie case throws a warm white light along the counter, while the napkin steel shines where it touches. The highlight rests on her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO15",
    title: "티파 원작 15 · 밤 시장 골목 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the lantern line above giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA festival yukata in deep navy with a red obi and wooden sandals, the hair pinned up with a plain comb. She walks the lane with a paper fan held against her sleeve.\n\nHer mouth stays closed and composed, chin is drawn back, eyes settle into the silence.\n\nA market lane of paper lanterns and stacked crates with steam rising from the griddles. A paper bag left on a crate, by her rear heel; open air fills the top of the frame.\n\nLantern light comes down warm and uneven, while the wet cobbles carry the lanterns in pieces. The highlight rests on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAO16",
    title: "티파 원작 16 · 새벽 강변 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the path stones, the pale sky above carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA pale knit cardigan over the crop top, a long soft skirt and canvas shoes. She walks the path with her hands loose at her sides.\n\nHer mouth stays soft and parted, her chin rises with the inhale, and her eyes stay level and cool.\n\nA riverside path at first light with the mist still lying on the water, a bicycle propped against the rail at her far hip. The far depth falls away.\n\nThe first light comes up the river in a long grey band, and the water holds the sky perfectly still. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-TIFAB01",
    title: "티파 전투 01 · 승룡권 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the yard concrete; the crane leg at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe white top and black skirt with the gloves taped at the wrist, a red ribbon loose in her hair. She drives an uppercut through the air and a column of fire follows her fist.\n\nHer mouth warms into a grin and her chin tips toward her shoulder; her eyes hold their own counsel.\n\nA freight yard at night with a lit crane cab and stacked containers. A container door hanging open, along her shoulder line; the upper third stays clear.\n\nThe crane lamp swings a white beam across the containers, and the steel doors throw the beam back in slabs. The light catches the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB02",
    title: "티파 전투 02 · 소닉 스트라이크 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken concrete at the bottom, with the night sky above giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe cropped jacket gone and the crop top taped at the ribs, the skirt slit for the run. She crosses the span in a low dash with one fist trailing sparks.\n\nHer mouth narrows with suspicion, chin tilts a little back, eyes rest where the shade falls.\n\nA broken elevated railway with the rails torn up and the city lights below. A bent signal post leaning over the edge, along her shoulder line. The top of the picture stays plain.\n\nCity light rises from below in a pale orange wash, and the steel rail keeps a cold white edge. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB03",
    title: "티파 전투 03 · 메테오 드라이브 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the broken paving beneath them, the empty air above carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe gloves black to the elbow and the boots laced high, the skirt bound at the thigh. She drops from the air and drives both fists into the paving.\n\nHer mouth turns up in spite of itself, her chin drops as she breathes out, and her eyes settle on the near edge.\n\nA cracked plaza with the fountain dry and rubble heaped at the base. A shattered paving slab turned on its edge, by her rear heel. The air clears above her.\n\nA fire behind the ruin throws orange light through the dust, and the wet stone catches small red points. The light catches the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB04",
    title: "티파 전투 04 · 매그너 돌파 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the cobbles at her boots carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe white top damp at the collar, the skirt and suspenders torn at one hip and one glove lost. She bursts through the alley mouth with her shoulder down and her fist first.\n\nHer mouth softens as she exhales; her chin turns to the side; her eyes narrow slightly.\n\nA service alley of pipes and a dead lamp at the far end. A metal bin knocked onto its side, between her and the wall; the top of the frame breathes.\n\nOne window above throws a yellow square across the alley, and the wet cobbles split it into shards. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB05",
    title: "티파 전투 05 · 한계 돌파 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the gravel at her boots fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe top and skirt scorched at the hems, the gloves glowing hot at the knuckles. She stands with both fists at her sides and heat pouring off her shoulders.\n\nHer mouth stays parted and still; her chin stays perfectly still; her eyes stay level and cool.\n\nA rooftop under a red evening sky with the antenna mast still standing. A twisted rail bent out of the parapet, just within her reach; the backdrop reads flat and soft.\n\nThe low sun burns red along the whole horizon, while the wet gravel runs red where it catches. The highlight rests on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB06",
    title: "티파 전투 06 · 철벽 방어 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the concrete steps beneath them at the bottom, with the ceiling above giving the lens its height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe crop top with the straps crossed at the back and the skirt belted tight, the boots braced on the step. She blocks a descending blade with both forearms crossed.\n\nHer mouth opens around a short breath while her chin tips toward her shoulder and her eyes stay calm and unreadable.\n\nA concrete stairwell with the handrail torn away and the paint scuffed. A fire axe lying on the landing, at the near frame edge. The distance stays pale and open.\n\nA single cage light hums at the landing. The painted wall keeps a dull green sheen. The brightest edge falls on her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB07",
    title: "티파 전투 07 · 전투 종료 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken bricks; the wall base at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe white top grey with dust and the skirt torn at one side, one glove pulled off and held. She stands over the rubble with her breath clouding and her fists opening.\n\nHer mouth eases into a small smile, chin keeps its line, eyes soften at the corners.\n\nA lane after the fight with brick dust still settling. A snapped strap lying in the rubble, between her and the wall; the upper band reads empty.\n\nGrey daylight comes back through the dust, while the wet brick holds a dull shine. The highlight rests on the ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-TIFAB08",
    title: "티파 전투 08 · 재기 · LoRA 0.5",
    category: "티파",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "티파",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, an 85mm lens, framing from the top of her hair to both boots with the wet boards beneath them; the roof beams above fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nThe skirt tied up at the knee and the top taped at the shoulder, boots wet to the ankle. She pushes herself up from one knee and rolls her shoulder.\n\nHer mouth puckers slightly, her chin stays tucked against her neck, and her eyes lower under the lashes.\n\nA warehouse pier where the fight has ended and the water slaps at the piles. A snapped chain hanging from the hoist, by her rear heel; the background rests undisturbed.\n\nThe grey water throws a wide soft light up the walls, and the puddled boards hold a long silver sheet. The light catches her ribbon. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V104-YINLINO03",
    title: "음림 원작 03 · 인형극장 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the stage boards beneath them, the cross bar at her hip carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe black dress with the high collar and the red lining at the cuffs, a short cape at her shoulders and slender boots. She stands at the stage edge with one hand lifted to the strings.\n\nHer mouth holds a quiet self-assurance, chin leans toward the light, eyes come back to the viewer.\n\nA small theatre of red velvet seats and a stage lit by a single lamp. A marionette hanging from its cross bar, between her and the wall. The backdrop keeps its distance.\n\nThe stage lamp throws one warm cone down the boards. The velvet curtain holds it in a deep red. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO04",
    title: "음림 원작 04 · 황룡 폐허 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken road at the bottom, with the rubble at her boots giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nCape gone and the sleeves rolled, the black dress with the silver rings stacked at both wrists. She walks the road with one hand trailing the cable.\n\nHer mouth holds a dry half smile and her chin holds a stubborn angle; her eyes rest quietly ahead.\n\nA ruined street with the tower broken open and cables hanging into the road. A cracked sign lying across the kerb, at the near frame edge; the air clears above her.\n\nGrey light comes through the broken tower in wide shafts, while the wet road keeps a pale grey band. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO05",
    title: "음림 원작 05 · 비 오는 골목 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, a 35mm lens, framing from the top of her hair to both shoes and a strip of the wet brick; the rain above fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe black dress soaked and clinging at the knee, the cape pulled round her shoulders and the hair flat with rain. She stands under the eaves with her back to the wall.\n\nHer mouth shapes a word she keeps back and her chin lifts a fraction; her eyes drift to one side.\n\nA narrow alley with the rain coming off the roofs in lines. A wet newspaper plastered to the wall, at the near frame edge. Depth thins behind her.\n\nA window above throws a yellow square into the rain. The puddle breaks it into pieces. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO06",
    title: "음림 원작 06 · 성당 폐허 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the church stone, the bell rim at her hip carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA long black gown with a high lace collar and the red lining showing at the hem, heels at the ankle. She stands in the shaft of light with her hands folded.\n\nHer mouth stays gently closed while her chin stays level with the horizon and her eyes rest on the lens.\n\nA church with the roof half gone and the pews pushed to the walls. A fallen bell lying in the aisle, just within her reach; depth thins behind her.\n\nDaylight drops through the broken roof in one white shaft, and the wet flagstones carry a pale copy. The light catches her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO07",
    title: "음림 원작 07 · 라디오실 · LoRA 0.5",
    category: "음림",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 24mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the boom arm above carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA fitted black jacket over the dress with the collar high, the gloves off and the rings bright. She sits at the desk with one hand on the fader.\n\nHer mouth holds a steady calm, her chin presses down, and her eyes stay open and wide.\n\nA broadcast room with a mixing desk and a microphone on a boom, a reel of tape left off its spool a pace to her left. The air clears above her.\n\nA red on-air lamp lights the desk from above. The glass booth throws the room back dark. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO08",
    title: "음림 원작 08 · 등대 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 28mm lens, framing from the crown of her head to both boots with the gallery grating beneath them; the gallery floor at her boots fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nCape buttoned against the wind over the dress and boots laced to the calf, the rings on both hands. She stands at the rail with one hand holding the cape closed.\n\nHer mouth stays set and certain while her chin keeps its line and her eyes flick to the side.\n\nA lighthouse gallery with the lamp turning behind glass and the sea below, a brass rail rubbed pale at the hand behind her shoulder. The far depth falls away.\n\nThe lamp turns and sweeps a white blade over the sea. The wet rail catches each pass. The brightest edge falls on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO09",
    title: "음림 원작 09 · 시장 골목 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the wet stones at her heels giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA short dark coat over the dress with the collar turned up, the cape folded over one arm. She walks the lane with a paper bag in one hand.\n\nHer mouth eases into a yes and her chin draws in toward her throat; her eyes fix a point beyond.\n\nA market lane of hanging bulbs and stacked crates with the stones wet underfoot. A crate lid propped against a post, just within her reach. The top of the picture stays plain.\n\nBare bulbs swing and throw moving shadows, while the wet cobbles carry them in pieces. The highlight rests on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO10",
    title: "음림 원작 10 · 다실 · LoRA 0.5",
    category: "음림",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the table lip at her waist carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nCape off her shoulders with the collar open a little, the dress beneath and the rings stacked at both wrists. She kneels at the table with one hand around the cup.\n\nHer mouth settles into a faint curve, her chin settles into place, and her eyes settle on the near edge.\n\nA quiet tea room with a low table and a screen of dark wood. A cup left steaming on the tray, at her far hip; the frame leaves space overhead.\n\nA lamp behind the screen lights the room in a soft gold, and the lacquer tray holds a small gold pool. The light catches her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO11",
    title: "음림 원작 11 · 해변 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the low sky above giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA black one-piece swimsuit under a thin red wrap tied at the waist, flat sandals and the rings still on. She stands at the waterline with one hand on the wrap.\n\nHer mouth draws tight across the teeth, chin swings to the other side, eyes rest where the shade falls.\n\nA grey beach where the surf comes in long and flat. A torn fishing net caught on a rock, at her far hip. The distance stays pale and open.\n\nGrey light lies flat across the whole water. The wet sand holds the sky in a dull sheet. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO12",
    title: "음림 원작 12 · 겨울 거리 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA long black coat buttoned to the throat with a red scarf and fur-lined boots, the cape beneath. She walks the street with her hands in her pockets.\n\nHer mouth closes slowly, chin draws in toward her throat, eyes soften at the corners.\n\nA city street in first snow with the lamps lit and the pavements empty. A newspaper box half buried in the drift, just within her reach. The upper third stays clear.\n\nThe street lamps spill warm light across the snow, while the snow keeps a soft blue in the hollows. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO13",
    title: "음림 원작 13 · 정장 차림 · LoRA 0.5",
    category: "음림",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the table edge at her waist fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA black tailored suit with a narrow red shirt beneath, low heels and the rings bright at her wrists. She stands at the table with one hand on the card.\n\nHer mouth opens on a held note while her chin turns to the side and her eyes drift downward.\n\nA reception room with a long table and a painted screen at one end. A card left standing on the table, along her shoulder line; the top of the frame breathes.\n\nThe screen lamp lights the room in a low gold. The tabletop keeps a soft line of it. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO14",
    title: "음림 원작 14 · 객잔 · LoRA 0.5",
    category: "음림",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA loose dark robe over the dress with the collar open, bare feet on the boards and the rings still on her wrists. She sits on the bed edge with one knee drawn up.\n\nHer mouth curves with private irony, her chin swings to the other side, and her eyes follow a slow arc.\n\nA rented room with a narrow bed and the window open to the street below, a travelling case open on the chair a pace to her left. The background rests undisturbed.\n\nStreet light comes up through the window in a pale wash, while the window glass holds the street in a dull sheet. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO15",
    title: "음림 원작 15 · 옥상 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the rooftop gravel beneath them, the parapet at her hip carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nCape streaming and the collar high, the dress dark beneath, boots braced wide. She stands on the parapet with one hand on the antenna.\n\nHer mouth draws back from laughing while her chin turns half away and her eyes stay wide and watchful.\n\nA rooftop with a water tank and the city spread out beyond the parapet, a bent antenna lying along the parapet behind her shoulder. The edges stay quiet.\n\nCity light rises from below in an orange wash. The antenna wire keeps one white glint. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO16",
    title: "음림 원작 16 · 훈련장 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 24mm lens, framing from the top of her hair to both boots with the hall floor beneath them; the bench at her hip fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA black training jacket over the dress with the sleeves pushed back and the boots soft to the ankle. She sets her feet on the floor and lifts one hand.\n\nHer mouth tightens briefly; her chin turns half away; her eyes drift to one side.\n\nA practice hall with a wooden floor and a rack of padded poles. A practice pole left across the bench, behind her shoulder. The frame leaves space overhead.\n\nA high window lets in a grey even light, and the polished floor keeps a long soft sheen. The light catches her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO17",
    title: "음림 원작 17 · 새벽 성문 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both boots with the road stone beneath them; the road at her boots fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe cape drawn close over the dress and the collar high, the rings on both hands and boots laced. She stands in the gate with her back to the mist.\n\nHer mouth stays closed and composed and her chin settles into place; her eyes narrow slightly.\n\nA city gate at first light with the road running out into mist, a broken cart wheel leaning on the gate just within her reach. Headroom stays generous.\n\nThe first grey light comes up the road in a band. The mist holds it flat and still. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINO18",
    title: "음림 원작 18 · 낡은 무대 · LoRA 0.5",
    category: "음림",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the stage edge at her heels carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA fitted black dress with long sleeves and a red sash, heels and the silver rings on both hands. She takes the centre of the stage with one arm raised.\n\nHer mouth stays soft and parted and her chin is carried with ease; her eyes stay calm and unreadable.\n\nA music hall with the seats torn out and the stage still standing. A broken music stand on the boards, by her rear heel. The backdrop reads flat and soft.\n\nOne work lamp on the floor throws everything upward. The dusty boards shine in a long stripe. The brightest edge falls on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V104-YINLINB01",
    title: "음림 전투 01 · 인형 검 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the stage boards, the stage edge at her boots carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nSleeves tight and the cape gone, the dress black with the rings bright at both wrists. She lifts one hand and the marionette rises with a blade of its own.\n\nHer mouth keeps a thoughtful stillness, her chin stays tucked against her neck, and her eyes stay calm and unreadable.\n\nThe theatre stage with the curtain half down and the seats empty. A marionette cross bar lying on the boards, at the near frame edge; open air fills the top of the frame.\n\nThe stage lamp burns one hard white cone, and the velvet keeps a deep red edge. The light catches the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB02",
    title: "음림 전투 02 · 실 조종 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the warehouse concrete at the bottom, with the pallet at her boots giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe collar high and the cape gone, the rings catching every swing of the lamp. She closes one fist and thin red strings snap taut across the aisle.\n\nHer mouth narrows with suspicion, chin lifts a fraction, eyes hold a level line.\n\nA warehouse aisle with steel racks to the ceiling and one lamp burning. A hook and chain hanging by the rack, at the near frame edge; the upper third stays clear.\n\nThe hanging lamp swings and the shadows swing with it, while the steel rack keeps a moving white edge. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB03",
    title: "음림 전투 03 · 번개 폭풍 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from knee height, angled up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the mast base at her hip giving the lens its height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe dress soaked and the cape streaming, the rings lit violet at her wrists. She throws both arms out and the lightning answers down the beach.\n\nHer mouth presses thin and releases while her chin is held high and easy and her eyes rest on the foreground.\n\nA shore under a storm with the rain coming sideways and the surf breaking high, a broken mast half in the sand behind her shoulder. The air clears above her.\n\nViolet lightning walks across the water, and the wet sand throws the flash back whole. The light catches the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB04",
    title: "음림 전투 04 · 인형 폭발 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken paving, the empty air above carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe cape torn at the shoulder and the dress grey with dust, the rings still bright. She snaps her fingers and the marionette bursts in a ring of light.\n\nHer mouth closes against the cold, chin rises with the inhale, eyes soften at the corners.\n\nA plaza with the fountain dry and the paving split across. A cracked slab turned on its edge, behind her shoulder; headroom stays generous.\n\nFire behind the ruin lights the dust orange, while the wet stone keeps small red points. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB05",
    title: "음림 전투 05 · 급습 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to both boots with the tunnel concrete beneath them; the tunnel arch above fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nSleeves pushed back and the collar open, the dress dark with boots soft on the concrete. She steps out of the dark with one hand already lifted.\n\nHer mouth holds a wry set while her chin holds a stubborn angle and her eyes lower under the lashes.\n\nA service tunnel with pipes along the wall and a red lamp at the far end. A pressure valve spinning loose, behind her shoulder. The background rests undisturbed.\n\nThe red lamp lights the passage in a long dim wash. The wet pipes keep a red line each. The brightest edge falls on the ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB06",
    title: "음림 전투 06 · 방어 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the stone walkway; the walkway at her boots fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe cape wrapped round one arm and the collar high, the rings bright on both hands. She holds a lattice of red thread across the bridge and takes the blow.\n\nHer mouth opens around a short breath, chin is held with care, eyes stay wide and watchful.\n\nA stone bridge with the parapet chipped and the river far below. A broken chain lying on the walk, at her far hip; a clean margin sits above.\n\nMist rises off the river and softens the whole bridge. The wet stone keeps a pale grey light. The brightest edge falls on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB07",
    title: "음림 전투 07 · 전투 종료 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stage boards; the fallen curtain at her boots fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nThe dress torn at the hem and the cape gone, one ring lost and the collar open. She stands among the fallen seats with the strings hanging loose.\n\nHer mouth turns down at one edge, chin presses down, eyes stay still and dark.\n\nThe theatre after the fight with the curtain torn down and the seats scattered, a broken cross bar in the aisle between her and the wall. The top of the frame breathes.\n\nOne lamp still burns at the back of the hall, while the torn velvet holds a last dull red. The highlight rests on the rings at her wrist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V104-YINLINB08",
    title: "음림 전투 08 · 재정비 · LoRA 0.5",
    category: "음림",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "음림",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the workshop floor; the bench leg at her boots fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nA fresh dress with the high collar and the cape back on the shoulders, the rings new at both wrists. She winds a fresh thread onto the spool with both hands.\n\nHer mouth warms into a grin; her chin is held high and easy; her eyes stay calm and unreadable.\n\nA workshop of tools and half-built marionettes on the benches, a fresh spool of red thread by her rear heel. Headroom stays generous.\n\nA bench lamp lights the tools in a tight gold pool, while the polished joints shine where it reaches. The highlight rests on her ring. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
