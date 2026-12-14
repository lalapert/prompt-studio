// 카라 애니메(v117) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v117.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-14): 설계안 3차 로드맵 마지막 10배치 — 캐릭터 3명 × 24장 = 72장.
// 칸로지 미츠리·코쵸 시노부(귀멸의 칼날) · 호시노 아이(최애의 아이), 전원 C형 24장(전투 0장).
// 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 15에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V117_WORKS = [
  {
    title: "귀멸의 칼날",
    anime: [
  {
    id: "KA-V117-MITSURIO05",
    title: "미츠리 원작 05 · 하시라 합동 훈련 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the post cap at her shoulder giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nThe plum Corps jacket worn over a white collared undershirt and a short pleated skirt in the same plum, the plain white haori across her shoulders, lime green striped stockings and white zori with pink straps. She squares up before a post with her hands loose at her sides.\n\nHer mouth tightens with a wince while her chin sits easy forward and her eyes stay clear and steady.\n\nA training yard where the packed earth runs to a low wall and the practice posts stand in a row, a dropped practice blade half buried in the dust at the frame edge. The top edge stays clear.\n\nMorning sun lies bright across the yard, and the practice post keeps a warm grain. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO06",
    title: "미츠리 원작 06 · 나비저택 정원 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone path at the bottom, with the stone path at her feet giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA white haori worn open over her black Corps jacket, with a pleated skirt in plum, green striped stockings and white sandals with pink straps. She walks the path with one palm resting on the rail.\n\nHer mouth presses to a narrow line while her chin draws back a hair and her eyes lift in answer.\n\nA garden where the wisteria hangs over a stone path and a still pond rests at the centre, a wooden pail left at the pond edge just within the border. The back plane fades.\n\nLate afternoon light comes through the wisteria in a soft fall. The water keeps a violet hush, and the light pools on the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO07",
    title: "미츠리 원작 07 · 식사 시간 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the table edge at her hip carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer black uniform jacket buttoned high, a white collar showing above, a short skirt in plum and the white haori over one arm. She sits at the table with a bowl held in both hands.\n\nHer mouth rolls into a dry smile while her chin swings to the side and her eyes warm by a degree.\n\nA dining hall where the low tables stand in a row and the rice pots wait at the far end, a stack of lacquer lids set on a tray in the open at her side. The open band stays clear.\n\nThe lamps lay a warm band along the tables. The lacquer keeps a soft sheen. The highlight rests on the green-tipped braid at her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO08",
    title: "미츠리 원작 08 · 대나무숲 순찰 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the leaf litter at the bottom, with the fallen shoot at her feet giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plum uniform top with the sleeves turned back, a white undershirt at the neck, a short pleated skirt and lime green stockings with zori. She moves along the trail with her eyes on the far turn.\n\nHer mouth stays closed and steady; her chin draws up by inches; her eyes hold an open look.\n\nA bamboo grove where the stalks stand close and the trail narrows between them. A snapped shoot lying in the leaf litter, at her near hand. The far plane pales.\n\nGreen light sifts down through the leaves; the bamboo keeps a pale sheen. A bright line runs along the braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO09",
    title: "미츠리 원작 09 · 검술 수련 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dojo boards, the screen rail at her shoulder carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nThe plain white haori tied at her waist over a plum jacket, a pleated skirt cut short in plum and white sandals with pink straps. She kneels with her spine straight and her palms flat on her knees.\n\nHer mouth trembles and firms, chin settles back to rest, eyes brighten a little.\n\nA dojo where the floor is swept clean and the paper screens stand open to the garden. A folded towel set at the floor edge, within easy reach; the far field softens.\n\nThe open screens let a white light across the floor. The polished boards carry a long streak, and a bright line runs along the green-tipped braid at her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO10",
    title: "미츠리 원작 10 · 약초밭 가꾸기 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dark soil, the frame rail at her hip carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nIn her plum jacket and short skirt, with the white haori dropped to her shoulders and green striped stockings below. She bends over a row with a small knife in one hand.\n\nHer mouth eases into a shy curve; her chin dips toward her collar; her eyes hold an open look.\n\nA herb field where the rows run to the hedge and the drying frames stand at the end, a bundle of cut stems tied at the frame a half pace behind her. The back plane fades.\n\nThe sun stands high above the rows. The leaves keep a wet gleam, and the light pools on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO11",
    title: "미츠리 원작 11 · 마을 시장 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet tiles, the stall foot at her hip carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nThe white haori over a black jacket, a knife pleated skirt in plum and lime green stockings with white zori. She stops at a stall with a coin turned in one hand.\n\nHer mouth widens a fraction, chin rests low a moment, eyes widen at the corners.\n\nA market lane where the stalls press close along the walk and the awnings meet overhead. A crate of rice cakes set at the stall foot, in the open at her side. The air overhead lies open.\n\nLantern light falls warm down the lane, and the wet tiles hold a soft glow. The brightest edge falls on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO12",
    title: "미츠리 원작 12 · 강가 다리 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the bridge planks; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA black Corps jacket with a white collared shirt beneath, the short plum skirt and the white haori across one shoulder. She leans at the rail with her elbows on the wood.\n\nHer mouth opens on a held note, her chin comes up on a laugh, and her eyes keep their counsel.\n\nA wooden bridge where the rails run low and the river slides past beneath, a paper lantern hung at the rail post beyond her far sleeve. The depth keeps its calm.\n\nThe late sun lies flat on the water, and the river carries the light in one sheet. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO13",
    title: "미츠리 원작 13 · 밤 순찰 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the lamp housing at her shoulder giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer plum jacket closed with gold buttons, a short skirt in matching plum and the white haori hanging at her back. She walks the street with one hand resting on her scabbard.\n\nHer mouth settles into a quiet square; her chin holds a still poise; her eyes drift toward her left.\n\nA town street at night where the shutters are drawn and lamps burn at the corners. A stray cat sitting on a step, near her right elbow. The margin above stays wide.\n\nOne lamp lights the corner and the rest falls dark, while the shutters keep a dull tone. The glow settles on the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO14",
    title: "미츠리 원작 14 · 저택 회랑 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the corridor boards, the pillar base at her hip carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA white haori with a plain hem over the black uniform, a short skirt in plum, white zori and lime green stockings. She walks the corridor with her hands folded before her.\n\nHer mouth drops at one edge, her chin eases into straight, and her eyes turn with attention.\n\nA long corridor where the floorboards run straight and the garden shows past each pillar, a folded wrapper set on the floor edge beside her forward hip. The air overhead lies open.\n\nThe garden light comes in between the pillars, while the boards keep a quiet sheen. The shine gathers at the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO15",
    title: "미츠리 원작 15 · 하시라 회의 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the ceiling beam overhead giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nThe plum jacket with the white haori at her shoulders, a pleated skirt in plum and a white belt at her waist. She sits upright with her hands folded on her knees.\n\nHer mouth spreads into an open smile; her chin drops a touch; her eyes soften with patience.\n\nA meeting room where the low table fills the centre and the shoji screen stands shut. An ink stone set at the table corner, behind her near sleeve. The top edge holds still.\n\nThe paper screen glows with a pale even light, while the lacquer table keeps a thin gleam. The shine gathers at the braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO16",
    title: "미츠리 원작 16 · 다과 준비 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to the middle of her thigh; the shelf lip at her shoulder fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plain plum jacket under a white apron, a short skirt in plum with lime green stockings beneath. She sets a tray down with both hands steady.\n\nHer mouth holds a flat edge, her chin turns past her shoulder, and her eyes fix on the near air.\n\nA kitchen where the hearth burns low and the shelves hold rows of jars, a copper kettle set on the hearth stone just within the border. The depth keeps its calm.\n\nThe fire throws a warm flicker on the walls. The kettle keeps a copper glow, and the rim of it finds the green-tipped braid at her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO17",
    title: "미츠리 원작 17 · 축제 유카타 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the lantern string overhead giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA pink yukata with a small white flower print and a green obi at her waist, wooden sandals. She turns from a stall with a small paper bag in one hand.\n\nHer mouth tightens with resolve, chin drops a touch, eyes ease off and return.\n\nA festival lane where the paper lanterns hang in rows and the stalls press close on both sides. A lost hairpin lying by a stall board, behind her near sleeve. The distance settles soft.\n\nThe lanterns warm the lane from above, while the wet stones keep a warm shine. The brightest edge falls on the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO18",
    title: "미츠리 원작 18 · 벚꽃길 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the swept path at the bottom, with the tree trunk at her shoulder giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA long white haori over her plum uniform, the short skirt in plum and lime green stockings. She walks the path with a book held against her chest.\n\nHer mouth catches on a word and her chin holds its height; her eyes stay clear and steady.\n\nA riverside walk where the cherry trees lean over the path and petals float on the water, a fallen petal caught on the gate rail at her near hand. The margin above stays wide.\n\nLate spring light comes down through the blossom. The petals keep a pale glow, and a bright line runs along the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO19",
    title: "미츠리 원작 19 · 대장간 마을 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed dirt, the rack rail at her hip carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA pale patterned kimono with a small green print and a deep obi under a maroon haori, wooden sandals. She waits by the rack with her arms folded.\n\nHer mouth curves at the centre, chin holds a quiet line, eyes narrow into study.\n\nA smith village where the forge chimneys smoke and the tool racks line the lane. A set of tongs left on the rack, beyond her far sleeve; clear room rests overhead.\n\nThe forge throws an orange wash across the lane; the iron keeps a dull red glow. The rim of it finds the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO20",
    title: "미츠리 원작 20 · 언덕 위 저녁 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dry grass, the post top at her shoulder carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer plum jacket beneath the white haori, a short skirt in plum and white zori with pink straps. She stands at the crest with her eyes on the town.\n\nHer mouth eases into a plain line, her chin settles with a nod, and her eyes rest in lazy humour.\n\nA hill where the path winds up through the grass and the town lies below. A wind chime hung on a post, at her near hand; headroom keeps its calm.\n\nThe sun sits low and floods the hill in gold; the grass keeps a warm edge. The light catches the green-tipped braid at her chest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO21",
    title: "미츠리 원작 21 · 눈 내린 정원 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the fresh snow at the bottom, with the pine branch above giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nThe plum jacket under a long white haori with a green wool shawl over her shoulders. She crosses the garden with her hands tucked in her sleeves.\n\nHer mouth stays small and set; her chin lifts as she hears; her eyes hold a private thought.\n\nA garden under snow where the pines bend and the path lies unbroken. A snow covered lantern standing by the path, a half pace behind her; the far field softens.\n\nGrey light lies even over the garden. The snow keeps a pale glow, and the brightest edge falls on the braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO22",
    title: "미츠리 원작 22 · 역 승강장 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the platform tiles at the bottom, with the bench back at her hip giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plum jacket and short skirt beneath the white haori, with green striped stockings and white zori. She waits by the bench with her bag at her feet.\n\nHer mouth quirks with private doubt, chin rises like a question, eyes lift in answer.\n\nA platform where the rails run straight and the canopy holds off the rain. A paper timetable left on the bench, a half pace behind her; the open band stays clear.\n\nThe canopy throws a flat shadow across the tiles, while the rails keep a cold gleam. The shine gathers at the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO23",
    title: "미츠리 원작 23 · 꽃밭 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the soft earth at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA pink day dress with a green sash and white sandals. She stands among the rows with her hands behind her back.\n\nHer mouth rests in a quiet line while her chin tips at the point and her eyes turn with attention.\n\nA flower field where the blooms run to the treeline and the bees work the rows. A straw hat left on the fence post, in the open at her side; the top edge stays clear.\n\nThe morning sun lies bright on the blooms, and the petals keep a wet shine. The glow settles on the braid at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO24",
    title: "미츠리 원작 24 · 책 읽는 오후 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the curtain rod above carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plum jacket over a white collared shirt, left loose, the white haori at her shoulders and the short skirt in plum. She sits at the window seat with a book open on her knees.\n\nHer mouth curves before she means it, chin stays softly low, eyes narrow and release.\n\nA study where the shelves climb the wall and the window seat faces the garden. A folded note left on the sill, at her near hand. The open band stays clear.\n\nAfternoon light falls through the glass in a slow sheet, and the shelf glass keeps a dim sheen. The brightest edge falls on the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO25",
    title: "미츠리 원작 25 · 저녁 부엌 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, level with her collarbone, an 85mm lens, framing from the crown of her head to the middle of her thigh; the shelf lip at her shoulder fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plum jacket with a white apron over it and a short skirt in plum. She stirs a pot with one hand and lifts the lid with the other.\n\nHer mouth holds a nervous line, chin draws up by inches, eyes stay cool and level.\n\nA kitchen table where the pots stand in a row and steam rises from the stove. A wooden ladle resting on a dish, within easy reach; the depth keeps its calm.\n\nThe stove glows and warms the whole corner, while the pot lid keeps a bright bead. The highlight rests on the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO26",
    title: "미츠리 원작 26 · 마루에서 편지 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the eave beam overhead carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA short plum skirt and jacket, the white haori over her shoulders and a thin green cord at her waist. She sits on the edge with a brush in her hand.\n\nHer mouth lifts with a small shrug, her chin turns a half step, and her eyes ease into stillness.\n\nA veranda where the boards face the garden and the lantern hangs at the eave. A folded letter set on a small tray, beyond her far sleeve. A wide breath opens up.\n\nThe eave lantern pools warm light on the boards. The boards keep a soft grain, and the light catches the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO27",
    title: "미츠리 원작 27 · 비 오는 마루 · LoRA 0.5",
    category: "미츠리",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 28mm lens, framing from the crown of her head to a point just above her knees; the door rail at her hip fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA plum jacket under a white haori drawn close at her throat, with the short skirt in plum. She rests at the threshold with her chin on her hand.\n\nHer mouth settles into a smirk; her chin lifts at a thought; her eyes sit quiet and bright.\n\nA courtyard where the rain falls past the eaves and the stones darken with water, a pair of wooden sandals left under the eave at the low border. The far depth lies quiet.\n\nRain falls in a grey sheet beyond the eave; the stones keep a dark shine. The light catches the braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-MITSURIO28",
    title: "미츠리 원작 28 · 별밤 약초밭 · LoRA 0.5",
    category: "미츠리",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미츠리",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark soil at the bottom, with the frame rail at her hip giving the lens its height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer plum jacket with the white haori pushed back at her elbows, lime green stockings and white zori. She walks the rows with a lantern held low.\n\nHer mouth opens on a caught breath, chin tips at the point, eyes glint with mischief.\n\nA herb field at night where the rows fade into dark and lanterns mark the path. A small paper charm tied to a frame, just past her shoulder line. The backdrop thins out.\n\nThe lanterns throw small pools of gold on the leaves; the leaves answer with a dim shine. The rim of it finds the green tips of her braid. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO05",
    title: "시노부 원작 05 · 약방 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 28mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the shelf lip at her shoulder carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black Corps uniform with a dark violet cast and hakama legs bound in butterfly-pattern cloth, the white haori over her shoulders fading to a soft violet at the sleeves. She grinds a measure of powder with a steady hand.\n\nHer mouth tightens with a wince; her chin drops a touch; her eyes narrow into study.\n\nA dispensary where the shelves climb in rows and the labelled drawers stand shut. A mortar and pestle set on the bench, beside her forward hip; the top border stays bare.\n\nThe high glass throws a clean white bar across the bench, and the glass jars keep a pale shine. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO06",
    title: "시노부 원작 06 · 정원의 등나무 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the stone flags; the basin rim at her hip fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe white butterfly haori over her uniform, hakama bound in patterned cloth and white zori with purple ties. She pauses at the basin with one hand on the rim.\n\nHer mouth tightens into a thin seam, chin turns past her shoulder, eyes narrow and hold.\n\nA garden where the wisteria hangs in long racemes and the stone basin sits at the turn. A wooden dipper left by the water, beyond her far sleeve. The far line stays faint.\n\nLate light filters down through the wisteria in a violet haze. The water keeps a still black face, and the glow settles on the butterfly ornament at the back of her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO07",
    title: "시노부 원작 07 · 복도 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the corridor boards, the lintel above carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform with the white haori loose over it and hakama bound in butterfly cloth. She walks the corridor with her hands inside her sleeves.\n\nHer mouth curves at the centre; her chin turns a half step; her eyes warm at the corners.\n\nA corridor where the polished boards run long and the shoji screens stand open, a folded towel set on the floor edge at her near hand. A still margin holds above.\n\nThe garden light falls in pale bands along the boards, while the wood keeps a quiet shine. The brightest edge falls on the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO08",
    title: "시노부 원작 08 · 차 준비 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the hood edge at her chin carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform under the white haori, a plain apron tied at her waist. She pours hot water into a small cup.\n\nHer mouth stays closed and steady and her chin stays softly low; her eyes drift toward her left.\n\nA kitchen where the hearth burns low and the shelves hold jars in rows, a small teapot set on the hearth stone near her right elbow. Headroom keeps its calm.\n\nThe hearth glow softens the whole corner, and the kettle keeps a dull glow. A bright line runs along the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO09",
    title: "시노부 원작 09 · 하시라 회의 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer uniform under the butterfly haori folded over her shoulders, a white belt at her waist. She sits with her chin resting on her laced fingers.\n\nHer mouth softens as she thinks and her chin settles back to rest; her eyes narrow at a notion.\n\nA council room where the long table stands bare and the screen behind is painted with clouds. A row of brushes set at the table edge, beside her forward hip; headroom keeps its calm.\n\nThe paper screen gives a flat white light, while the lacquer keeps a faint sheen. The glow settles on the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO10",
    title: "시노부 원작 10 · 대나무숲 산책 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the leaf litter at the bottom, with the canopy overhead giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer white butterfly haori over a black uniform, hakama tied in patterned cloth. She keeps to the path with her eyes ahead.\n\nHer mouth pulls back to neutral; her chin keeps a level set; her eyes brighten a little.\n\nA bamboo grove where the stalks lean together and the path runs dim between them, a broken stalk lying across the path at her near hand. The distance settles soft.\n\nGreen light falls in narrow shafts. The bamboo keeps a cold sheen, and the highlight rests on the butterfly at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO11",
    title: "시노부 원작 11 · 밤 순찰 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the eave line overhead giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform, the white haori closed over it and white zori with purple straps. She stands at the corner with her hand at her side.\n\nHer mouth opens and closes once, chin turns a half step, eyes warm by a degree.\n\nA town street where the shutters are pulled down and one lamp burns at the corner. A paper lantern left on a step, at the frame edge; depth gathers beyond her.\n\nThe lamp lays a single warm circle on the stones. The shutters keep a dull grey, and the light catches the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO12",
    title: "시노부 원작 12 · 강가 다리 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the bridge planks; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform with the butterfly haori across her shoulders, the hakama bound low. She leans on the rail with her chin on her wrist.\n\nHer mouth draws up at one corner and her chin turns past her shoulder; her eyes keep a calm watch.\n\nA wooden bridge where the planks are worn and the river runs slow beneath, a folded umbrella left at the rail post just within the border. The upper reach breathes.\n\nThe evening sun lies flat on the water. The river answers in one pale sheet. The rim of it finds the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO13",
    title: "시노부 원작 13 · 다실 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the shelf lip at her shoulder carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer uniform with the white haori folded back at the sleeves and a plain obi at her waist. She kneels with the cup balanced in her fingers.\n\nHer mouth widens a fraction and her chin rests low a moment; her eyes warm at the corners.\n\nA tea room where the mats are fresh and a kettle sits on the brazier, a chipped bowl set on the tray at her near hand. The upper reach breathes.\n\nA small lamp warms the tatami; the kettle keeps a dull shine. The shine gathers at the ends of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO14",
    title: "시노부 원작 14 · 서고 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform, butterfly haori over it and a narrow purple cord at her waist. She lifts a sheet of paper to the light.\n\nHer mouth stays level and small and her chin dips toward her collar; her eyes narrow into study.\n\nA book room where the scrolls stand in cases and the desk sits by the window. An open ledger lying on the desk, a half pace behind her; a wide breath opens up.\n\nDaylight comes through the paper in a soft wash, and the cases keep a dark gloss. A bright line runs along the ends of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO15",
    title: "시노부 원작 15 · 꽃밭 가꾸기 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the dark soil; the open sky above fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA white haori over the black uniform, hakama bound in butterfly cloth and white zori with purple straps. She cuts a stem with a small pair of shears.\n\nHer mouth settles into a smirk, chin turns past her shoulder, eyes settle on the air before her.\n\nA flower bed where the stems stand tall and the seed racks line the wall, a shallow basket left on the wall just past her shoulder line. The top border stays bare.\n\nThe morning sun lies across the blooms, and the petals keep a wet sheen. The light pools on the ends of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO16",
    title: "시노부 원작 16 · 약초 건조실 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf lip at her hip giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform, white haori pushed back at the sleeves and a plain apron over the skirt. She knots a length of cord with both hands.\n\nHer mouth turns down at the far end, her chin holds a quiet line, and her eyes rest in lazy humour.\n\nA drying room where the bundles hang from the beams and the air smells of cut grass, a bundle of roots tied at the rafter just past her shoulder line. The far depth lies quiet.\n\nA narrow window lets one dusty shaft in, while the jars keep a dim gloss. The shine gathers at the violet tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO17",
    title: "시노부 원작 17 · 축제 유카타 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet cobbles; the lantern string overhead fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA violet yukata worn over a cotton robe, with a small white butterfly print and a black obi at her waist, wooden sandals. She turns from a stall with a folded fan in one hand.\n\nHer mouth rolls inward and back; her chin holds a quiet line; her eyes glint with mischief.\n\nA festival lane where the paper lanterns hang in rows and the stalls press close on both sides. A lost hairpin lying by a stall board, beside her forward hip; the far depth lies quiet.\n\nThe lanterns warm the lane from above, while the wet stones keep a warm shine. The shine gathers at the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO18",
    title: "시노부 원작 18 · 겨울 정원 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the fresh snow at the bottom, with the wall base at her feet giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform under the white butterfly haori with a dark wool collar at her throat. She crosses the garden with her hands tucked inside her sleeves.\n\nHer mouth stays parted a moment, chin draws up by inches, eyes turn at a sound.\n\nA garden in snow where the stone lanterns wear white caps and the pond lies frozen. A frozen pail standing by the wall, at her near hand; the far depth lies quiet.\n\nGrey light hangs even over the garden, while the ice keeps a pale face. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO19",
    title: "시노부 원작 19 · 벚꽃길 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the swept path; the branch overhead fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe white haori over a black uniform with the hakama bound in patterned cloth. She walks the path with her hands behind her back.\n\nHer mouth turns down and holds and her chin tips at the point; her eyes ease off and return.\n\nA riverside path where the cherry trees lean over the water and the petals drift, a fallen petal caught on the gate rail within easy reach. The upper frame stays open.\n\nLate spring light comes down through the blossom; the petals keep a pale glow. The light pools on the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO20",
    title: "시노부 원작 20 · 역 승강장 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the platform tiles, the canopy beam overhead carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer uniform beneath the butterfly haori, with white zori and purple straps. She waits by the bench with her bag on her shoulder.\n\nHer mouth holds a flat edge and her chin draws back a hair; her eyes widen at the corners.\n\nA platform where a train stands at the far end and the canopy shades the bench. A paper timetable left on the bench, at her near hand. The upper band sits empty.\n\nThe canopy throws a flat shadow across the tiles, while the rails keep a cold gleam. The highlight rests on the ends of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO21",
    title: "시노부 원작 21 · 마을 시장 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet tiles at the bottom, with the awning edge at her shoulder giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer white haori over the black uniform, the hakama bound low in butterfly cloth. She stops at a stall with a coin in her palm.\n\nHer mouth pulls into a quick grin, chin angles down and waits, eyes lift on a slow breath.\n\nA market lane where the stalls press close along the walk and the awnings meet overhead, a crate of greens set at the stall foot at the low border. The distance settles soft.\n\nLantern light falls warm down the lane. The wet tiles hold a soft glow, and the glow settles on the butterfly at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO22",
    title: "시노부 원작 22 · 저녁 언덕 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the dry grass; the post top at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform, the butterfly haori loose at her arms. She rests at the crest with her eyes on the town.\n\nHer mouth presses out a slow sigh; her chin swings to the side; her eyes hold the far line.\n\nA hill where the path climbs through grass and the town lies below. A wind chime hung on a post, at her near hand. Headroom keeps its calm.\n\nThe sun sits low and gilds the slope. The grass keeps a warm edge. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO23",
    title: "시노부 원작 23 · 우물가 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stones at the bottom, with the well curb at her hip giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform, white haori tied back and hakama bound in patterned cloth. She draws the rope with both hands.\n\nHer mouth curves at the near corner while her chin holds a still poise and her eyes keep a steady watch.\n\nA courtyard where the well stands under a small roof and the bucket rope hangs slack. A wooden bucket set on the well curb, at the low border. The distance reads pale.\n\nMidday light falls straight into the yard, while the water below keeps a dark face. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO24",
    title: "시노부 원작 24 · 대청마루 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the door frame at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform beneath a white haori worn loose. She sits at the edge with a brush in her hand.\n\nHer mouth falls into a tired line while her chin tips toward the frame and her eyes settle into distance.\n\nA veranda where the boards face the garden and a lantern hangs at the eave, a folded letter set on a small tray in the open at her side. The open band stays clear.\n\nThe eave lantern pools warm light on the boards. The boards keep a soft grain, and the highlight rests on the ornament above her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO25",
    title: "시노부 원작 25 · 비 오는 마루 · LoRA 0.5",
    category: "시노부",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the eave post at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nThe black uniform and butterfly haori with a plain apron over the skirt. She rests at the threshold with her chin on her hand.\n\nHer mouth melts into a tired smile, chin draws up by inches, eyes glint with mischief.\n\nA courtyard where the rain falls past the eaves and the stones darken, a pair of wooden sandals left under the eave at the frame edge. The top edge stays clear.\n\nRain falls in a grey sheet beyond the eave, and the stones keep a dark shine. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO26",
    title: "시노부 원작 26 · 별밤 마당 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the packed earth; the lantern top at her hip fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA plain white haori over the black uniform and the hakama bound low. She walks the yard with a lantern held low.\n\nHer mouth rolls into a dry smile, chin rises like a question, eyes drift into focus.\n\nA yard at night where the lanterns mark the edge and the sky stands clear. A small paper charm set on a stone, behind her near sleeve. The air above stays open.\n\nThe lanterns throw small pools of gold. The stones answer with a dim shine. The light pools on the violet tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO27",
    title: "시노부 원작 27 · 도장 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the dojo boards; the screen rail at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer black uniform with the butterfly haori folded at her waist, hakama bound in patterned cloth. She kneels with her hands on her knees.\n\nHer mouth quirks with private doubt; her chin lifts as she hears; her eyes carry a mild question.\n\nA dojo where the floor is swept and the screens stand open, a folded towel set at the floor edge behind her near sleeve. The far depth lies quiet.\n\nThe open screens let a white light across the floor; the boards carry a long streak. The light catches the violet tips of her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-SHINOBUO28",
    title: "시노부 원작 28 · 약초밭 · LoRA 0.5",
    category: "시노부",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시노부",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dark soil at the bottom, with the fence rail at her hip giving the lens its height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nA black uniform worn with a white haori and a thin purple cord at her waist. She kneels between the rows with a knife in one hand.\n\nHer mouth rests in a quiet line and her chin rises on a breath; her eyes sit quiet and bright.\n\nA herb field where the rows climb a low slope and the drying racks stand along the fence. A shallow basket set by the fence, at the frame edge. The depth keeps its calm.\n\nThe sun stands high over the field, while the leaves carry a wet shine. The shine gathers at the butterfly at her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  },
  {
    title: "최애의 아이",
    anime: [
  {
    id: "KA-V117-AIO01",
    title: "호시노 아이 원작 01 · 무대 의상 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both boots with the stage boards beneath them; the light bar overhead fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA rose stage dress with a high frilled collar and a heart brooch at the chest, long rose gloves and white over-knee boots. She stands at the centre with one hand lifted in a wave.\n\nHer mouth presses out a slow sigh, chin holds its height, eyes slide away and back.\n\nA stage where the lights hang on a truss and the boards carry a bright sheen, a spare microphone resting on a stand at her near hand. The top border stays bare.\n\nThe spots throw a clean white column down, while the polished boards return a long streak. The brightest edge falls on the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO02",
    title: "호시노 아이 원작 02 · 백스테이지 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the rail post at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nHer rose stage dress with the heart brooch at the chest and a short frilled hem, white over-knee boots. She catches her breath with one hand against the wall.\n\nHer mouth spreads into an open smile and her chin hangs at a lazy angle; her eyes keep a soft focus.\n\nA backstage passage where the cases stand in rows and the cables run along the wall. A folded towel set on a flight case, near her right elbow; the upper reach lies wide.\n\nOne work lamp throws a hard white light. The painted wall keeps a flat tone, and the brightest edge falls on the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO03",
    title: "호시노 아이 원작 03 · 분장실 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the bulb rail overhead giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white stage top with a rose collar and a rose skirt, a brown belt at her waist and white over-knee socks with brown boots. She leans toward the mirror with a brush in her hand.\n\nHer mouth eases into a plain line; her chin settles back to rest; her eyes glint with mischief.\n\nA dressing room where the mirror runs the wall and the bulbs stand in a row, a hairbrush left on the counter just past her shoulder line. The far plane pales.\n\nThe bulbs lay an even white band across the counter, while the mirror keeps a pale copy. The brightest edge falls on the star light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO04",
    title: "호시노 아이 원작 04 · 공연 뒤 옥상 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the tarred roof beneath them at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nThe rose stage dress cinched at her waist, long rose gloves, white over-knee boots and a heart brooch at her collar. She stands at the parapet with her gloves folded in one hand.\n\nHer mouth holds a stubborn set, chin settles into a tilt, eyes narrow at a notion.\n\nA roof where the parapet runs low and the city stands in towers beyond. A cold drink can set on the parapet, at her near hand. A still margin holds above.\n\nThe last daylight spreads thin over the towers. The vent metal keeps a cold shine, and the highlight rests on the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO05",
    title: "호시노 아이 원작 05 · 연습실 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nHer white stage top with a rose skirt to match, a brown belt and white over-knee socks tucked into brown boots. She counts a step with her hand raised at shoulder height.\n\nHer mouth holds a nervous line, her chin tips toward the frame, and her eyes lift on a slow breath.\n\nA rehearsal room where the mirrors run one wall and the chairs stand stacked. A water bottle set on the chair seat, just past her shoulder line; the upper frame stays open.\n\nThe ceiling panel lays a flat white band; the mirror keeps a pale copy. The light catches the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO06",
    title: "호시노 아이 원작 06 · TV 스튜디오 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 24mm lens, framing from the crown of her head to both boots with the studio floor beneath them; the crate edge at her hip fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nThe stage dress in rose with the high frilled collar and the heart brooch, long rose gloves and white boots to the knee. She faces a camera with her chin lifted.\n\nHer mouth settles into a smirk and her chin sinks into her scarf; her eyes hold an open look.\n\nA studio where the cameras stand on marks and the backdrop runs white to the floor, a spare lens case set on a crate a half pace behind her. The far plane pales.\n\nThe key light lays a bright wash across the set. The backdrop keeps a clean white face, and a bright line runs along the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO07",
    title: "호시노 아이 원작 07 · 인터뷰 세트 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white blouse tied with a rose ribbon at the throat and a violet skirt, low brown shoes. She sits with her hands folded over one knee.\n\nHer mouth widens a fraction, chin settles into a tilt, eyes rest in lazy humour.\n\nA small set where two chairs face a camera and the backdrop stands pale. A microphone set on a low table, within easy reach. Clear room rests overhead.\n\nThe panel light lays a soft even wash. The backdrop keeps a clean pale face. The rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO08",
    title: "호시노 아이 원작 08 · 사진 스튜디오 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the paper backdrop, the boom arm overhead carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white lace dress with a violet sash at her waist and white shoes. She turns a shoulder to the lens with her hands loose.\n\nHer mouth rests in a quiet line, chin swings to the side, eyes hold a straight line.\n\nA studio where the paper backdrop hangs white and the softboxes stand on legs, a wooden stool set at the edge beside her forward hip. The air overhead lies open.\n\nThe softboxes pour a clean white light; the paper keeps a flat pale face. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO09",
    title: "호시노 아이 원작 09 · 잡지 촬영 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the set floor, the rail arm overhead carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA rose dress with a white collar and a violet sash, white shoes. She leans against the painted wall with one knee bent.\n\nHer mouth hardens for a heartbeat, chin holds a careful height, eyes stay clear and steady.\n\nA set where the painted wall stands rose and the lights run on a rail above, a fan left on a crate lid a half pace behind her. A still margin holds above.\n\nThe rail lights throw a warm wash over the wall, while the painted wall keeps a soft glow. The brightest edge falls on the star-shaped gleam in her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO10",
    title: "호시노 아이 원작 10 · 팬사인회 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, at eye level, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA cream knit dress with a rose sash, a thin white hairband above her brow. She signs a card with a pen held in her right hand.\n\nHer mouth tightens with resolve and her chin turns a half step; her eyes stay cool and level.\n\nA hall where the tables run in a line and the banners hang from the beams. A stack of photo prints set on the table, in the open at her side; the upper band sits empty.\n\nThe hall lights lay an even white sheet, while the banner cloth keeps a bright face. The highlight rests on the star light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO11",
    title: "호시노 아이 원작 11 · 카페 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the sill at her hip carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nHer cream knit dress belted with a rose sash and a thin white hairband. She cups a drink with both hands and looks out.\n\nHer mouth melts into a tired smile; her chin turns past her shoulder; her eyes soften with patience.\n\nA cafe window where the glass runs to the ceiling and the street moves beyond. A folded menu set on the sill, at her near hand; the far field softens.\n\nAfternoon light comes through the glass in a soft sheet, and the glass holds a pale haze. The rim of it finds the star-shaped gleam in her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO12",
    title: "호시노 아이 원작 12 · 공원 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the path gravel, the hedge line at her hip carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nHer white blouse under a rose cardigan, a violet skirt and white trainers. She sits on the bench with one ankle crossed over the other.\n\nHer mouth pulls into a quick grin and her chin holds a quiet line; her eyes fix on the near air.\n\nA park path where the hedge runs low and the bench faces a pond, a folded blanket left on the bench just past her shoulder line. The backdrop thins out.\n\nLate daylight comes through the hedge in pieces. The pond keeps a pale sheet. The rim of it finds the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO13",
    title: "호시노 아이 원작 13 · 강변 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 28mm lens, framing from the crown of her head to both shoes and a strip of the paved path; the lamp post at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white cotton dress with a rose ribbon at the waist and white sandals. She walks the rail with her hands behind her back.\n\nHer mouth opens and closes once; her chin turns from the centre; her eyes brighten a little.\n\nA riverside path where the railing runs long and the far bank fades to haze. A paper cup left at the rail, at her near hand; the margin above stays wide.\n\nLow evening light stretches along the water, and the river carries it in one long sheet. The glow settles on the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO14",
    title: "호시노 아이 원작 14 · 상점가 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the sign box above her giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white blouse beneath a rose cardigan, a violet skirt and low brown shoes. She walks the street with a paper bag in each hand.\n\nHer mouth lifts with a small shrug and her chin keeps a steady set; her eyes turn with attention.\n\nA shopping street where the signs hang over the walk and the benches stand at the edge, a folded flyer set on the bench at the frame edge. The far plane pales.\n\nDaylight comes down between the buildings, and the shop glass returns a white glare. The shine gathers at the gleam in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO15",
    title: "호시노 아이 원작 15 · 영화관 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the seat back ahead of her knees giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA violet knit over a white collared shirt and a rose skirt. She sits with her hands folded in her lap.\n\nHer mouth opens on a short laugh and her chin angles at her ear; her eyes hold a straight line.\n\nA small cinema where the seats stand in rows and the screen glows at the front, a half-finished bag of popcorn on the armrest a half pace behind her. The far field softens.\n\nThe screen spills a soft white light down the rows. The aisle light beads along the seat backs, and the glow settles on the star light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO16",
    title: "호시노 아이 원작 16 · 서점 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf edge at her hip carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white blouse under a violet jumper with a rose skirt and low brown shoes. She reads the back of a book with one hand on the shelf.\n\nHer mouth curves at the centre, chin draws back a hair, eyes stay half lidded.\n\nA bookshop aisle where the shelves stand tall and the daylight reaches the floor, a price card left on the shelf edge just within the border. The upper reach lies wide.\n\nThe daylight lies in a long pale band. The shelf glass keeps a soft shine. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO17",
    title: "호시노 아이 원작 17 · 교실 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the desk edge at her hip giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA deep violet blazer over a white blouse, a rose ribbon at her throat and a pleated skirt. She sits at the window desk with a pencil in her hand.\n\nHer mouth holds a flat edge and her chin draws back a hair; her eyes keep a steady watch.\n\nA classroom where the desks face the board and the window looks on the yard. A folded note left at the desk corner, at the frame edge. The depth keeps its calm.\n\nMorning light comes in across the desks. The board keeps a pale face, and the brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO18",
    title: "호시노 아이 원작 18 · 학교 정문 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the swept path, the gate post at her shoulder carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nHer deep violet blazer buttoned up, a white blouse with a rose ribbon, a pleated skirt and brown loafers. She walks through the gate with her bag swinging at her side.\n\nHer mouth presses to a narrow line, her chin lifts as she hears, and her eyes stay even and cool.\n\nA school gate where the path runs between low hedges and the clock stands above. A lost mitten on the gate step, in the open at her side. The air overhead lies open.\n\nEarly sun comes down the path at a slant, while the gate iron holds a thin bright line. A bright line runs along the star-shaped gleam in her pupils. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO19",
    title: "호시노 아이 원작 19 · 도서실 · LoRA 0.5",
    category: "호시노 아이",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, an 85mm lens, framing from the top of her hair to the middle of her thigh; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nThe deep violet blazer, a white blouse with the rose ribbon loose and a pleated skirt. She turns a page with one finger at the corner.\n\nHer mouth curves at the near corner and her chin comes up on a laugh; her eyes sharpen briefly.\n\nA library room where the shelves run high and the table sits under a lamp. A bookmark left on the table, within easy reach. The upper reach lies wide.\n\nThe reading lamp throws one warm cone. The shelf glass keeps a dim sheen, and the rim of it finds the white hairband above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO20",
    title: "호시노 아이 원작 20 · 축제 유카타 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, at eye level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet cobbles at the bottom, with the lantern string overhead giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA rose yukata with a white flower print and a violet obi at her waist, wooden sandals. She turns from a stall with a small paper bag in one hand.\n\nHer mouth pulls back to neutral, her chin hangs at a lazy angle, and her eyes drift toward her left.\n\nA festival lane where the paper lanterns hang in rows and the stalls press close on both sides, a paper fan left on a stall board beyond her far sleeve. The far plane pales.\n\nThe lanterns warm the lane from above, while the wet stones keep a warm shine. A bright line runs along the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO21",
    title: "호시노 아이 원작 21 · 눈 내린 거리 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the sign arm overhead carrying the lens height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA violet wool coat with a white scarf wound once and brown boots. She steps along the cleared walk with her hands in her pockets.\n\nHer mouth opens on a held note and her chin settles with a nod; her eyes glint with mischief.\n\nA street where the snow sits on the awnings and the lamps stand in a line. A snow covered crate by the step, just within the border. The backdrop thins out.\n\nFlat winter light lies across the street. The snow keeps a pale tone, and the shine gathers at the ends of her dark purple hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO22",
    title: "호시노 아이 원작 22 · 비 오는 거리 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from chest height, held level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the running water; the step riser at her hip fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA clear raincoat with the hood up over her uniform and a rose bag under one arm. She steps through the gutter with one hand at her hood.\n\nHer mouth catches on a word, her chin dips toward her collar, and her eyes stay clear and steady.\n\nA street where the rain sheets across the shutters and the gutter runs full. A flyer pasted flat to the kerb, within easy reach; the back plane fades.\n\nRain greys the street to a single tone; the standing water breaks the sign light into pieces. A bright line runs along the star light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO23",
    title: "호시노 아이 원작 23 · 역 승강장 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the platform tiles; the canopy beam overhead fixes the camera height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA violet cardigan over a white blouse with a rose skirt and brown loafers. She waits by the bench with her bag at her feet.\n\nHer mouth breaks into a half laugh and her chin rises like a question; her eyes brighten a degree.\n\nA platform where the rails run straight and the canopy holds off the rain, a paper timetable left on the bench beside her forward hip. The backdrop thins out.\n\nThe canopy throws a flat shadow across the tiles. The rails keep a cold gleam. The rim of it finds the star light in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V117-AIO24",
    title: "호시노 아이 원작 24 · 드라마 세트 · LoRA 0.5",
    category: "호시노 아이",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노 아이",
      "원작 배경"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino ai, oshi no ko, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the set floor at the bottom, with the grid overhead giving the lens its height.\n\nAn anime illustration of Hoshino Ai, a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband. A light slim frame with narrow shoulders. The star-shaped gleam in her pupils is her own signature piece on every card. She is Hoshino Ai from Oshi no Ko. Her palette stays violet, white and rose. 1.2::a round face and magenta-violet eyes with star-shaped pupils stay exactly the same::\n\nA white blouse with a rose ribbon and a violet skirt, brown shoes. She stands at the mark with her script held against her chest.\n\nHer mouth stays small and set while her chin settles back to rest and her eyes narrow and hold.\n\nA set where the walls of a staged room stand under the lights and the cables run at the edge. A clapperboard set on a crate, beyond her far sleeve. The back plane fades.\n\nThe softbox lays a clean white wash, and the painted wall keeps a flat tone. A bright line runs along the gleam in her eyes. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
]
  }
];
